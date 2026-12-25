// Visual brand guidelines: one A4 landscape PDF, plus each page as a PNG for the Markdown docs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, COLORS, FONTS, SWATCHES, THEMES, contrast, fontFaceCss, grade, logo, logoTag, ratioText, rgbOf, writeOut } from '../lib/brand.mjs';
import { LINE_OPACITY, fieldSvg, traceRuleSvg } from '../lib/circuit.mjs';
import { ALPHA, TYPE } from './tokens.mjs';
import { VOICE } from '../lib/voice.mjs';
import { APPLICATIONS, PLATFORMS, SIAS, SOFTWARE } from '../lib/content.mjs';
import { KIT_CSS, eyebrow, imagery, photo, rows, tag } from '../lib/kit.mjs';
import { PRODUCT_NAMES, lockupSvg } from './products.mjs';

const DIR = join(ASSETS, 'guidelines');
const PAGE = { width: 1123, height: 794 }; // A4 landscape at 96 px per inch
const VERSION = '2.0';

const png64 = (data) => `data:image/png;base64,${data.toString('base64')}`;
const poster = (name) => png64(readFileSync(join(ASSETS, 'motion', 'poster', name)));

// Minimum sizes from docs/brand-guidelines.md.
const MIN_SIZES = [
  { key: 'horizontal-color-on-light', label: 'Horizontal', screen: '240 px wide', print: 50 },
  { key: 'horizontal-no-tagline-on-light', label: 'Horizontal, no tagline', screen: '120 px wide', print: 25 },
  { key: 'vertical-color-on-light', label: 'Vertical', screen: '160 px wide', print: 35 },
  { key: 'vertical-no-tagline-on-light', label: 'Vertical, no tagline', screen: '80 px wide', print: 18 },
  { key: 'mark-on-light', label: 'Mark', screen: '24 px tall (16 px as favicon)', print: 6, axis: 'h' },
];

const CSS = `
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:${COLORS.white}}
body{font:400 13px/1.5 ${FONTS.sans};letter-spacing:0.01em;color:${COLORS.obsidian};-webkit-font-smoothing:antialiased}
svg{display:block}
.page{width:${PAGE.width}px;height:${PAGE.height}px;page-break-after:always;padding:52px 56px 64px;--u:1.55px;font:400 13px/1.5 ${FONTS.sans}}
.mono{font:500 10px/1.3 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase}
h1{font:400 60px/0.92 ${FONTS.display};letter-spacing:-0.04em;margin:0}
h2{font-weight:500;font-size:40px;line-height:1.02;letter-spacing:-0.035em;margin:0 0 12px}
h3{font-weight:500;font-size:14px;letter-spacing:-0.01em;margin:0 0 3px}
p{margin:0}
.lede{max-width:78ch;color:rgba(var(--fg),${ALPHA.muted});margin-bottom:24px}
.muted{color:rgba(var(--fg),${ALPHA.muted})}
.foot{position:absolute;left:56px;right:56px;bottom:26px;display:flex;justify-content:space-between;color:rgba(var(--fg),${ALPHA.faint})}
.grid{display:grid;gap:14px}
.grid>*{min-width:0}
.panel{border:1px solid rgba(var(--fg),${ALPHA.line});display:flex;align-items:center;justify-content:center;position:relative}
.panel.dark{border-color:${COLORS.obsidian}}
.panel.light{background:${COLORS.white}}
.cap{margin-top:8px}
.cap p{color:rgba(var(--fg),${ALPHA.muted});font-size:11.5px;line-height:1.4}
table{border-collapse:collapse;width:100%;font-size:12px}
th,td{text-align:left;padding:7px 10px 7px 0;border-bottom:1px solid rgba(var(--fg),${ALPHA.line});vertical-align:middle}
th{font:500 10px/1.3 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase;color:rgba(var(--fg),${ALPHA.faint})}
.chip{display:inline-flex;align-items:center;justify-content:center;width:64px;height:26px;font:500 11px/1 ${FONTS.mono};border:1px solid rgba(var(--fg),${ALPHA.lineStrong})}
.no{position:absolute;right:8px;top:8px;width:18px;height:18px}
ul{margin:0;padding-left:16px}li{margin:0 0 5px}
`;

const NO_BADGE = `<svg class="no" viewBox="0 0 18 18"><circle cx="9" cy="9" r="8.25" fill="${COLORS.white}" stroke="${COLORS.obsidian}" stroke-width="1.5"/><path d="M5.5 5.5l7 7M12.5 5.5l-7 7" stroke="${COLORS.obsidian}" stroke-width="1.5"/></svg>`;

