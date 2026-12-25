// Operator interface concept: a console screen and a component sheet, using only the four brand colours.
// Status is carried by shape and word. The palette has no warning colours, so those stay placeholders.
import { join } from 'node:path';
import { ASSETS } from '../lib/brand.mjs';
import { A4_CSS, T, at, mark } from '../lib/a4.mjs';
import { eyebrow, ph, phBox, photo, rows, tag } from '../lib/kit.mjs';
import { ICONS } from './graphics.mjs';
import { Manifest, publish, sheet } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'interface');
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="flex:none">${ICONS[name]}</svg>`;

const CSS = `${A4_CSS}
.panel{border:1px solid rgba(var(--fg),0.22);background:var(--bg)}
.btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border:1px solid rgba(var(--fg),0.22);font:500 12px/1 'IBM Plex Mono',monospace;letter-spacing:.0625em;text-transform:uppercase}
.btn.on{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.st{display:inline-flex;align-items:center;gap:8px}
.st svg{width:14px;height:14px}
`;
const STATUS = {
  Searching: '<circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  Detection: '<rect x="1.5" y="1.5" width="11" height="11" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.6"/>',
  Assisting: '<circle cx="7" cy="7" r="5" fill="none" stroke="var(--accent)" stroke-width="1.6"/><circle cx="7" cy="7" r="2" fill="var(--accent)"/>',
  Returning: '<path d="M12 2L3 7L12 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  Warning: '<path d="M7 1.5L13 12.5H1Z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  Offline: '<path d="M2 2L12 12M12 2L2 12" stroke="currentColor" stroke-width="1.6"/>',
};
const status = (name) => `<span class="st t-mono"><svg viewBox="0 0 14 14">${STATUS[name]}</svg><span data-t>${name}</span></span>`;
const DRONES = [['Lawin 01', 'Searching', 'Sector A'], ['Lawin 02', 'Detection', 'Sector B'], ['Lawin 03', 'Assisting', 'Sector B'], ['Lawin 04', 'Returning', 'Sector D']];

function map(w, h) {
  const sector = w / 4;
  let art = '';
  for (let x = 0; x <= w; x += 40) art += `<path d="M${x} 0V${h}" stroke="rgb(var(--fg))" stroke-opacity="0.05"/>`;
  for (let y = 0; y <= h; y += 40) art += `<path d="M0 ${y}H${w}" stroke="rgb(var(--fg))" stroke-opacity="0.05"/>`;
  const zig = (i, legs) => Array.from({ length: legs }, (_, k) => [sector * i + (k % 2 ? sector - 50 : 50), h - 80 - k * 104]);
  const paths = [zig(0, 6), zig(1, 5), zig(2, 4), zig(3, 7)];
  paths.forEach((pts, i) => {
    art += i ? `<path d="M${sector * i} 0V${h}" stroke="rgb(var(--fg))" stroke-opacity="0.3" stroke-dasharray="5 6"/>` : '';
    art += `<polyline points="${pts.map((x) => x.join(',')).join(' ')}" fill="none" stroke="rgb(var(--fg))" stroke-opacity="0.5" stroke-width="1.5"/>`;
  });
  const [a, b, c, d] = paths.map((pts) => pts.at(-1));
  const target = [b[0] + 90, b[1] - 60];
  art += `<path d="M${b[0]} ${b[1]}L${target[0]} ${target[1]}" stroke="var(--accent)" stroke-width="1.5"/><path d="M${c[0]} ${c[1]}L${target[0]} ${target[1]}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 6"/>`;
  art += `<rect x="${target[0] - 14}" y="${target[1] - 14}" width="28" height="28" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>`;
  [a, b, c, d].forEach(([x, y], i) => (art += `<circle cx="${x}" cy="${y}" r="9" fill="var(--bg)" stroke="${i === 1 || i === 2 ? 'var(--accent)' : 'rgb(var(--fg))'}" stroke-width="2"/><text x="${x + 16}" y="${y + 5}" font-family="IBM Plex Mono" font-size="12" font-weight="500" fill="rgb(var(--fg))">0${i + 1}</text>`));
  return `<svg width="${w}" height="${h}" style="position:absolute;inset:0">${art}</svg>`;
}

const consoleScreen = (theme) =>
  sheet(
    theme, 1600, 1000, 2,
    `<div class="abs" style="left:0;right:0;top:0;height:64px;border-bottom:1px solid rgba(var(--fg),0.22);display:flex;align-items:center;justify-content:space-between;padding:0 24px">${mark(theme, 120)}<div style="display:flex;gap:32px;align-items:center">${T('t-mono', ph('Mission name'))}${T('t-mono mut', '4 drones · 1 operator')}<span class="btn">${icon('return', 16)}Return all</span></div></div>` +
      `<div class="abs panel" style="left:24px;top:88px;width:1130px;height:888px;overflow:hidden">${map(1130, 888)}<div class="abs panel" style="left:16px;top:16px;display:flex">${['search', 'waypoint', 'track', 'range'].map((n, i) => `<span class="btn${i === 0 ? ' on' : ''}" style="border-width:0;width:44px;padding:0;justify-content:center">${icon(n)}</span>`).join('')}</div><div class="abs" style="left:16px;bottom:16px;background:var(--bg)">${T('t-mono mut', 'Search area, set by GPS coordinates')}</div></div>` +
      `<div class="abs" style="left:1178px;right:24px;top:88px">` +
      `<div class="panel" style="padding:18px">${eyebrow('Detection · Lawin 02')}<div style="margin-top:14px">${photo('lawin-aerial-detection', { style: 'height:205px', hud: '' })}</div><div style="margin-top:12px;--lw:110px;font-size:13px;--u:1.7px">${rows([['Class', 'Person'], ['Position', ph('Lat, long')], ['Assisting', 'Lawin 03']])}</div><div style="display:flex;gap:10px;margin-top:14px"><span class="btn on">Track</span><span class="btn">Hold</span><span class="btn">Dismiss</span></div></div>` +
      `<div class="panel" style="padding:18px;margin-top:20px">${eyebrow('Swarm')}<div style="margin-top:10px">${DRONES.map(([n, s, a]) => `<div style="display:grid;grid-template-columns:1fr 130px 80px;align-items:center;border-top:1px solid rgba(var(--fg),0.22);height:54px"><span style="font-weight:500;font-size:15px">${n}</span>${status(s)}<span class="t-mono mut" style="text-align:right">${a}</span></div>`).join('')}</div></div></div>` +
      at('right:24px;bottom:24px;width:398px', T('t-mono acc', ph('Concept with sample data. Confirm fields with engineering.'))),
  );

const components = (theme) =>
  sheet(
    theme, 1600, 1000, 2.2,
    at('left:64px;top:56px', eyebrow('Interface components')) +
      `<div class="abs" style="left:64px;right:64px;top:130px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:56px">` +
      `<div>${T('t-sub', 'Buttons')}<div style="display:flex;gap:12px;margin:20px 0 12px"><span class="btn on">Primary</span><span class="btn">Secondary</span></div><div style="display:flex;gap:12px"><span class="btn" style="opacity:.62">Disabled</span><span class="btn" style="outline:2px solid var(--accent);outline-offset:3px">Focused</span></div>${T('b mut', 'One primary button in each panel. Height 40 px, or 56 px for gloves and touch.', 'margin-top:18px')}</div>` +
      `<div>${T('t-sub', 'Status')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:20px 0">${Object.keys(STATUS).map(status).join('')}</div>${T('b mut', 'Each status has its own shape and word, so it reads without color, at night, and by color-blind operators.')}</div>` +
      `<div>${T('t-sub', 'Status colors')}<div style="display:flex;gap:12px;margin:20px 0">${['Warning', 'Alert', 'Success'].map((t) => phBox(t, 'Color to be decided', 'flex:1;height:96px')).join('')}</div>${T('b mut', 'The brand palette has four colors and none of these. Until they are approved, use shape and word.')}</div>` +
      `<div>${T('t-sub', 'Field')}<div class="panel" style="padding:14px 16px;margin:20px 0 10px;font-size:15px">${ph('Search radius, km')}</div>${T('t-mono mut', 'Short-range frame: 2 to 3 km')}</div>` +
      `<div>${T('t-sub', 'Alert')}<div style="border:1px solid var(--accent);padding:16px;margin-top:20px;display:flex;gap:14px">${icon('detect', 28)}<div>${T('', 'Uwak 2 detected a target', 'font-weight:500;font-size:15px')}${T('b mut', 'Switch to its feed to confirm.', 'margin-top:4px')}</div></div></div>` +
      `<div>${T('t-sub', 'Data rows')}<div style="margin-top:12px;font-size:14px;--lw:120px;--u:1.8px">${rows([['Mode', 'Fully autonomous'], ['Camera', 'Thermal'], ['Battery', ph('%')]], { end: true })}</div></div>` +
      `</div>` +
      `<div class="abs" style="left:64px;right:64px;bottom:64px;display:grid;grid-template-columns:repeat(12,1fr);gap:1px">${Object.keys(ICONS).slice(0, 24).map((n) => `<div style="height:84px;border:1px solid rgba(var(--fg),0.1);display:flex;align-items:center;justify-content:center">${icon(n, 32)}</div>`).join('')}</div>`,
  );

export async function buildInterface(ctx) {
  const out = new Manifest(DIR, 'Operator interface', 'A concept for the console that runs a swarm. It follows the interface described on the website and uses sample data.');
  const make = (name, pages) => publish(ctx, { dir: DIR, name: `ixean-interface-${name}`, title: `IXEAN interface ${name}`, pages, w: 1600, h: 1000, mm: 420, css: CSS, scale: 1.25 });
  out.add('Console screen', 'Map, live detection and swarm list, in dark and light.', 'concept', await make('console', [consoleScreen('dark'), consoleScreen('light')]));
  out.add('Component sheet', 'Buttons, status marks, fields, alerts and icons. Warning, alert and success colors need your decision.', 'concept', await make('components', [components('dark'), components('light')]));
  return out.write();
}
