// Visual brand guidelines: one A4 landscape PDF, plus each page as a PNG for the Markdown docs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, COLORS, FONTS, SWATCHES, THEMES, contrast, fontFaceCss, grade, logo, logoTag, ratioText, rgbOf, writeOut } from '../lib/brand.mjs';
import { LINE_OPACITY, fieldSvg, traceRuleSvg } from '../lib/circuit.mjs';
import { ALPHA, TYPE } from './tokens.mjs';
import { VOICE } from '../lib/voice.mjs';

const DIR = join(ASSETS, 'guidelines');
const PAGE = { width: 1123, height: 794 }; // A4 landscape at 96 px per inch
const VERSION = '1.1';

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
.page{width:${PAGE.width}px;height:${PAGE.height}px;position:relative;overflow:hidden;page-break-after:always;padding:56px 56px 64px;background:${COLORS.white};color:${COLORS.obsidian};--fg:18,18,18;--accent:${COLORS.deepCyan}}
.page.dark{background:${COLORS.obsidian};color:${COLORS.white};--fg:244,246,248;--accent:${COLORS.electricCyan}}
.mono{font:500 10px/1.3 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase}
.eyebrow{color:var(--accent);margin:0 0 14px}
h1{font:400 60px/0.92 ${FONTS.display};letter-spacing:-0.04em;margin:0}
h2{font-weight:500;font-size:32px;line-height:1.05;letter-spacing:-0.025em;margin:0 0 12px}
h3{font-weight:500;font-size:14px;letter-spacing:-0.01em;margin:0 0 3px}
p{margin:0}
.lede{max-width:74ch;color:rgba(var(--fg),${ALPHA.muted});margin-bottom:26px}
.muted{color:rgba(var(--fg),${ALPHA.muted})}
.foot{position:absolute;left:56px;right:56px;bottom:26px;display:flex;justify-content:space-between;color:rgba(var(--fg),${ALPHA.faint})}
.grid{display:grid;gap:14px}
.grid>*{min-width:0}
.panel{border:1px solid rgba(var(--fg),${ALPHA.line});display:flex;align-items:center;justify-content:center;position:relative}
.panel.dark{background:${COLORS.obsidian};border-color:${COLORS.obsidian}}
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
    `<section class="page${dark ? ' dark' : ''}" id="${id}">${body}` +
    `<div class="foot mono"><span>IXEAN · Brand guidelines ${VERSION}</span><span>${section} · ${String(number).padStart(2, '0')}</span></div></section>`
  );
}

const head = (eyebrow, title, lede) => `<p class="mono eyebrow">${eyebrow}</p><h2>${title}</h2><p class="lede">${lede}</p>`;

function cover() {
  return (
    `<section class="page dark" id="cover" style="padding:0">` +
    `<div style="position:absolute;left:640px;top:0;border-left:1px solid rgba(244,246,248,${LINE_OPACITY})">${fieldSvg('dark', PAGE.width - 640, PAGE.height, { scale: 1.2 })}</div>` +
    `<div style="position:absolute;left:0;top:0;bottom:0;width:640px;padding:112px;display:flex;flex-direction:column;justify-content:space-between">` +
    `${logoTag('horizontal-color-on-dark', { width: 330 })}` +
    `<div><p class="mono eyebrow">Version ${VERSION}</p><h1>Brand guidelines</h1>` +
    `<p class="muted" style="margin-top:22px;max-width:44ch">How to use the IXEAN logo, colours, typography, circuit pattern, motion, and templates.</p></div></div></section>`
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
    head(`${n} · Applications`, 'Templates', 'Start from a template in assets/templates/ instead of building from scratch. Replace the text in [square brackets].') +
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
    ['lockups', 'Logo', lockups],
    ['variants', 'Logo', variants],
    ['clear-space', 'Logo', clearSpace],
    ['misuse', 'Logo', misuse],
    ['colour', 'Colour', colours],
    ['typography', 'Typography', typography],
    ['pattern', 'Graphic language', pattern],
    ...(VOICE ? [['voice', 'Voice', voice]] : []),
    ['motion', 'Motion', motion, { dark: true }],
    ['applications', 'Applications', (n) => applications(n, ctx.previews)],
  ];
  // Sections are numbered in order of first appearance, so leaving a page out never leaves a gap.
  const sections = [...new Set(list.map(([, section]) => section))];
  const pages = list.map(([id, section, render, options = {}]) => {
    const n = String(sections.indexOf(section) + 1).padStart(2, '0');
    return [id, `${n} ${section}`, render(n), options];
  });
  const body = cover() + pages.map(([id, section, content, options], index) => page(id, index + 2, section, content, options)).join('');
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>IXEAN brand guidelines ${VERSION}</title><style>${fontFaceCss()}${CSS}</style><body>${body}</body></html>`;

  writeOut(join(DIR, 'ixean-brand-guidelines.pdf'), await ctx.renderer.pdf(html));
  const shots = await ctx.renderer.elements(html, '.page', { width: PAGE.width, height: PAGE.height }, 2);
  for (const shot of shots) writeOut(join(DIR, 'pages', `${shot.id}.png`), shot.data);
  return shots.length + 1;
}