function page(id, number, section, body, { dark = false } = {}) {
  return (
    `<section class="page k ${dark ? 'dark' : 'light'}" id="${id}">${body}` +
    `<div class="foot mono"><span>IXEAN · Brand guidelines ${VERSION}</span><span>${section} · ${String(number).padStart(2, '0')}</span></div></section>`
  );
}

const head = (label, title, lede) => `${eyebrow(label)}<h2 style="margin-top:16px">${title}</h2><p class="lede">${lede}</p>`;

function cover() {
  const split = 600;
  return (
    `<section class="page k dark" id="cover" style="padding:0">` +
    photo('uwak-studio', { night: true, style: `position:absolute;left:${split}px;top:0;width:${PAGE.width - split}px;height:${PAGE.height}px`, hud: `Brand guidelines ${VERSION}`, pos: '50% 60%' }) +
    `<div style="position:absolute;left:0;top:0;bottom:0;width:${split}px;padding:72px 64px;display:flex;flex-direction:column;justify-content:space-between">` +
    `${logoTag('horizontal-color-on-dark', { width: 300 })}` +
    `<div>${eyebrow(`Version ${VERSION}`)}<h1 style="margin-top:22px;font-size:84px">Brand guidelines</h1>` +
    `<p class="muted" style="margin-top:26px;max-width:40ch;font-size:14px">Logo, colour, typography, graphic devices, photography, products, voice, motion, and the finished layouts built from them.</p></div></div></section>`
  );
}

// The whole system on one page.
function glance(n) {
  const tile = (label, body, extra = '') => `<div class="panel dark" style="height:252px;${extra}">${body}<span class="mono" style="position:absolute;left:14px;top:12px;color:rgba(244,246,248,${ALPHA.faint})">${label}</span></div>`;
  const bars = SWATCHES.map((s) => `<div style="flex:1;background:${s.hex}"></div>`).join('');
  return (
    head(`${n} · The brand`, 'The system on one page', 'One mark, four colours, three typefaces, a small set of graphic devices, and monochrome photography. Everything IXEAN publishes is built from these parts.') +
    `<div class="grid" style="grid-template-columns:repeat(3,1fr)">` +
    tile('Logo', logoTag('horizontal-color-on-dark', { width: 220 })) +
    tile('Colour', `<div style="position:absolute;inset:0;display:flex;flex-direction:column">${bars}</div>`) +
    tile('Type', `<div style="text-align:left;width:100%;padding:0 22px"><p style="font:400 46px/1 ${FONTS.display};letter-spacing:-0.04em">Anta</p><p style="font:500 30px/1.2 ${FONTS.sans};letter-spacing:-0.03em;margin-top:8px">Geist</p><p class="mono" style="font-size:13px;margin-top:10px">IBM Plex Mono</p></div>`) +
    tile('Devices', `<div style="text-align:left;width:100%;padding:28px 22px 0;--u:1.5px">${eyebrow('Node and trace')}<div style="margin:16px 0">${tag('Cut-corner tag')}</div>${rows([['Rows', 'Numbered, hairline']], { end: true, attrs: 'style="--lw:70px"' })}</div>`) +
    tile('', photo('lawin-aerial-town', { style: 'position:absolute;inset:0', hud: 'Photography' }), 'overflow:hidden') +
    tile('Pattern', `<div style="position:absolute;inset:0">${fieldSvg('dark', 330, 252, { scale: 0.5 })}</div>`, 'overflow:hidden') +
    `</div>`
  );
}

