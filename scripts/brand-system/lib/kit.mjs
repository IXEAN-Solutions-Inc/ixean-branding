// The IXEAN layout kit: the graphic devices of ixean.tech as reusable HTML and CSS, shared by the deck,
// datasheets, social kit, and guidelines. Sizes are in units of --u, which each canvas sets (px per unit).
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COLORS, FONTS, fontFaceCss } from './brand.mjs';
import { ALPHA } from '../steps/tokens.mjs';

const IMAGERY = join(dirname(fileURLToPath(import.meta.url)), '..', 'source', 'imagery');
const cache = new Map();

// A source photograph as a data URI. Photographs come from ixean.tech and are listed in source/imagery/README.md.
export function imagery(name) {
  if (!cache.has(name)) {
    const path = join(IMAGERY, `${name}.webp`);
    if (!existsSync(path)) throw new Error(`no source image: ${name}`);
    cache.set(name, `data:image/webp;base64,${readFileSync(path).toString('base64')}`);
  }
  return cache.get(name);
}

export const u = (n) => `calc(var(--u)*${n})`;

export const KIT_CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0}
svg{display:block}
p,h1,h2,h3{margin:0;font-weight:inherit;font-size:inherit}
.k{position:relative;overflow:hidden;font:400 ${u(8.5)}/1.45 ${FONTS.sans};letter-spacing:0.01em;-webkit-font-smoothing:antialiased;background:var(--bg);color:rgb(var(--fg))}
.k.dark,.k .dark{--bg:${COLORS.obsidian};--fg:244,246,248;--accent:${COLORS.electricCyan};--on-accent:${COLORS.obsidian}}
.k.light,.k .light{--bg:${COLORS.white};--fg:18,18,18;--accent:${COLORS.deepCyan};--on-accent:${COLORS.white}}
.k .dark,.k .light{background:var(--bg);color:rgb(var(--fg))}
.t-display{font:400 ${u(60)}/0.92 ${FONTS.display};letter-spacing:-0.04em}
.t-h{font:500 ${u(40)}/1.02 ${FONTS.sans};letter-spacing:-0.035em}
.t-sub{font:500 ${u(13)}/1.2 ${FONTS.sans};letter-spacing:-0.018em}
.t-mono{font:500 ${u(6)}/1.3 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase}
.mut{color:rgba(var(--fg),${ALPHA.muted})}
.dim{color:rgba(var(--fg),${ALPHA.faint})}
.acc{color:var(--accent)}
.eyebrow{display:flex;align-items:center;gap:${u(4)};color:rgba(var(--fg),${ALPHA.muted})}
.eyebrow svg{width:${u(17)};height:${u(5)};flex:none;overflow:visible}
.tag{display:inline-flex;align-items:center;gap:${u(4)};padding:${u(6)} ${u(10)} ${u(6)} ${u(9)};background:var(--accent);color:var(--on-accent);clip-path:polygon(0 0,100% 0,100% calc(100% - ${u(5)}),calc(100% - ${u(5)}) 100%,0 100%)}
.tag svg{width:${u(5.5)};height:${u(5.5)};flex:none}
.rows .row{display:grid;grid-template-columns:${u(11)} var(--lw,${u(56)}) 1fr;align-items:baseline;padding:${u(6)} 0;border-top:1px solid rgba(var(--fg),${ALPHA.lineStrong})}
.rows .n{color:rgba(var(--fg),${ALPHA.faint})}
.rows .l{color:rgba(var(--fg),${ALPHA.muted});padding-right:${u(6)}}
.rows.end .row:last-child{border-bottom:1px solid rgba(var(--fg),${ALPHA.lineStrong})}
.photo{position:relative;overflow:hidden;background:${COLORS.white}}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.04)}
.photo.night img{filter:grayscale(1) brightness(0.5) contrast(1.15)}
.photo.night{background:${COLORS.obsidian}}
.photo .node{position:absolute;right:${u(5)};bottom:${u(5)};width:${u(5)};height:${u(5)};border:${u(0.6)} solid var(--node,${COLORS.deepCyan});border-radius:50%}
.hud{position:absolute;inset:${u(6)};pointer-events:none}
.hud i{position:absolute;width:${u(9)};height:${u(9)};border:0 solid ${COLORS.electricCyan}}
.hud i:nth-child(1){left:0;top:0;border-left-width:${u(0.75)};border-top-width:${u(0.75)}}
.hud i:nth-child(2){right:0;top:0;border-right-width:${u(0.75)};border-top-width:${u(0.75)}}
.hud i:nth-child(3){left:0;bottom:0;border-left-width:${u(0.75)};border-bottom-width:${u(0.75)}}
.hud i:nth-child(4){right:0;bottom:0;border-right-width:${u(0.75)};border-bottom-width:${u(0.75)}}
.hud b{position:absolute;left:${u(5)};top:${u(4.5)};font:500 ${u(4.6)}/1 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase;color:${COLORS.electricCyan}}
.ph{color:var(--accent);border-bottom:1px dashed var(--accent)}
.phbox{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:${u(3)};border:1px dashed var(--accent);color:var(--accent);background:rgba(var(--fg),${ALPHA.surface});padding:${u(6)}}
.hair{height:1px;background:rgba(var(--fg),${ALPHA.lineStrong})}
`;

export const doc = (body, css = '') =>
  `<!doctype html><html lang="en"><meta charset="utf-8"><style>${fontFaceCss()}${KIT_CSS}${css}</style>${body}</html>`;


// Node-and-trace marker: the device that opens every label, taken from the mark's ring nodes.
export const MARKER = `<svg viewBox="0 0 34 10" fill="none" stroke="var(--accent)" stroke-width="1.5"><circle cx="5" cy="5" r="3.75"/><path d="M8.75 5H34"/></svg>`;
export const eyebrow = (text, attrs = '') => `<div class="eyebrow t-mono" ${attrs}>${MARKER}<span data-t>${text}</span></div>`;

const RING = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="1.6 1.55"><circle cx="6" cy="6" r="4.6"/></svg>`;
export const tag = (text, attrs = '') => `<div class="tag t-mono" ${attrs}>${RING}<span data-t>${text}</span></div>`;

