// Icon set and diagram set. Icons use the mark's parts: ring nodes, straight traces, and 45-degree corners.
import { join } from 'node:path';
import { ASSETS, FONTS, THEMES, writeOut } from '../lib/brand.mjs';
import { A4_CSS, T } from '../lib/a4.mjs';
import { PLATFORMS, SOFTWARE } from '../lib/content.mjs';
import { flankDiagram, interceptDiagram, onboardDiagram, corridorDiagram, searchDiagram, stackMatrix } from '../lib/diagrams.mjs';
import { doc, eyebrow } from '../lib/kit.mjs';
import { Manifest, publish, sheet } from '../lib/publish.mjs';

const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const p = (d) => `<path d="${d}"/>`;

// 24 x 24 grid, 1.5 stroke, 2-unit margin.
export const ICONS = {
  drone: p('M8 8L10 10M16 8L14 10M8 16L10 14M16 16L14 14') + c(6, 6, 2.75) + c(18, 6, 2.75) + c(6, 18, 2.75) + c(18, 18, 2.75) + p('M10 10H14V14H10Z'),
  swarm: c(12, 5, 2.25) + c(5, 18, 2.25) + c(19, 18, 2.25) + p('M11 7L6 16M13 7L18 16M7.25 18H16.75'),
  mesh: c(5, 5, 2) + c(19, 5, 2) + c(5, 19, 2) + c(19, 19, 2) + c(12, 12, 2) + p('M6.5 6.5L10.5 10.5M17.5 6.5L13.5 10.5M6.5 17.5L10.5 13.5M17.5 17.5L13.5 13.5'),
  search: p('M3 20V4H21V20Z') + p('M6 17H18L6 12.5H18L6 8H18'),
  detect: p('M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16') + c(12, 12, 3.25),
  track: c(12, 12, 3) + p('M12 3V7M12 17V21M3 12H7M17 12H21') + c(12, 12, 7),
  intercept: p('M3 21L12 12M8 12H12V16') + p('M15 3H21V9L18 12L12 6Z'),
  camera: p('M3 7H14L16 9V17H3Z') + p('M16 12L21 8V18L16 14') + c(9, 12, 2.25),
  thermal: p('M10 14V5A2 2 0 0 1 14 5V14') + c(12, 17, 4) + p('M12 10V15M17 5H20M17 9H20'),
  infrared: c(6, 12, 3) + p('M12 6L20 4M12.5 12H21M12 18L20 20'),
  'night-vision': p('M20 14A8.5 8.5 0 1 1 10 4A7 7 0 0 0 20 14Z') + c(18, 6, 1.75),
  imu: p('M12 3L20 7.5V16.5L12 21L4 16.5V7.5Z') + p('M12 12V21M12 12L20 7.5M12 12L4 7.5'),
  processor: p('M6 6H18V18H6Z') + c(12, 12, 2.5) + p('M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21'),
  'no-gps': c(12, 10, 2.5) + p('M12 21L6 13A7 7 0 1 1 18 13Z') + p('M3 3L21 21'),
  'no-signal': p('M4 19V16M9 19V13M14 19V9M19 19V5M3 3L21 21'),
  'no-cloud': p('M7 18H17A4 4 0 0 0 17.5 10A6 6 0 0 0 6.5 9A4.6 4.6 0 0 0 7 18Z') + p('M3 3L21 21'),
  waypoint: c(5, 18, 2.25) + c(19, 6, 2.25) + p('M7.25 18H11L15 6H16.75'),
  return: p('M9 5L4 10L9 15') + p('M4 10H16L20 14V20'),
  perch: p('M3 20H21M7 20V16M17 20V16M7 16H17') + p('M9 16V11L11 9H15V16') + c(12, 5, 2),
  alert: p('M12 3L22 20H2Z') + p('M12 9V14') + c(12, 17, 0.6),
  operator: c(12, 7, 3.5) + p('M4 21V18L7 14H17L20 18V21'),
  interface: p('M3 4H21V17H3Z') + p('M9 21H15M12 17V21') + p('M6 13L10 9L13 12L18 7'),
  battery: p('M3 7H18V17H3Z') + p('M21 10V14') + p('M6 10V14M10 10V14'),
  range: c(12, 12, 1.75) + c(12, 12, 5) + c(12, 12, 9),
  solar: p('M5 5H19L21 18H3Z') + p('M12 5V18M4 11.5H20') + p('M12 18V21'),
  city: p('M3 21V10H9V21M9 21V4H15V21M15 21V13H21V21') + p('M12 8V8.5M12 12V12.5M12 16V16.5'),
  shield: p('M12 3L20 6V12L12 21L4 12V6Z') + c(12, 11, 2.5),
  truck: p('M2 6H14V17H2ZM14 10H18L22 13V17H14') + c(7, 18, 2) + c(17.5, 18, 2),
  crop: p('M12 21V9M12 14L6 10V6L12 9L18 6V10L12 14') + c(12, 5, 2),
  document: p('M5 3H15L19 7V21H5Z') + p('M9 10H15M9 14H15M9 18H12'),
};

