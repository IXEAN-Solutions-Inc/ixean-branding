// Shared A4 portrait page parts for the sales sheets, brochure, and fact sheets.
import { COMPANY, logoTag } from './brand.mjs';
import { CONTACT, HEADLINES } from './content.mjs';
import { tag } from './kit.mjs';
import { sheet } from './publish.mjs';

export const A4 = { w: 794, h: 1123, mm: 210, m: 48 };

export const A4_CSS = `
.abs{position:absolute}
.h1{font:500 50px/0.98 Geist,sans-serif;letter-spacing:-0.045em}
.h2{font:500 26px/1.08 Geist,sans-serif;letter-spacing:-0.03em}
.h3{font:500 15px/1.25 Geist,sans-serif;letter-spacing:-0.015em}
.stat{font:500 50px/0.95 Geist,sans-serif;letter-spacing:-0.05em}
.b{font-size:12px;line-height:1.5}
.s{font-size:10.8px;line-height:1.48}
.roomy .s{font-size:12.2px}
.cell{border-top:1px solid rgba(var(--fg),0.22);padding-top:10px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.foot{position:absolute;left:48px;right:48px;bottom:36px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(var(--fg),0.22);padding-top:18px}
`;

export const T = (cls, text, style = '') => `<p class="${cls}"${style ? ` style="${style}"` : ''} data-t>${text}</p>`;
export const at = (style, body) => `<div class="abs" style="${style}">${body}</div>`;
export const mark = (theme, width) => logoTag(`horizontal-no-tagline-on-${theme}`, { width });

export const cells = (items, cols) =>
  `<div class="g${cols}">${items.map(([title, text], i) => `<div class="cell">${T('t-mono acc', String(i + 1).padStart(2, '0'))}${T('h3', title, 'margin:8px 0 6px')}${T('s mut', text)}</div>`).join('')}</div>`;

export const foot = () =>
  `<div class="foot">${tag(HEADLINES.cta)}<div style="text-align:right">${T('t-mono mut', `${CONTACT.email} · ${CONTACT.web}`)}${T('t-mono mut', `${COMPANY.legalName} · ${CONTACT.place}`, 'margin-top:5px')}</div></div>`;

export const page = (theme, body) => sheet(theme, A4.w, A4.h, 1.5, body);