function devices(n) {
  const cell = (title, note, body, theme = 'light') =>
    `<div><div class="panel ${theme}" style="height:170px;padding:0 26px;justify-content:flex-start;--u:1.7px">${body}</div><div class="cap"><h3>${title}</h3><p>${note}</p></div></div>`;
  return (
    head(`${n} · Graphic language`, 'Five devices', 'The same devices as ixean.tech. They come from the mark: its ring nodes, its straight traces, and its cut 45-degree corners. Use them as drawn here; do not invent new ones.') +
    `<div class="grid" style="grid-template-columns:repeat(3,1fr);row-gap:22px">` +
    cell('1 · Node and trace', 'Opens every label and section. Accent colour, hairline weight, ring left.', eyebrow('Robotic platforms'), 'dark') +
    cell('2 · Cut-corner tag', 'The one call to action per layout. Accent fill, 45-degree cut at bottom right.', tag('Request briefing'), 'dark') +
    cell('3 · Two-tone headline', 'The key clause at full strength, the rest at 62%. Never a second colour.', `<p style="font:500 27px/1.04 ${FONTS.sans};letter-spacing:-0.035em;text-align:left">The AI runs on the drone. <span class="dim">Jam the signal and the mission carries on.</span></p>`) +
    cell('4 · Numbered rows', 'Specifications and lists: number, mono label, value, hairline between rows.', `<div style="width:100%;text-align:left">${rows([['Built for', 'Defense search and tracking'], ['Software', 'SIAS'], ['Speed', '40+ FPS']], { end: true, attrs: 'style="--lw:78px"' })}</div>`) +
    cell('5 · Frame brackets', 'Corner brackets and a mono caption on photographs. Electric cyan only.', photo('lawin-swarm-field', { style: 'position:absolute;inset:0', hud: 'Lawin' })) +
    cell('Supporting · Circuit pattern', 'Quiet background texture. Ends at a straight edge, never inside the logo’s clear space.', `<div style="position:absolute;inset:0">${fieldSvg('dark', 330, 170, { scale: 0.42 })}</div>`, 'dark') +
    `</div>`
  );
}

function imageryPage(n) {
  const shot = (name, title, note, options = {}, badge = '') =>
    `<div><div style="position:relative">${photo(name, { style: 'aspect-ratio:4/3', ...options })}${badge}</div><div class="cap"><h3>${title}</h3><p>${note}</p></div></div>`;
  const colour = `<div><div style="position:relative;aspect-ratio:4/3;overflow:hidden"><img src="${imagery('lawin-solar')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" alt="">${NO_BADGE}</div><div class="cap"><h3>Not in colour</h3><p>Camera overlays and thermal palettes bring in colours outside the palette.</p></div></div>`;
  return (
    head(`${n} · Photography`, 'Monochrome, with one accent', 'Every photograph is shown in black and white. The only colour on a photograph is electric cyan, added as frame brackets or a caption. This keeps the four-colour palette intact even when the source is a thermal or detection view.') +
    `<div class="grid" style="grid-template-columns:repeat(4,1fr)">` +
    shot('lawin-studio', 'Studio', 'The product whole, on a light ground. Never crop into the airframe.', { hud: 'Lawin' }) +
    shot('lawin-aerial-town', 'Field', 'What the drone sees. Monochrome, with brackets.', { hud: 'Mata' }) +
    shot('uwak-studio', 'Night', 'Darkened to about half brightness when text sits on top.', { night: true }) +
    colour +
    `</div>` +
    `<div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:20px;font-size:12px">` +
    `<div><h3>Choose</h3><p class="muted">Real hardware and real camera views. Plain grounds. One subject per frame.</p></div>` +
    `<div><h3>Avoid</h3><p class="muted">Stock drone imagery, renders passed off as photographs, colour grading, logos placed on busy areas.</p></div>` +
    `<div><h3>Sources</h3><p class="muted">The current set comes from ixean.tech and is at most 2,534 px wide: fine for screens and A4, not for large print.</p></div></div>`
  );
}

function productsPage(n) {
  const tier = (title, items, note) =>
    `<div><p class="mono muted" style="margin-bottom:10px">${title}</p>` +
    items.map((item) => `<div style="border-top:1px solid rgba(18,18,18,${ALPHA.lineStrong});padding:7px 0"><h3 style="font-size:17px;letter-spacing:-0.025em">${item.name}</h3><p class="muted" style="font-size:11px">${item.kind || item.tags}</p></div>`).join('') +
    `<p class="muted" style="font-size:11px;margin-top:8px">${note}</p></div>`;
  const marks = PRODUCT_NAMES.map(({ name }) => `<div style="display:flex;align-items:center;height:56px">${lockupSvg(name, 'dark').replace('<svg ', '<svg height="27" ')}</div>`).join('');
  return (
    head(`${n} · Products`, 'One company, three tiers of names', 'Products are named in Filipino and always belong to IXEAN. In text, write the company name once, then the product name alone: “IXEAN Lawin”, then “Lawin”. Capitalise product names; never set them in capitals or in Anta.') +
    `<div class="grid" style="grid-template-columns:1fr 1fr 1fr 1.7fr;column-gap:24px">` +
    tier('Platforms', PLATFORMS, 'The drones.') +
    tier(`Software · ${SIAS.name}`, SOFTWARE.map((s) => ({ name: `${s.name} · “${s.meaning}”`, kind: s.kind })), `${SIAS.name}: ${SIAS.long}, the system every drone runs.`) +
    tier('Applications', APPLICATIONS, 'A platform name plus a plain English word.') +
    `<div><p class="mono muted" style="margin-bottom:10px">Product lockups · proposed</p><div class="panel dark" style="display:grid;grid-template-columns:1fr 1fr;padding:14px 22px;justify-items:start">${marks}</div>` +
    `<p class="muted" style="font-size:11px;margin-top:8px">Mark, hairline, name in Geist Medium at 40% of the mark’s height. For product pages, datasheets, and hardware labels. Files: assets/products/. Not yet approved.</p></div>` +
    `</div>` +
    ''
  );
}

