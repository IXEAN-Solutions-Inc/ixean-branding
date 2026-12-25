// Turns laid-out HTML pages into the files people use: PDF at real size, one preview PNG per page, and
// (for templates) an editable PowerPoint file. Each step also writes a manifest.json that the website reads.
import { basename, join, relative } from 'node:path';
import { ASSETS, THEMES, writeOut } from './brand.mjs';
import { doc } from './kit.mjs';
import { measure, writePptx } from './pptx.mjs';

const MM_PER_PX = 25.4 / 96;

export const sheet = (theme, w, h, unit, body, extra = '') =>
  `<section class="sheet k ${theme}" data-theme="${theme}" style="width:${w}px;height:${h}px;--u:${unit}px;${extra}">${body}</section>`;

// `mm` is the finished width in millimetres; the page is scaled from pixels to that size. `bleed` extends the
// page background past the trim on every side, so nothing but background may touch the edge of a bled page.
export async function publish(ctx, { dir, name, title, pages, w, h, mm, bleed = 0, css = '', pdf = true, pptx = false, scale = 2 }) {
  const files = [];
  const previews = [];
  const base = `*{-webkit-print-color-adjust:exact}.notext [data-t]{visibility:hidden}${css}`;
  const html = doc(`<body>${pages.join('')}</body>`, base);
  const size = { width: w, height: h };
  if (pdf) {
    const zoom = mm / w / MM_PER_PX;
    const wrapped = pages
      .map((page) => `<div style="width:${mm + bleed * 2}mm;height:${(mm * h) / w + bleed * 2}mm;padding:${bleed}mm;overflow:hidden;break-after:page;background:${THEMES[/data-theme="(\w+)"/.exec(page)[1]].bg}"><div style="zoom:${zoom}">${page}</div></div>`)
      .join('');
    const pageCss = `@page{size:${mm + bleed * 2}mm ${(mm * h) / w + bleed * 2}mm;margin:0}`;
    files.push(writeOut(join(dir, `${name}.pdf`), await ctx.renderer.pdf(doc(`<body>${wrapped}</body>`, base + pageCss))));
  }
  const shots = await ctx.renderer.elements(html, '.sheet', size, scale);
  shots.forEach((shot, index) => previews.push(writeOut(join(dir, 'previews', `${name}${shots.length > 1 ? `-${String(index + 1).padStart(2, '0')}` : ''}.png`), shot.data)));
  if (pptx) {
    const layout = await ctx.renderer.evaluate(html, size, measure);
    const bare = await ctx.renderer.elements(html.replace('<body>', '<body class="notext">'), '.sheet', size, scale);
    // PowerPoint pages stop at 56 inches, so large formats are written at a reduced scale.
    const inches = Math.min(mm / 25.4, 40 / Math.max(1, h / w));
    files.push(writeOut(join(dir, `${name}.pptx`), await writePptx(layout, bare.map((shot) => shot.data), { w, h, inchPerPx: inches / w, title })));
  }
  return { files, previews, shots: shots.map((shot) => shot.data) };
}

// status: ready (use as is), template (fill in the placeholders), proposed (needs approval), concept (shows an idea).
export class Manifest {
  constructor(dir, group, intro) {
    Object.assign(this, { dir, data: { group, intro, items: [] } });
  }
  add(title, note, status, { files, previews }) {
    const rel = (path) => relative(ASSETS, path).replaceAll('\\', '/');
    this.data.items.push({ title, note, status, files: files.map((path) => ({ label: basename(path).split('.').pop().toUpperCase(), path: rel(path) })), previews: previews.map(rel) });
  }
  write() {
    writeOut(join(this.dir, 'manifest.json'), `${JSON.stringify(this.data, null, 2)}\n`);
    return 1 + this.data.items.reduce((sum, item) => sum + item.files.length + item.previews.length, 0);
  }
}
