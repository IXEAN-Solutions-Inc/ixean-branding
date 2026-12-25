// One-page A4 datasheets: one per platform, and one for the SIAS software modules.
// All copy comes from lib/content.mjs, which quotes ixean.tech.
import { join } from 'node:path';
import { ASSETS, COMPANY, logoTag, writeOut } from '../lib/brand.mjs';
import { CONTACT, HEADLINES, PLATFORMS, SIAS, SOFTWARE } from '../lib/content.mjs';
import { stackMatrix } from '../lib/diagrams.mjs';
import { doc, eyebrow, photo, rows, tag } from '../lib/kit.mjs';

const DIR = join(ASSETS, 'templates', 'datasheets');
const W = 794; // A4 portrait at 96 px per inch
const H = 1123;
const M = 48;

const CSS = `
@page{size:210mm 297mm;margin:0}
.sheet{width:${W}px;height:${H}px;--u:1.5px;page-break-after:always}
.abs{position:absolute}
.name{font:500 84px/0.95 Geist,sans-serif;letter-spacing:-0.05em;margin-left:-4px}
.stat{font:500 58px/0.95 Geist,sans-serif;letter-spacing:-0.05em}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.step{border-top:1px solid rgba(var(--fg),0.22);padding-top:10px}
.step h3{font:500 15px/1.2 Geist,sans-serif;letter-spacing:-0.015em;margin:8px 0 6px}
.step p{font-size:10.8px;line-height:1.45}
.h{font:500 26px/1.05 Geist,sans-serif;letter-spacing:-0.03em}
.footer{position:absolute;left:${M}px;right:${M}px;bottom:36px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(var(--fg),0.22);padding-top:18px}
.module{border-top:1px solid rgba(var(--fg),0.22);padding-top:14px}
`;

const footer = () =>
  `<div class="footer">${tag(HEADLINES.cta)}` +
  `<p class="t-mono mut" style="text-align:right;line-height:1.7">${CONTACT.email} · ${CONTACT.web}<br>${COMPANY.legalName} · ${CONTACT.place}</p></div>`;

function platformSheet(product) {
  const top = 300;
  const dark = 444;
  const steps = product.steps
    .map(([title, text], index) => `<div class="step"><p class="t-mono acc">${String(index + 1).padStart(2, '0')}</p><h3>${title}</h3><p class="mut">${text}</p></div>`)
    .join('');
  return (
    `<section class="sheet k light" id="${product.id}">` +
    `<div class="dark abs" style="left:0;top:0;width:${W}px;height:${dark}px">` +
    `<div class="abs" style="left:${M}px;top:44px">${logoTag('horizontal-no-tagline-on-dark', { width: 132 })}</div>` +
    photo(product.studio, { style: `position:absolute;right:0;top:0;width:400px;height:${top}px`, hud: 'Datasheet' }) +
    `<div class="abs" style="left:${M}px;bottom:${dark - top + 18}px;width:330px">${eyebrow(product.kind)}<h1 class="name" style="margin-top:16px">${product.name}</h1></div>` +
    `<div class="abs" style="left:${M}px;top:${top + 30}px;width:400px"><p style="font-size:14.5px;line-height:1.48">${product.summary}</p></div>` +
    `<div class="abs" style="left:498px;right:${M}px;top:${top + 32}px"><p class="stat">${product.stat[0]}</p><p class="t-mono mut" style="margin-top:10px">${product.stat[1]}</p></div>` +
    `</div>` +
    `<div class="abs" style="left:${M}px;right:${M}px;top:${dark + 34}px">${eyebrow('Specifications')}` +
    `<div style="margin-top:14px;--lw:112px">${rows(product.specs, { end: true })}</div>` +
    `<div style="margin-top:32px">${eyebrow('In operation')}<h2 class="h" style="margin:14px 0 20px">${product.stepsTitle}</h2>` +
    `<div class="steps">${steps}</div></div>` +
    `<p style="margin-top:24px;font-size:13px;font-weight:500;letter-spacing:-0.005em;max-width:600px">${product.closing}</p></div>` +
    footer() +
    `</section>`
  );
}

function softwareSheet() {
  const uses = SOFTWARE.map((module) => PLATFORMS.map((p) => p.specs.at(-1)[1].includes(module.name)));
  const modules = SOFTWARE.map(
    (item) =>
      `<div class="module"><p class="stat" style="font-size:40px">${item.stat[0]}</p><p class="t-mono mut" style="margin:8px 0 18px">${item.stat[1]}</p>` +
      `<h3 style="font:500 22px/1.1 Geist,sans-serif;letter-spacing:-0.03em">${item.name}</h3><p class="t-mono acc" style="margin:6px 0 10px">${item.kind} · “${item.meaning}”</p>` +
      `<p class="mut" style="font-size:12px;margin-bottom:14px">${item.summary}</p>` +
      `<div style="--lw:78px;font-size:11.5px">${rows(item.specs, { end: true })}</div></div>`,
  ).join('');
  return (
    `<section class="sheet k light" id="sias">` +
    `<div class="dark abs" style="left:0;top:0;width:${W}px;height:400px">` +
    `<div class="abs" style="left:${M}px;top:44px">${logoTag('horizontal-no-tagline-on-dark', { width: 132 })}</div>` +
    `<div class="abs" style="left:${M}px;top:128px;width:370px">${eyebrow(`${SIAS.name} · ${SIAS.long}`)}` +
    `<h1 class="h" style="font-size:38px;margin-top:20px">${HEADLINES.sias}</h1></div>` +
    `<div class="abs" style="left:450px;right:${M}px;top:132px">${stackMatrix(PLATFORMS.map((p) => p.name), SOFTWARE.map((s) => s.name), uses)}` +
    `<p class="t-mono mut" style="margin-top:18px">Which module runs on which drone</p></div></div>` +
    `<div class="abs" style="left:${M}px;right:${M}px;top:438px">${eyebrow('Software modules')}` +
    `<h2 class="h" style="margin:14px 0 24px">${HEADLINES.software[0]} <span class="dim">${HEADLINES.software[1]}</span></h2>` +
    `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:26px">${modules}</div>` +
    `<p style="margin-top:28px;font-size:13.5px;font-weight:500;max-width:560px">Mata, Landas and Diwa can also be supplied as separate modules to other drone and robotics companies.</p></div>` +
    footer() +
    `</section>`
  );
}

export async function buildDatasheets(ctx) {
  const sheets = [...PLATFORMS.map((product) => [product.id, platformSheet(product)]), ['sias-software', softwareSheet()]];
  ctx.previews.datasheets = {};
  for (const [id, body] of sheets) {
    const html = doc(`<body>${body}</body>`, CSS);
    writeOut(join(DIR, `ixean-datasheet-${id}-a4.pdf`), await ctx.renderer.pdf(html));
    const png = await ctx.renderer.png(html, W, H, { scale: 2 });
    writeOut(join(DIR, `ixean-datasheet-${id}-preview.png`), png);
    ctx.previews.datasheets[id] = png;
  }
  return sheets.length * 2;
}