function layoutsDeck(n, previews) {
  const picks = [0, 1, 2, 3, 4, 5, 6, 8, 10, 11, 12, 15];
  const shots = picks.map((index) => `<img src="${png64(previews.deck[index])}" alt="" style="width:100%;display:block;box-shadow:0 0 0 1px rgba(244,246,248,${ALPHA.line})">`).join('');
  return (
    head(`${n} · Layouts`, 'Company deck', '16 slides built from the devices in this book, with the copy and photographs of ixean.tech. PDF for sending, PowerPoint for editing: assets/templates/slides/.') +
    `<div class="grid" style="grid-template-columns:repeat(4,1fr)">${shots}</div>`
  );
}

function layoutsPrint(n, previews) {
  const img = (data, style = '') => `<img src="${png64(data)}" alt="" style="display:block;height:100%;box-shadow:0 0 0 1px rgba(18,18,18,${ALPHA.line});${style}">`;
  return (
    head(`${n} · Layouts`, 'Datasheets and social', 'One-page A4 datasheets for Lawin, Uwak, Keris, and the software stack. Finished posts and profile banners in the sizes each platform asks for.') +
    `<div style="display:flex;gap:14px;height:400px">` +
    img(previews.datasheets.lawin) + img(previews.datasheets['sias-software']) +
    `<div style="display:grid;grid-template-columns:193px 193px;grid-template-rows:193px 193px;gap:14px">` +
    ['post-uwak-1080x1080', 'post-autonomy-light-1080x1080', 'post-stat-mata-1080x1080', 'post-keris-1080x1080'].map((key) => img(previews.posts[key], 'width:100%')).join('') +
    `</div></div>`
  );
}

function lockups(n) {
  const items = [
    ['horizontal-color', 'Horizontal', 'Default. Headers, documents, slides, banners.', 200],
    ['horizontal-no-tagline', 'Horizontal, no tagline', 'When the tagline would be too small to read.', 200],
    ['vertical-color', 'Vertical', 'Square or tall spaces: posters, title slides.', 112],
    ['vertical-no-tagline', 'Vertical, no tagline', 'Small square spaces.', 112],
    ['mark', 'Mark', 'Avatars, app icons, favicons, loaders.', 48],
  ];
  const cell = ([key, name, use, width], theme) =>
    `<div><div class="panel ${theme}" style="height:150px">${logoTag(`${key}-on-${theme}`, { width })}</div>` +
    (theme === 'dark' ? `<div class="cap"><h3>${name}</h3><p>${use}</p></div>` : '') +
    `</div>`;
  const row = (theme) => items.map((item) => cell(item, theme)).join('');
  return (
    head(`${n} · Logo`, 'Five lockups', 'Pick the lockup that fits the space. When a lockup gets too small, switch to the next one down instead of shrinking it further. Every lockup comes for light and for dark backgrounds.') +
    `<div class="grid" style="grid-template-columns:1.4fr 1.4fr 1fr 1fr 0.8fr">${row('light')}${row('dark')}</div>`
  );
}

function variants(n) {
  const items = [
    ['color-on-light', 'light', 'Colour on light', 'Obsidian artwork, deep cyan tagline. For white or light, plain backgrounds.'],
    ['color-on-dark', 'dark', 'Colour on dark', 'White artwork, electric cyan tagline. For obsidian or dark, plain backgrounds.'],
    ['mono-on-light', 'light', 'Mono on light', 'All obsidian. One-colour print, stamps, engraving on light material.'],
    ['mono-on-dark', 'dark', 'Mono on dark', 'All white. Embossing, etching, single-colour reverse print.'],
  ];
  return (
    head(`${n} · Logo`, 'Four colour variants', 'Prefer the colour variants. Use mono only where one colour is a production limit. Electric cyan is for dark backgrounds only and deep cyan for light backgrounds only.') +
    `<div class="grid" style="grid-template-columns:1fr 1fr">` +
    items
      .map(
        ([variant, theme, name, use]) =>
          `<div><div class="panel ${theme}" style="height:190px">${logoTag(`horizontal-${variant}`, { width: 340 })}</div><div class="cap"><h3>${name}</h3><p>${use}</p></div></div>`,
      )
      .join('') +
    `</div>`
  );
}

