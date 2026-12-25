// Product lockups: the IXEAN mark, a hairline, and the product name outlined from Geist Medium.
// PROPOSED, not approved artwork: ixean.tech sets product names as plain text. See docs/brand-review.md.
// The name is converted to outlines, so the files need no font. The mark is read from the generated logo SVG.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import opentype from 'opentype.js';
import { ASSETS, THEMES, logo, writeOut } from '../lib/brand.mjs';
import { APPLICATIONS, PLATFORMS, SIAS, SOFTWARE } from '../lib/content.mjs';

const require = createRequire(import.meta.url);
const DIR = join(ASSETS, 'products');
const font = opentype.loadSync(require.resolve('@fontsource/geist/files/geist-latin-500-normal.woff'));

export const PRODUCT_NAMES = [...PLATFORMS, ...SOFTWARE, ...APPLICATIONS].map(({ id, name }) => ({ id, name })).concat({ id: 'sias', name: SIAS.name });

// Proportions are fractions of the mark's height, so the lockup scales with the mark.
const CAP = 0.4; // cap height of the name
const GAP = 0.3; // mark to hairline, and hairline to name
const TRACKING = -0.03; // em, as product names are set on ixean.tech

export function lockupSvg(name, themeId) {
  const mark = logo(`mark-on-${themeId}`);
  const { fg } = THEMES[themeId];
  const [minX, minY] = mark.viewBox.split(' ').map(Number);
  const capHeight = font.tables.os2.sCapHeight / font.unitsPerEm;
  const size = (mark.h * CAP) / capHeight;
  const gap = mark.h * GAP;
  const x = mark.w + gap * 2;
  const baseline = mark.h / 2 + (mark.h * CAP) / 2;
  const path = font.getPath(name, x, baseline, size, { letterSpacing: TRACKING });
  const box = path.getBoundingBox();
  const width = Math.ceil(box.x2);
  const rule = mark.h * 0.014;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${mark.h}" role="img" aria-label="IXEAN ${name}"><title>IXEAN ${name}</title>` +
    `<g transform="translate(${-minX} ${-minY})">${mark.inner}</g><rect x="${(mark.w + gap - rule / 2).toFixed(1)}" y="${(mark.h * 0.14).toFixed(1)}" width="${rule.toFixed(1)}" height="${(mark.h * 0.72).toFixed(1)}" fill="${fg}" fill-opacity="0.3"/>` +
    `<path fill="${fg}" d="${path.toPathData(1)}"/></svg>`
  );
}

export async function buildProducts(ctx) {
  let count = 0;
  for (const { id, name } of PRODUCT_NAMES) {
    for (const theme of ['dark', 'light']) {
      const svg = lockupSvg(name, theme);
      writeOut(join(DIR, 'svg', `ixean-${id}-on-${theme}.svg`), svg);
      const [, , w, h] = /viewBox="([^"]+)"/.exec(svg)[1].split(' ').map(Number);
      const height = 240;
      const width = Math.round((w * height) / h);
      const html = `<!doctype html><html><body style="margin:0">${svg.replace('<svg ', `<svg width="${width}" height="${height}" style="display:block" `)}</body></html>`;
      writeOut(join(DIR, 'png', `ixean-${id}-on-${theme}.png`), await ctx.renderer.png(html, width, height, { transparent: true }));
      count += 2;
    }
  }
  return count;
}
