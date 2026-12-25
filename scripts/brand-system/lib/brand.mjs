// Shared brand data for the brand-system build: colours, logo artwork, fonts, and the renderer.
// Logo artwork is read from the generated SVGs in assets/logo/svg and never redrawn here.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const ASSETS = join(ROOT, 'assets');

// README.md brand colours; the only four colours any output may use.
export const COLORS = {
  obsidian: '#121212',
  white: '#F4F6F8',
  electricCyan: '#00CFEF',
  deepCyan: '#1B5F6F',
};

export const SWATCHES = [
  { id: 'obsidian', label: 'Obsidian', hex: COLORS.obsidian },
  { id: 'white', label: 'White', hex: COLORS.white },
  { id: 'electric-cyan', label: 'Electric cyan', hex: COLORS.electricCyan },
  { id: 'deep-cyan', label: 'Deep cyan', hex: COLORS.deepCyan },
];

// Theme pairs: `fg` on `bg`, with the accent that is allowed on that background.
export const THEMES = {
  dark: { id: 'dark', bg: COLORS.obsidian, fg: COLORS.white, accent: COLORS.electricCyan, rgb: '244, 246, 248' },
  light: { id: 'light', bg: COLORS.white, fg: COLORS.obsidian, accent: COLORS.deepCyan, rgb: '18, 18, 18' },
};

export const rgbOf = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex) {
  const [r, g, b] = rgbOf(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Truncated, not rounded: a ratio of 4.49 must not be reported as 4.5.
export const ratioText = (ratio) => `${(Math.floor(ratio * 10) / 10).toFixed(1)}:1`;

// WCAG 2.2 thresholds: 4.5 body text (AA), 7 body text (AAA), 3 large text and graphics (AA).
export function grade(ratio) {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'Large text only';
  return 'Fail';
}

const report = JSON.parse(readFileSync(join(ASSETS, 'logo', 'trace-report.json'), 'utf8'));

// A generated logo SVG as { viewBox, w, h, R, inner } where `inner` is its <path> markup.
export function logo(key) {
  const svg = readFileSync(join(ASSETS, 'logo', 'svg', `ixean-${key}.svg`), 'utf8');
  const viewBox = /viewBox="([^"]+)"/.exec(svg)[1];
  const [, , w, h] = viewBox.split(' ').map(Number);
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<title>.*?<\/title>/, '');
  const lockupId = Object.keys(report.lockups)
    .sort((a, b) => b.length - a.length)
    .find((id) => key.startsWith(id));
  return { key, viewBox, w, h, R: report.lockups[lockupId].clearSpaceR, inner };
}

// Inline <svg> of a logo at a CSS width, with optional extra attributes.
export function logoTag(key, { width, height, attrs = '' } = {}) {
  const art = logo(key);
  const size = width ? `width="${width}" height="${((width * art.h) / art.w).toFixed(2)}"` : `height="${height}" width="${((height * art.w) / art.h).toFixed(2)}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${art.viewBox}" ${size} role="img" aria-label="IXEAN"${attrs}>${art.inner}</svg>`;
}

export const pngPath = (name) => join(ASSETS, 'logo', 'png', name);
export const dataUri = (path, mime) => `data:${mime};base64,${readFileSync(path).toString('base64')}`;

// The typefaces of ixean.tech: Anta (display), Geist (text), IBM Plex Mono (labels). All SIL Open Font
// License 1.1, embedded so renders do not depend on installed fonts.
const FONT_FILES = [
  ['Anta', 400, '@fontsource/anta/files/anta-latin-400-normal.woff2'],
  ['Geist', 400, '@fontsource/geist/files/geist-latin-400-normal.woff2'],
  ['Geist', 500, '@fontsource/geist/files/geist-latin-500-normal.woff2'],
  ['Geist', 600, '@fontsource/geist/files/geist-latin-600-normal.woff2'],
  ['IBM Plex Mono', 400, '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'],
  ['IBM Plex Mono', 500, '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'],
];

export function fontFaceCss() {
  return FONT_FILES.map(([family, weight, file]) => {
    const data = readFileSync(require.resolve(file)).toString('base64');
    return `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;src:url(data:font/woff2;base64,${data}) format("woff2")}`;
  }).join('');
}

// The stacks ixean.tech uses. Single-quoted family names, so a stack can sit inside an inline style attribute.
export const COMPANY = { legalName: 'IXEAN Solutions Inc.', website: 'www.ixean.tech', emailDomain: 'ixean.tech' };

export const FONTS = {
  display: "Anta, Geist, Arial, sans-serif",
  sans: "Geist, Inter, Arial, sans-serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono', Menlo, monospace",
};

export function writeOut(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  return path;
}

// sRGB output keeps screenshots independent of the host display profile.
const LAUNCH_ARGS = ['--force-color-profile=srgb', '--font-render-hinting=none'];

export async function openRenderer() {
  const browser = await chromium.launch({ args: LAUNCH_ARGS });
  const load = async (html, viewport, scale) => {
    const context = await browser.newContext({ viewport, deviceScaleFactor: scale });
    const tab = await context.newPage();
    await tab.setContent(html, { waitUntil: 'load' });
    await tab.evaluate(() => document.fonts.ready);
    return { context, tab };
  };
  return {
    // PNG of a full HTML document at width x height CSS pixels.
    async png(html, width, height, { scale = 1, transparent = false } = {}) {
      const { context, tab } = await load(html, { width, height }, scale);
      const data = await tab.screenshot({ type: 'png', omitBackground: transparent });
      await context.close();
      return data;
    },
    // One PNG per element matching `selector`.
    async elements(html, selector, viewport, scale = 2) {
      const { context, tab } = await load(html, viewport, scale);
      const shots = [];
      for (const element of await tab.locator(selector).all()) {
        shots.push({ id: await element.getAttribute('id'), data: await element.screenshot({ type: 'png' }) });
      }
      await context.close();
      return shots;
    },
    // Vector PDF; page size comes from the document's @page rule.
    async pdf(html) {
      const { context, tab } = await load(html, { width: 1200, height: 800 }, 1);
      const data = await tab.pdf({ preferCSSPageSize: true, printBackground: true });
      await context.close();
      return data;
    },
    // Runs `fn` in the loaded page and returns its result; used to measure a layout.
    async evaluate(html, viewport, fn) {
      const { context, tab } = await load(html, viewport, 1);
      const result = await tab.evaluate(fn);
      await context.close();
      return result;
    },
    close: () => browser.close(),
  };
}