function clearSpace(n) {
  const art = logo('horizontal-color-on-light');
  const { R, w, h } = art;
  const [vx, vy] = art.viewBox.split(' ').map(Number);
  const zone = COLORS.deepCyan;
  const diagram =
    `<svg viewBox="${-R * 1.6} ${-R * 1.6} ${w + R * 3.2} ${h + R * 3.2}" width="560">` +
    `<rect x="${-R}" y="${-R}" width="${w + 2 * R}" height="${h + 2 * R}" fill="${zone}" fill-opacity="0.08" stroke="${zone}" stroke-width="5" stroke-dasharray="24 16"/>` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${COLORS.white}"/>` +
    [[-R, -R], [w, -R], [-R, h], [w, h]].map(([x, y]) => `<rect x="${x}" y="${y}" width="${R}" height="${R}" fill="${zone}" fill-opacity="0.22"/>`).join('') +
    `<svg x="0" y="0" width="${w}" height="${h}" viewBox="${vx} ${vy} ${w} ${h}">${art.inner}</svg>` +
    `<g stroke="${zone}" stroke-width="5" fill="none"><path d="M0 ${-R * 1.25}H${R}M0 ${-R * 1.4}V${-R * 1.1}M${R} ${-R * 1.4}V${-R * 1.1}"/></g>` +
    `<text x="${R / 2}" y="${-R * 1.33}" text-anchor="middle" font-family='"IBM Plex Mono"' font-weight="500" font-size="62" fill="${zone}">R</text>` +
    `<text x="${-R / 2}" y="${-R / 2 + 22}" text-anchor="middle" font-family='"IBM Plex Mono"' font-weight="500" font-size="62" fill="${zone}">1R</text>` +
    `</svg>`;
  const mm = (value) => `${value}mm`;
  const rows = MIN_SIZES.map((item) => {
    const size = item.axis === 'h' ? { height: mm(item.print) } : { width: mm(item.print) };
    const tag = logoTag(item.key, {}).replace(/ (width|height)="[^"]*"/g, '').replace('<svg ', `<svg style="width:${size.width ?? 'auto'};height:${size.height ?? 'auto'}" `);
    return `<tr><td style="width:${mm(56)}">${tag}</td><td><b style="font-weight:500">${item.label}</b></td><td>${item.screen}</td><td>${item.print} mm ${item.axis === 'h' ? 'tall' : 'wide'}</td></tr>`;
  }).join('');
  return (
    head(`${n} · Logo`, 'Clear space and minimum size', 'R is the outer diameter of one ring in the mark. Keep at least 1R empty on every side: no text, no page edge, no other logo, no busy photo detail.') +
    `<div class="grid" style="grid-template-columns:560px 1fr;gap:36px;align-items:start">` +
    `<div>${diagram}</div>` +
    `<div><table><tr><th>At minimum print size</th><th>Lockup</th><th>Screen</th><th>Print</th></tr>${rows}</table>` +
    `<p class="muted" style="font-size:11.5px;margin-top:10px">The logos in this table are at their true minimum print size when the PDF is printed at 100% on A4. Below these sizes the tagline or the ring holes stop reading.</p></div></div>`
  );
}