// Numbered specification rows: 01 LABEL value.
export const rows = (pairs, { end = false, attrs = '' } = {}) =>
  `<div class="rows${end ? ' end' : ''}" ${attrs}>` +
  pairs
    .map(([label, value], index) => `<div class="row"><div class="n t-mono"><span data-t>${String(index + 1).padStart(2, '0')}</span></div><div class="l t-mono"><span data-t>${label}</span></div><div class="v"><span data-t>${value}</span></div></div>`)
    .join('') +
  `</div>`;

// Photograph, always monochrome. `night` darkens it for text on top; `hud` adds the cyan corner brackets.
export function photo(name, { style = '', night = false, node = false, hud = null, pos = 'center' } = {}) {
  const brackets = hud === null ? '' : `<div class="hud"><i></i><i></i><i></i><i></i>${hud ? `<b>${hud}</b>` : ''}</div>`;
  return `<div class="photo${night ? ' night' : ''}" style="${style}"><img src="${imagery(name)}" style="object-position:${pos}" alt="">${brackets}${node ? '<span class="node"></span>' : ''}</div>`;
}

// Two-tone headline: the strong clause at full strength, the other at the faint step.
export const twoTone = (strong, soft, softFirst = false) => (softFirst ? `<span class="dim">${soft}</span> ${strong}` : `${strong} <span class="dim">${soft}</span>`);

// Placeholders. Inline: [text] in the accent colour with a dashed underline. Box: a dashed frame that names
// what goes there. Every unfinished detail uses one of these, so nothing unfinished can pass as final.
export const ph = (text) => `<span class="ph">[${text}]</span>`;
export const phBox = (title, note = '', style = '') =>
  `<div class="phbox" style="${style}"><p class="t-mono"><span data-t>[${title}]</span></p>${note ? `<p style="font-size:${u(6.5)};line-height:1.35"><span data-t>${note}</span></p>` : ''}</div>`;