const svgIcon = (inner, colour) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="${colour}" stroke-width="1.5" stroke-linejoin="miter" stroke-linecap="butt">${inner}</svg>\n`;

const uses = SOFTWARE.map((s) => PLATFORMS.map((x) => x.specs.at(-1)[1].includes(s.name)));
const DIAGRAMS = {
  'lawin-search': ['Lawin: how a search works', searchDiagram()],
  'uwak-flank-watch': ['Uwak: two people, three angles', flankDiagram()],
  'keris-intercept': ['Keris: how an intercept works', interceptDiagram()],
  'corridor-sweep': ['Lawin: a corridor sweep', corridorDiagram()],
  'onboard-ai': ['SIAS: AI on board', onboardDiagram()],
  'software-matrix': ['Which module runs on which drone', stackMatrix(PLATFORMS.map((x) => x.name), SOFTWARE.map((s) => s.name), uses)],
};

const resolve = (svg, theme) =>
  svg.replaceAll('rgb(var(--fg))', theme.fg).replaceAll('var(--bg)', theme.bg).replaceAll('var(--accent)', theme.accent).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' width="100%"', '');

export async function buildGraphics(ctx) {
  const iconDir = join(ASSETS, 'icons');
  const icons = new Manifest(iconDir, 'Icons', 'Thirty line icons for the website, decks and the operator interface. They are drawn from the mark’s ring nodes and 45-degree corners.');
  for (const [name, inner] of Object.entries(ICONS)) writeOut(join(iconDir, 'svg', `ixean-icon-${name}.svg`), svgIcon(inner, 'currentColor'));
  writeOut(join(iconDir, 'ixean-icons-sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(ICONS).map(([n, i]) => `<symbol id="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${i}</symbol>`).join('')}</svg>\n`);
  const grid = (theme) =>
    sheet(theme, 1200, 1080, 2, `<div style="padding:56px">${eyebrow('Icon set')}<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:1px;margin-top:32px">${Object.entries(ICONS).map(([n, i]) => `<div style="height:180px;border:1px solid rgba(var(--fg),0.1);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px">${svgIcon(i, 'currentColor').replace('width="24" height="24"', 'width="60" height="60"')}${T('t-mono mut', n.replaceAll('-', ' '))}</div>`).join('')}</div></div>`);
  const iconSheet = await publish(ctx, { dir: iconDir, name: 'ixean-icon-sheet', title: 'IXEAN icons', pages: [grid('dark'), grid('light')], w: 1200, h: 1080, mm: 297, css: A4_CSS, scale: 1 });
  icons.add('Icon set', 'Each icon is a separate SVG that takes the text color. The sprite holds all thirty.', 'ready', { ...iconSheet, files: [join(iconDir, 'ixean-icons-sprite.svg'), ...iconSheet.files] });

  const dir = join(ASSETS, 'diagrams');
  const diagrams = new Manifest(dir, 'Diagrams', 'One consistent drawing style for how the systems work. The first four are drawn from the descriptions on the website, so an engineer should check them.');
  for (const [name, [title, svg]] of Object.entries(DIAGRAMS)) {
    const files = [];
    const previews = [];
    for (const theme of ['dark', 'light']) {
      const art = resolve(svg, THEMES[theme]);
      files.push(writeOut(join(dir, 'svg', `ixean-diagram-${name}-on-${theme}.svg`), art));
      const [, , vw, vh] = /viewBox="([^"]+)"/.exec(svg)[1].split(' ').map(Number);
      const height = Math.round((vh / vw) * 1200) + 120;
      const html = doc(`<body style="background:${THEMES[theme].bg}"><div style="width:1200px;margin:60px;font-family:${FONTS.mono}">${art.replace('<svg ', '<svg width="1200" ')}</div></body>`);
      previews.push(writeOut(join(dir, 'png', `ixean-diagram-${name}-on-${theme}.png`), await ctx.renderer.png(html, 1320, height)));
    }
    diagrams.add(title, '', 'ready', { files, previews });
    diagrams.data.items.at(-1).files.forEach((file, i) => (file.label = ['SVG dark', 'SVG light'][i]));
  }
  return icons.write() + diagrams.write() + Object.keys(ICONS).length;
}
