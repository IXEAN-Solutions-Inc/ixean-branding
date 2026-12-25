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
