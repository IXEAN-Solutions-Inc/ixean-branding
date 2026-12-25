// The circuit motif: hairline traces with 45-degree bends that end in ring nodes.
// It borrows the logic of the mark (nodes, traces, a bus) without copying the mark's artwork.
import { THEMES } from './brand.mjs';

const CELL = 40;
export const TILE = 12 * CELL;
const NODE_R = 7;
const STROKE = 1.5;
export const LINE_OPACITY = 0.16;
export const ACCENT_OPACITY = 0.9;

// Routes in grid cells. A route that leaves one edge re-enters at the opposite edge, so the tile repeats seamlessly.
const ROUTES = [
  [[3, 1], [3, 4], [5, 6], [8, 6], [10, 8], [10, 11]],
  [[7, 2], [7, 3], [8, 4], [12, 4]],
  [[0, 4], [1, 4]],
  [[1, 8], [1, 9], [3, 11], [3, 12]],
  [[3, 0], [3, 1]],
  [[6, 9], [6, 10], [7, 11], [7, 12]],
  [[7, 0], [7, 2]],
];
const NODES = [[3, 1], [10, 11], [7, 2], [1, 8], [6, 9]];
const ACCENT_NODE = [1, 4];

const px = (cell) => cell * CELL;

// Shorten a segment end by the node radius so the trace stops at the ring edge.
function trimmed(route) {
  const isNode = ([x, y]) => [...NODES, ACCENT_NODE].some(([nx, ny]) => nx === x && ny === y);
  const points = route.map(([x, y]) => [px(x), px(y)]);
  const pull = (from, toward) => {
    const length = Math.hypot(toward[0] - from[0], toward[1] - from[1]);
    return [from[0] + ((toward[0] - from[0]) * NODE_R) / length, from[1] + ((toward[1] - from[1]) * NODE_R) / length];
  };
  if (isNode(route[0])) points[0] = pull(points[0], points[1]);
  if (isNode(route.at(-1))) points[points.length - 1] = pull(points.at(-1), points.at(-2));
  return points.map(([x, y]) => `${Number(x.toFixed(2))},${Number(y.toFixed(2))}`).join(' ');
}

// Tile artwork as bare SVG elements, drawn in the theme's foreground and accent colours.
export function tileArt(themeId) {
  const { fg, accent } = THEMES[themeId];
  const lines = ROUTES.map((route) => `<polyline points="${trimmed(route)}"/>`).join('');
  const nodes = NODES.map(([x, y]) => `<circle cx="${px(x)}" cy="${px(y)}" r="${NODE_R}"/>`).join('');
  const [ax, ay] = ACCENT_NODE;
  return (
    `<g fill="none" stroke="${fg}" stroke-width="${STROKE}" stroke-opacity="${LINE_OPACITY}" stroke-linecap="butt" stroke-linejoin="miter">${lines}${nodes}</g>` +
    `<circle cx="${px(ax)}" cy="${px(ay)}" r="${NODE_R}" fill="none" stroke="${accent}" stroke-width="${STROKE}" stroke-opacity="${ACCENT_OPACITY}"/>`
  );
}

export const tileSvg = (themeId) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TILE} ${TILE}" width="${TILE}" height="${TILE}">${tileArt(themeId)}</svg>`;

// <pattern> definition for filling any shape with the tile at `scale`.
export const patternDef = (themeId, id, scale = 1) =>
  `<pattern id="${id}" width="${TILE}" height="${TILE}" patternUnits="userSpaceOnUse" patternTransform="scale(${scale})">${tileArt(themeId)}</pattern>`;

// Full-bleed SVG: solid theme background (optional) with the pattern on top.
export function fieldSvg(themeId, width, height, { scale = 1, solid = true, extra = '' } = {}) {
  const id = `ixean-circuit-${themeId}`;
  const background = solid ? `<rect width="${width}" height="${height}" fill="${THEMES[themeId].bg}"/>` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">` +
    `<defs>${patternDef(themeId, id, scale)}</defs>${background}<rect width="${width}" height="${height}" fill="url(#${id})"/>${extra}</svg>`
  );
}

// Trace rule: a divider that starts at a node, runs flat, steps down 45 degrees, and runs on.
export function traceRuleSvg(themeId, width = 480) {
  const { fg, accent } = THEMES[themeId];
  const step = 12;
  const jog = Math.round(width * 0.3);
  const points = `${NODE_R * 2 + 1},${NODE_R + 1} ${jog},${NODE_R + 1} ${jog + step},${NODE_R + 1 + step} ${width},${NODE_R + 1 + step}`;
  const height = NODE_R * 2 + 2 + step;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">` +
    `<circle cx="${NODE_R + 1}" cy="${NODE_R + 1}" r="${NODE_R}" fill="none" stroke="${accent}" stroke-width="${STROKE}"/>` +
    `<polyline points="${points}" fill="none" stroke="${fg}" stroke-width="${STROKE}" stroke-opacity="0.3"/></svg>`
  );
}
