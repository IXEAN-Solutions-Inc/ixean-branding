// Explanatory diagrams drawn with the brand's own parts: hairline traces, ring nodes, one accent.
// Inline SVG that takes its colours from the kit's --fg and --accent, so it follows the theme it sits in.
import { FONTS } from './brand.mjs';

const FG = (opacity) => `stroke="rgb(var(--fg))" stroke-opacity="${opacity}"`;
const label = (x, y, text, anchor = 'start', opacity = 0.74) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${FONTS.mono}" font-weight="500" font-size="14" letter-spacing="0.9" fill="rgb(var(--fg))" fill-opacity="${opacity}">${text.toUpperCase()}</text>`;

// Lawin search: the area is split into one rectangle per drone; each drone flies a zigzag from the nearest
// corner; a drone with a detection calls the nearest drone that has found nothing.
export function searchDiagram() {
  const [x0, y0, w, h] = [20, 34, 600, 300];
  const sectors = 3;
  const sw = w / sectors;
  let art = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" ${FG(0.45)} stroke-width="1.5"/>`;
  for (let i = 1; i < sectors; i += 1) art += `<path d="M${x0 + sw * i} ${y0}V${y0 + h}" ${FG(0.3)} stroke-width="1.5" stroke-dasharray="5 6"/>`;
  const zig = (index, legs) => {
    const left = x0 + sw * index + 26;
    const right = x0 + sw * (index + 1) - 26;
    const points = [];
    for (let leg = 0; leg <= legs; leg += 1) points.push([leg % 2 === 0 ? left : right, y0 + h - 24 - leg * 44]);
    return points;
  };
  const line = (points, attrs) => `<polyline points="${points.map((p) => p.join(',')).join(' ')}" fill="none" ${attrs}/>`;
  const drone = (x, y, accent = false) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="var(--bg)" ${accent ? 'stroke="var(--accent)"' : FG(1)} stroke-width="2"/>`;
  const a = zig(0, 4);
  const b = zig(1, 3);
  const c = zig(2, 2);
  const target = [b.at(-1)[0] - 58, b.at(-1)[1] - 34];
  art += line(a, `${FG(0.6)} stroke-width="1.5"`) + line(b, `${FG(0.6)} stroke-width="1.5"`) + line(c, `${FG(0.6)} stroke-width="1.5"`);
  // Detection: target box, and the drone bending its path to keep it in view.
  art += `<path d="M${b.at(-1)[0]} ${b.at(-1)[1]}L${target[0] + 16} ${target[1] + 12}" stroke="var(--accent)" stroke-width="1.5"/>`;
  art += `<rect x="${target[0] - 12}" y="${target[1] - 12}" width="24" height="24" fill="none" stroke="var(--accent)" stroke-width="2"/>`;
  // The nearest drone with nothing found is called over.
  art += `<path d="M${c.at(-1)[0]} ${c.at(-1)[1]}L${target[0] + 30} ${target[1] - 2}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 5"/>`;
  art += drone(...a.at(-1)) + drone(...b.at(-1), true) + drone(...c.at(-1));
  for (let i = 0; i < sectors; i += 1) art += label(x0 + sw * i + 12, y0 + 22, `Drone 0${i + 1}`, 'start', 0.62);
  art += label(target[0] - 16, target[1] - 22, 'Detection', 'start', 1).replace('fill="rgb(var(--fg))" fill-opacity="1"', 'fill="var(--accent)"');
  art += label(x0, y0 - 12, 'Search area, set by GPS coordinates') + label(x0 + w, y0 + h + 22, 'Call for help', 'end');
  art += `<path d="M${x0 + w - 150} ${y0 + h + 18}h-34" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 5"/>`;
  return `<svg viewBox="0 0 640 370" width="100%">${art}</svg>`;
}

