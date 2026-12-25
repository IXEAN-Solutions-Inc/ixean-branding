// Checks the brand-system outputs: brand colours only, image sizes, PDF page counts, and text contrast.
//   node scripts/brand-system/verify.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ASSETS, COLORS, ROOT, THEMES, contrast, ratioText, rgbOf } from './lib/brand.mjs';
import { ALPHA } from './steps/tokens.mjs';

const FOLDERS = ['guidelines', 'patterns', 'typography', 'ui', 'templates', 'products', 'icons', 'diagrams', 'merchandise', 'hardware', 'interface', 'video'];
const TEXT_TYPES = /\.(svg|css|json|html)$/;
const BRAND = new Set(Object.values(COLORS).map((hex) => hex.toUpperCase()));
const failures = [];
const fail = (message) => failures.push(message);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = FOLDERS.flatMap((folder) => walk(join(ASSETS, folder)));
const name = (path) => relative(ROOT, path);

// 1. Text outputs use only the four brand colours.
for (const path of files.filter((file) => TEXT_TYPES.test(file))) {
  const text = readFileSync(path, 'utf8');
  for (const [hex] of text.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
    if (!BRAND.has(hex.toUpperCase())) fail(`${name(path)}: non-brand colour ${hex}`);
  }
  const allowedRgb = new Set([THEMES.dark.rgb, THEMES.light.rgb]);
  for (const [, rgb] of text.matchAll(/rgba?\((\d+, ?\d+, ?\d+)/g)) {
    if (!allowedRgb.has(rgb.replace(/, ?/g, ', '))) fail(`${name(path)}: non-brand rgb(${rgb})`);
  }
}

// 2. A PNG whose name carries WxH has exactly that size.
let sized = 0;
for (const path of files.filter((file) => file.endsWith('.png'))) {
  const match = /-(\d+)x(\d+)(?:-[a-z]+)?\.png$/.exec(path);
  if (!match) continue;
  const data = readFileSync(path);
  const [width, height] = [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (width !== Number(match[1]) || height !== Number(match[2])) fail(`${name(path)}: is ${width}x${height}`);
  sized += 1;
}

// 3. PDF page counts.
const pageCount = (path) => (readFileSync(path, 'latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
const guidelinePages = readdirSync(join(ASSETS, 'guidelines', 'pages')).length;
const guidelinePdf = join(ASSETS, 'guidelines', 'ixean-brand-guidelines.pdf');
if (pageCount(guidelinePdf) !== guidelinePages) fail(`${name(guidelinePdf)}: ${pageCount(guidelinePdf)} pages, ${guidelinePages} page images`);
const cardPdf = join(ASSETS, 'templates', 'business-card', 'ixean-business-card-85x55mm-bleed3mm-rgb.pdf');
if (pageCount(cardPdf) !== 2) fail(`${name(cardPdf)}: ${pageCount(cardPdf)} pages, expected 2`);

const deckPdf = join(ASSETS, 'templates', 'slides', 'ixean-company-deck.pdf');
const deckSlides = readdirSync(join(ASSETS, 'templates', 'slides', 'ixean-company-deck')).length;
if (pageCount(deckPdf) !== deckSlides) fail(`${name(deckPdf)}: ${pageCount(deckPdf)} pages, ${deckSlides} slide images`);
for (const path of files.filter((file) => /datasheets[\\/].*\.pdf$/.test(file))) {
  if (pageCount(path) !== 1) fail(`${name(path)}: ${pageCount(path)} pages, expected 1`);
}

// 4. Every file a manifest lists exists, and every previewed PDF has one page per preview.
let listed = 0;
for (const path of files.filter((file) => file.endsWith('manifest.json'))) {
  for (const item of JSON.parse(readFileSync(path, 'utf8')).items) {
    for (const file of [...item.files.map((entry) => entry.path), ...item.previews]) {
      listed += 1;
      if (!files.includes(join(ASSETS, file))) fail(`${name(path)}: lists missing file ${file}`);
    }
    for (const { path: file } of item.files.filter((entry) => entry.path.endsWith('.pdf'))) {
      const count = pageCount(join(ASSETS, file));
      if (count !== item.previews.length) fail(`${file}: ${count} pages, ${item.previews.length} previews`);
    }
  }
}

// 5. Contrast of every text token on its theme background (WCAG 2.2 AA body text: 4.5:1).
const toHex = (channels) => `#${channels.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('')}`;
const over = (fg, bg, alpha) => toHex(rgbOf(fg).map((value, index) => value * alpha + rgbOf(bg)[index] * (1 - alpha)));
const rows = [];
for (const theme of Object.values(THEMES)) {
  const checks = [
    ['text', theme.fg],
    ['accent', theme.accent],
    ['text-muted', over(theme.fg, theme.bg, ALPHA.muted)],
    ['text-faint', over(theme.fg, theme.bg, ALPHA.faint)],
  ];
  for (const [token, colour] of checks) {
    const ratio = contrast(colour, theme.bg);
    rows.push(`  ${theme.id.padEnd(5)} ${token.padEnd(10)} ${ratioText(ratio)}`);
    if (ratio < 4.5) fail(`${theme.id} ${token}: ${ratioText(ratio)} is below 4.5:1`);
  }
}

console.log(`files checked: ${files.length} (${sized} sized PNGs)`);
console.log(`manifests: ${listed} listed files`);
console.log(`guidelines: ${guidelinePages} pages`);
console.log(`contrast on theme background:\n${rows.join('\n')}`);
if (failures.length > 0) {
  console.error(`\n${failures.length} failure(s):\n${failures.map((line) => `  ${line}`).join('\n')}`);
  process.exit(1);
}
console.log('all checks passed');