function colours(n) {
  const uses = {
    obsidian: 'Logo and text on light. Dark background.',
    white: 'Logo and text on dark. Light background.',
    'electric-cyan': 'Accent on dark backgrounds only.',
    'deep-cyan': 'Accent on light backgrounds only.',
  };
  const swatch = (s) => {
    const onDark = contrast(s.hex, COLORS.white) > contrast(s.hex, COLORS.obsidian);
    const text = onDark ? COLORS.white : COLORS.obsidian;
    return (
      `<div style="background:${s.hex};color:${text};height:170px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(18,18,18,${ALPHA.line})">` +
      `<p class="mono">${s.label}</p><div><p style="font:500 18px/1.2 ${FONTS.mono}">${s.hex}</p><p style="font-size:11.5px;margin-top:2px">RGB ${rgbOf(s.hex).join(', ')}</p><p style="font-size:11.5px;margin-top:6px">${uses[s.id]}</p></div></div>`
    );
  };
  const cell = (fg, bg) => {
    if (fg.hex === bg.hex) return '<td class="muted">—</td>';
    const ratio = contrast(fg.hex, bg.hex);
    return `<td><span class="chip" style="background:${bg.hex};color:${fg.hex}">Aa</span> &nbsp;<b style="font-weight:500">${ratioText(ratio)}</b> <span class="muted">${grade(ratio)}</span></td>`;
  };
  const rows = SWATCHES.map((fg) => `<tr><td><b style="font-weight:500">${fg.label}</b> text</td>${SWATCHES.map((bg) => cell(fg, bg)).join('')}</tr>`).join('');
  return (
    head(`${n} · Colour`, 'Four colours, nothing else', 'The whole brand runs on four colours. Softer tones for secondary text, borders, and surfaces are the text colour at lower opacity, never a new grey.') +
    `<div class="grid" style="grid-template-columns:repeat(4,1fr)">${SWATCHES.map(swatch).join('')}</div>` +
    `<h3 style="margin:22px 0 6px">Contrast (WCAG 2.2)</h3>` +
    `<table><tr><th></th>${SWATCHES.map((s) => `<th>On ${s.label.toLowerCase()}</th>`).join('')}</tr>${rows}</table>` +
    `<p class="muted" style="font-size:11.5px;margin-top:10px">AAA: 7:1 or more. AA: 4.5:1 or more for body text. Large text only: 3:1 or more, for text of 24 px (or 19 px bold) and above and for graphics. CMYK values are in the colour specification; no Pantone match has been made yet.</p>`
  );
}

function misuse(n) {
  const base = (inner, style = '') => `<div class="panel light" style="height:150px;overflow:hidden;${style}">${inner}${NO_BADGE}</div>`;
  const hori = (attrs = '', width = 190) => logoTag('horizontal-color-on-light', { width, attrs });
  const recolour = (from, to) => logoTag('horizontal-color-on-light', { width: 190 }).replaceAll(from.toLowerCase(), to);
  const tiles = [
    [base(hori(' style="transform:scaleX(1.5)"', 120)), 'Do not stretch or squash', 'Scale proportionally only.'],
    [base(hori(' style="transform:rotate(-14deg)"')), 'Do not rotate or skew', ''],
    [base(recolour(COLORS.obsidian, COLORS.deepCyan)), 'Do not recolour', 'Use the supplied variants.'],
    [base(recolour(COLORS.deepCyan, COLORS.electricCyan)), 'No electric cyan on light', 'It fails contrast. Use deep cyan.'],
    [base(hori(` style="filter:drop-shadow(5px 6px 3px rgba(18,18,18,0.55))"`)), 'No shadows, glows, outlines', ''],
    [base(hori(), `background:repeating-linear-gradient(60deg,${COLORS.white} 0 9px,rgba(18,18,18,0.5) 9px 14px)`), 'No busy backgrounds', 'Use a plain area or a solid brand colour.'],
    [base(`<div style="margin-left:150px">${hori('', 240)}</div>`), 'Do not crop', ''],
    [base(`<div style="display:flex;align-items:center;gap:6px">${hori('', 150)}<span style="font-size:15px;font-weight:500;line-height:1.1">Partner<br>Program</span></div>`), 'Nothing inside the clear space', 'Keep 1R empty on every side.'],
  ];
  return (
    head(`${n} · Logo`, 'Do not', 'Always place a supplied file. Never rebuild, retype, or adjust the logo.') +
    `<div class="grid" style="grid-template-columns:repeat(4,1fr);row-gap:20px">` +
    tiles.map(([tile, title, note]) => `<div>${tile}<div class="cap"><h3>${title}</h3><p>${note}</p></div></div>`).join('') +
    `</div>`
  );
}