// Which software runs on which drone. `uses[row][column]` is true where the drone carries that module.
export function stackMatrix(columns, rowNames, uses) {
  const [cw, rh, left, top] = [150, 92, 150, 44];
  const width = left + cw * columns.length;
  const height = top + rh * rowNames.length + 6;
  let art = '';
  columns.forEach((name, c) => {
    const x = left + cw * c + cw / 2;
    art += label(x, 16, name, 'middle', 1);
    art += `<path d="M${x} ${top - 8}V${top + rh * (rowNames.length - 1) + rh / 2}" ${FG(0.22)} stroke-width="1.5"/>`;
  });
  rowNames.forEach((name, r) => {
    const y = top + rh * r + rh / 2;
    art += label(0, y + 4, name, 'start', 1);
    art += `<path d="M${left - 30} ${y}H${width - cw / 2}" ${FG(0.22)} stroke-width="1.5"/>`;
    columns.forEach((_, c) => {
      const x = left + cw * c + cw / 2;
      art += uses[r][c]
        ? `<circle cx="${x}" cy="${y}" r="9" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="var(--accent)"/>`
        : `<circle cx="${x}" cy="${y}" r="9" fill="var(--bg)" ${FG(0.3)} stroke-width="1.5"/>`;
    });
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%">${art}</svg>`;
}

const accentLabel = (x, y, text, anchor = 'start') => label(x, y, text, anchor, 1).replace('fill="rgb(var(--fg))" fill-opacity="1"', 'fill="var(--accent)"');
const ring = (x, y, accent = false, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--bg)" ${accent ? 'stroke="var(--accent)"' : FG(1)} stroke-width="2"/>`;
const trace = (d, { accent = false, dash = false, o = 0.6, sw = 1.5 } = {}) => `<path d="${d}" fill="none" ${accent ? 'stroke="var(--accent)"' : FG(o)} stroke-width="${sw}"${dash ? ' stroke-dasharray="5 6"' : ''}/>`;
const svg = (w, h, art) => `<svg viewBox="0 0 ${w} ${h}" width="100%">${art}</svg>`;

// Uwak flank watch: one drone watches the side room, one the hallway; two people cover the staircase and the last angle.
export function flankDiagram() {
  const wall = (d) => trace(d, { o: 0.9, sw: 3 });
  let art = wall('M20 40H620V340H20V40') + wall('M240 40V130M240 190V340') + wall('M240 230H400M460 230H620');
  // Fields of view.
  const view = (d) => `<path d="${d}" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-width="1.5"/>`;
  art += view('M212 160L44 64V256Z') + view('M270 206L596 64V206Z');
  art += ring(212, 160, true) + ring(270, 206, true);
  art += accentLabel(44, 288, 'Uwak 1, perched') + label(44, 308, 'Watches side room') + accentLabel(292, 66, 'Uwak 2') + label(292, 86, 'Watches hallway');
  const person = (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="rgb(var(--fg))"/>`;
  art += person(300, 290) + person(520, 290);
  for (let i = 0; i < 5; i += 1) art += trace(`M${560 + i * 12} 246V324`, { o: 0.5 });
  art += trace('M530 290H552', {}) + trace('M307 290H400L430 232', {});
  art += label(300, 322, 'Operator', 'middle') + label(536, 322, 'Squad member', 'end');
  art += label(20, 366, 'Schematic, not to scale', 'start', 0.62);
  return svg(640, 376, art);
}

// Keris intercept: launch from the dock, lock on, intercept, return.
export function interceptDiagram() {
  let art = trace('M20 300H620', { o: 0.45 });
  art += trace('M60 300V284H120V300', { o: 0.9, sw: 2 });
  art += trace('M90 280V200L250 90H452', { accent: true });
  art += trace('M476 108V190L396 250H150L122 278', { dash: true });
  art += trace('M620 60L486 88', { o: 0.6 });
  art += `<rect x="456" y="74" width="34" height="34" fill="none" stroke="var(--accent)" stroke-width="2"/>` + trace('M463 81L483 101M483 81L463 101', { o: 1, sw: 2 });
  art += ring(90, 240) + ring(250, 90, true) + ring(396, 250);
  art += label(110, 236, '01 Launch') + accentLabel(250, 66, '02 Lock on', 'middle') + accentLabel(500, 128, '03 Intercept') + label(396, 278, '04 Return', 'middle');
  art += label(620, 44, 'Hostile drone', 'end') + label(90, 324, 'Charging dock', 'middle');
  return svg(640, 340, art);
}

// Corridor sweep: one section of the route per drone.
export function corridorDiagram() {
  let art = '';
  const edges = ['M20 230L200 230L330 100H620', 'M20 300H230L360 170H620'];
  edges.forEach((d) => (art += trace(d, { o: 0.9, sw: 2 })));
  art += trace('M200 230L230 300M330 100L360 170', { dash: true, o: 0.4 });
  art += trace('M36 288L66 242L96 288L126 242L156 288L186 242', {}) + trace('M232 270L236 214L276 230L280 170L320 186L322 126', { accent: true }) + trace('M376 158L406 112L436 158L466 112L496 158L526 112', {});
  art += ring(186, 242) + ring(322, 126, true) + ring(526, 112);
  art += `<rect x="342" y="196" width="22" height="22" fill="none" stroke="var(--accent)" stroke-width="2"/>` + trace('M326 134L346 194', { accent: true, dash: true });
  art += accentLabel(374, 213, 'Detection');
  art += label(36, 214, 'Section 01') + label(130, 150, 'Section 02') + label(600, 84, 'Section 03', 'end');
  return svg(640, 320, art);
}

// SIAS: sensing, deciding, and flying happen on the drone; drones share a mesh; there is no cloud link.
export function onboardDiagram() {
  let art = `<path d="M20 50H440L460 70V290H20Z" fill="none" ${FG(0.6)} stroke-width="1.5"/>`;
  art += label(36, 78, 'On the drone', 'start', 1);
  const box = (x, y, title, sub) => `<rect x="${x}" y="${y}" width="118" height="70" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.5"/>` + label(x + 59, y + 32, title, 'middle', 1) + label(x + 59, y + 52, sub, 'middle', 0.74).replace('font-size="14"', 'font-size="11"');
  art += box(36, 110, 'Mata', 'Detects') + box(36, 200, 'Landas', 'Navigates') + box(236, 155, 'Diwa', 'Coordinates');
  art += trace('M154 145H190L215 180H236', {}) + trace('M154 235H190L215 200H236', {});
  art += trace('M354 190H530', { accent: true }) + trace('M354 172H440L500 112H530', { accent: true }) + trace('M354 208H440L500 268H530', { accent: true });
  [112, 190, 268].forEach((y) => (art += ring(538, y)));
  art += label(560, 116, 'Drone 02') + label(560, 194, 'Drone 03') + label(560, 272, 'Drone 04') + accentLabel(538, 310, 'Mesh between drones', 'middle');
  art += label(20, 326, 'No cloud connection');
  return svg(640, 340, art);
}