function typography(n) {
  const sample = { display: 'Display headline', heading: 'Section titles sit here', subheading: 'Card and paragraph titles', body: 'Body text is set in Geist Regular with open line height.', label: 'Label · 02 · Data' };
  const rows = TYPE.map((t) => {
    const size = t.size;
    const style = `font:${t.weight} ${size}px/${t.line} ${FONTS[t.family]};letter-spacing:${t.tracking};${t.upper ? 'text-transform:uppercase;' : ''}`;
    return `<tr><td style="width:120px"><span class="mono muted">${t.label}</span></td><td style="${style}padding-top:12px;padding-bottom:12px">${sample[t.id]}</td><td style="width:270px;font-size:11.5px;letter-spacing:0.01em" class="muted">${t.face} ${t.weight} · ${t.size} px · ${t.tracking === '0' ? 'no' : t.tracking} tracking<br>${t.use}</td></tr>`;
  }).join('');
  return (
    head(`${n} · Typography`, 'Anta, Geist, and IBM Plex Mono', 'The same three typefaces as ixean.tech. Anta is for the one big statement. Geist carries headings and text. IBM Plex Mono, uppercase, carries labels and data. All three are free under the SIL Open Font License.') +
    `<table>${rows}</table>` +
    `<div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:20px;font-size:12px">` +
    `<div><h3>Weights</h3><p class="muted">Anta has one weight. Geist 500 for headings and titles, 400 for text. Plex Mono 500 for labels. Do not set Anta below 32 px or in paragraphs.</p></div>` +
    `<div><h3>Never retype the logo</h3><p class="muted">The wordmark and tagline are artwork, not Anta. Do not type IXEAN in any font to stand in for the logo.</p></div>` +
    `<div><h3>Fallbacks</h3><p class="muted">Where the fonts cannot load (email, shared Office files), use Inter or Arial, as the website does.</p></div></div>`
  );
}

function pattern(n) {
  const field = (theme, width, height, scale) => `<div style="border:1px solid rgba(18,18,18,${ALPHA.line})">${fieldSvg(theme, width, height, { scale })}</div>`;
  return (
    head(`${n} · Graphic language`, 'The circuit pattern', 'A supporting texture built from the logic of the mark: ring nodes, straight traces, and 45-degree bends. It is not the logo and never replaces it.') +
    `<div class="grid" style="grid-template-columns:1fr 1fr">${field('dark', 498, 250, 0.45)}${field('light', 498, 250, 0.45)}</div>` +
    `<div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:20px;font-size:12px">` +
    `<div><h3>Use</h3><ul class="muted"><li>As a quiet background on slides, social frames, event screens, and packaging.</li><li>Lines are the text colour at ${Math.round(LINE_OPACITY * 100)}% opacity, with one accent node per tile.</li><li>Scale it freely, but keep the lines hairline: 1 to 2 px on screen.</li></ul></div>` +
    `<div><h3>Do not</h3><ul class="muted"><li>Run it through the logo's clear space.</li><li>Put body text on top of a dense area.</li><li>Raise its opacity until it competes with content.</li><li>Redraw it with rounded corners or other angles.</li></ul></div>` +
    `<div><h3>Trace rule</h3><p class="muted" style="margin-bottom:12px">A divider with the same vocabulary: node, trace, one 45-degree step.</p>${traceRuleSvg('light', 300)}</div></div>`
  );
}

function voice(n) {
  const cards = VOICE.principles.map(([title, text]) => `<div><h3>${title}</h3><p class="muted" style="font-size:12px">${text}</p></div>`).join('');
  const rows = VOICE.examples.map(([write, avoid]) => `<tr><td style="width:50%">${write}</td><td class="muted">${avoid}</td></tr>`).join('');
  return (
    head(`${n} · Voice`, VOICE.title, VOICE.lede) +
    `<div class="grid" style="grid-template-columns:repeat(${VOICE.principles.length},1fr);margin-bottom:22px">${cards}</div>` +
    `<table><tr><th>Write</th><th>Avoid</th></tr>${rows}</table>` +
    `<p class="muted" style="font-size:11.5px;margin-top:10px">${VOICE.note}</p>`
  );
}

function motion(n) {
  const shot = (file, title, note) =>
    `<div><img src="${poster(file)}" style="width:100%;display:block" alt=""><div class="cap"><h3>${title}</h3><p>${note}</p></div></div>`;
  return (
    head(`${n} · Motion`, 'Signals travel the circuit', 'The mark is read as a circuit: four nodes, four traces, one bus. Motion follows those paths, and every animation resolves on the exact static logo.') +
    `<div class="grid" style="grid-template-columns:repeat(3,1fr)">` +
    shot('ixean-ignition-on-dark-1920x1080.png', 'Ignition · 5 s', 'Opens a video, presentation, or event screen.') +
    shot('ixean-formation-on-dark-1920x1080.png', 'Formation · 4.1 s', 'Opening for vertical layouts.') +
    shot('ixean-loader-circuit-on-dark-512x512.png', 'Loaders · 1.2 to 3.7 s', 'Circuit, rotor, handshake, progress.').replace('width:100%', 'width:100%;aspect-ratio:16/9;object-fit:contain') +
    `</div>` +
    `<div class="grid" style="grid-template-columns:1fr 1fr 1fr;margin-top:20px;font-size:12px">` +
    `<div><h3>Easing</h3><p class="muted">Arrive: cubic-bezier(0.19, 1, 0.22, 1). Reveal: cubic-bezier(0.22, 1, 0.36, 1). Things land fast and settle; nothing bounces.</p></div>` +
    `<div><h3>Rules</h3><p class="muted">Play the opener once and never cut it before the end frame. Close with Dispersal. Show a loader only while something loads.</p></div>` +
    `<div><h3>Accessibility</h3><p class="muted">Honour reduced motion with the static logo. No more than three flashes in a second. A loop longer than 5 s needs a way to stop.</p></div></div>`
  );
}

function applications(n, previews) {
  const shot = (data, title, note, style = '') =>
    `<div><div class="panel light" style="height:250px;padding:16px;background:rgba(18,18,18,${ALPHA.surface})"><img src="${png64(data)}" alt="" style="max-width:100%;max-height:100%;display:block;box-shadow:0 0 0 1px rgba(18,18,18,${ALPHA.line});${style}"></div><div class="cap"><h3>${title}</h3><p>${note}</p></div></div>`;
  return (
    head(`${n} · Layouts`, 'Stationery and frames', 'Start from a template in assets/templates/ instead of building from scratch. Replace the text in [square brackets].') +
    `<div class="grid" style="grid-template-columns:repeat(4,1fr)">` +
    shot(previews.cardFront, 'Business card', '85 × 55 mm with 3 mm bleed. PDF.') +
    shot(previews.cardBack, 'Business card, back', 'Name, title, and contact lines.') +
    shot(previews.social, 'Social frames', 'Square, portrait, story, title card, video-call background.') +
    shot(previews.signature, 'Email signature', 'HTML that pastes into any mail app.') +
    `</div>` +
    `<div class="grid" style="grid-template-columns:1fr 1fr;margin-top:18px;font-size:12px">` +
    `<div><h3>Slides</h3><p class="muted">ixean-presentation-template.pptx: Title, Section, Content light, Content dark, Closing. Opens in PowerPoint, Keynote, and Google Slides.</p></div>` +
    `<div><h3>Letterhead</h3><p class="muted">ixean-letterhead-a4.docx and ixean-letterhead-letter.docx, with the logo in the header at 55 mm.</p></div></div>`
  );
}

export async function buildGuidelines(ctx) {
  const list = [
    ['glance', 'The brand', glance, { dark: true }],
    ['lockups', 'Logo', lockups],
    ['variants', 'Logo', variants],
    ['clear-space', 'Logo', clearSpace],
    ['misuse', 'Logo', misuse],
    ['colour', 'Colour', colours],
    ['typography', 'Typography', typography],
    ['devices', 'Graphic language', devices],
    ['pattern', 'Graphic language', pattern],
    ['photography', 'Photography', imageryPage],
    ['products', 'Products', productsPage],
    ...(VOICE ? [['voice', 'Voice', voice]] : []),
    ['motion', 'Motion', motion, { dark: true }],
    ['layouts-deck', 'Layouts', (n) => layoutsDeck(n, ctx.previews), { dark: true }],
    ['layouts-print', 'Layouts', (n) => layoutsPrint(n, ctx.previews)],
    ['applications', 'Layouts', (n) => applications(n, ctx.previews)],
  ];
  // Sections are numbered in order of first appearance, so leaving a page out never leaves a gap.
  const sections = [...new Set(list.map(([, section]) => section))];
  const pages = list.map(([id, section, render, options = {}]) => {
    const n = String(sections.indexOf(section) + 1).padStart(2, '0');
    return [id, `${n} ${section}`, render(n), options];
  });
  const body = cover() + pages.map(([id, section, content, options], index) => page(id, index + 2, section, content, options)).join('');
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>IXEAN brand guidelines ${VERSION}</title><style>${fontFaceCss()}${KIT_CSS}${CSS}</style><body>${body}</body></html>`;

  writeOut(join(DIR, 'ixean-brand-guidelines.pdf'), await ctx.renderer.pdf(html));
  const shots = await ctx.renderer.elements(html, '.page', { width: PAGE.width, height: PAGE.height }, 2);
  for (const shot of shots) writeOut(join(DIR, 'pages', `${shot.id}.png`), shot.data);
  return shots.length + 1;
}
