// Merchandise concepts, hardware labels, and packaging. Garments are flat drawings that show placement only.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, COMPANY, logoTag, writeOut } from '../lib/brand.mjs';
import { A4_CSS, T, at, mark } from '../lib/a4.mjs';
import { fieldSvg } from '../lib/circuit.mjs';
import { CONTACT, PLATFORMS } from '../lib/content.mjs';
import { eyebrow, ph, phBox, rows } from '../lib/kit.mjs';
import { ICONS } from './graphics.mjs';
import { Manifest, publish, sheet } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'merchandise');
const HW = join(ASSETS, 'hardware');
const OB = '#121212';
const WH = '#F4F6F8';
const lockup = (id, theme, height) => readFileSync(join(ASSETS, 'products', 'svg', `ixean-${id}-on-${theme}.svg`), 'utf8').replace('<svg ', `<svg height="${height}" `);
const markOnly = (theme, height) => logoTag(`mark-on-${theme}`, { height });

const outline = (theme) => `fill="${theme === 'dark' ? OB : WH}" stroke="rgb(var(--fg))" stroke-opacity="0.45" stroke-width="2" stroke-linejoin="round"`;
const garment = (theme, art, caption, prints) =>
  `<div style="position:relative;width:560px;height:620px"><svg width="560" height="560" viewBox="0 0 560 560" style="position:absolute;inset:0">${art(theme)}</svg>${prints}<div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', caption)}</div></div>`;
const tee = (back) => (theme) =>
  `<path d="M190 60L80 110L20 230L105 270L130 225V510H430V225L455 270L540 230L480 110L370 60C350 ${back ? 80 : 118} 210 ${back ? 80 : 118} 190 60Z" ${outline(theme)}/>` + (back ? '' : `<path d="M176 66C205 134 355 134 384 66" fill="none" stroke="rgb(var(--fg))" stroke-opacity="0.3" stroke-width="2"/>`);
const cap = (theme) =>
  `<path d="M130 330C130 200 200 140 280 140S430 200 430 330C380 306 180 306 130 330Z" ${outline(theme)}/><path d="M130 330C180 306 380 306 430 330C470 372 440 392 280 392S90 372 130 330Z" ${outline(theme)}/><path d="M280 140V310M200 166C180 220 176 270 178 314M360 166C380 220 384 270 382 314" fill="none" stroke="rgb(var(--fg))" stroke-opacity="0.2" stroke-width="2"/>`;
const placed = (x, y, html) => `<div class="abs" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%)">${html}</div>`;

const board = (title, items) => sheet('light', 1920, 1080, 2.6, at('left:80px;top:64px', eyebrow(title)) + `<div class="abs" style="left:80px;right:80px;top:200px;display:flex;justify-content:space-between">${items.join('')}</div>` + at('left:80px;bottom:56px', T('t-mono mut', 'Concept. Shows placement and size, not a photograph of a product.')));

const shirts = () =>
  board('Shirts', [
    garment('dark', tee(false), 'Front: mark, 60 mm high, left chest', `<div class="dark">${placed(345, 200, markOnly('dark', 62))}</div>`),
    garment('dark', tee(true), 'Back: logo, 250 mm wide', `<div class="dark">${placed(280, 200, mark('dark', 210))}</div>`),
    garment('light', tee(false), 'Light shirt: mark in obsidian and deep cyan', placed(345, 200, markOnly('light', 62))),
  ]);
const lanyard = () =>
  `<div style="position:relative;width:560px;height:620px">${[0, 1, 2].map((i) => `<div class="abs dark" style="left:0;top:${110 + i * 130}px;width:560px;height:74px;display:flex;align-items:center;justify-content:space-around">${i === 1 ? T('t-mono', CONTACT.web) + markOnly('dark', 44) + T('t-mono', CONTACT.web) : mark('dark', 150) + mark('dark', 150)}</div>`).join('')}<div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', 'Lanyard: 20 mm strap')}</div></div>`;
const patch = () =>
  `<div style="position:relative;width:560px;height:620px">` +
  `<div class="abs dark" style="left:130px;top:70px;width:300px;height:300px;border:5px solid rgb(244,246,248);outline:2px solid ${OB};display:flex;align-items:center;justify-content:center">${markOnly('dark', 200)}</div>` +
  `<div class="abs dark" style="left:80px;top:410px;width:400px;height:130px;border:5px solid rgb(244,246,248);outline:2px solid ${OB};display:flex;align-items:center;justify-content:center">${mark('dark', 280)}</div>` +
  `<div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', 'Patches: 80 × 80 and 100 × 33 mm')}</div></div>`;
const wearables = () => board('Cap, lanyard and patches', [garment('dark', cap, 'Cap: mark, 45 mm high, embroidered', `<div class="dark">${placed(280, 240, markOnly('dark', 96))}</div>`), lanyard(), patch()]);
const deskItems = () => {
  const mug = `<div style="position:relative;width:560px;height:620px"><svg width="560" height="560" viewBox="0 0 560 560" class="abs" style="position:absolute;inset:0"><path d="M130 130H390V450H130Z" ${outline('dark')}/><path d="M390 190H450C480 190 480 370 450 370H390" fill="none" stroke="${OB}" stroke-width="26"/></svg>${placed(260, 290, mark('dark', 180))}<div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', 'Mug: logo on both sides')}</div></div>`;
  const book = `<div style="position:relative;width:560px;height:620px"><div class="abs dark" style="left:110px;top:40px;width:340px;height:490px;overflow:hidden"><div style="position:absolute;left:0;bottom:0">${fieldSvg('dark', 340, 220, { scale: 1 })}</div>${placed(170, 150, markOnly('dark', 130))}</div><div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', 'Notebook: A5')}</div></div>`;
  const tote = `<div style="position:relative;width:560px;height:620px"><svg width="560" height="560" viewBox="0 0 560 560" style="position:absolute;inset:0"><path d="M200 180V90C200 40 360 40 360 90V180" fill="none" stroke="${OB}" stroke-opacity="0.6" stroke-width="12"/><path d="M110 170H450V530H110Z" ${outline('light')}/></svg>${placed(280, 350, mark('light', 220))}<div class="abs" style="left:0;right:0;bottom:0;text-align:center">${T('t-mono mut', 'Tote bag')}</div></div>`;
  return board('Mug, notebook and bag', [mug, book, tote]);
};

const cut = (w, h, theme, html) => `<div class="${theme}" style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;outline:1px dashed rgba(128,128,128,0);position:relative">${html}</div>`;
const stickers = () =>
  sheet(
    'light', 840, 1188, 2,
    at('left:40px;top:36px', eyebrow('Sticker sheet')) +
      `<div class="abs" style="left:40px;top:96px;width:760px;display:flex;flex-wrap:wrap;gap:24px">` +
      cut(368, 200, 'dark', mark('dark', 270)) + cut(368, 200, 'light', `<div style="position:absolute;inset:0;border:1.5px solid ${OB}"></div>` + mark('light', 270)) +
      cut(172, 232, 'dark', markOnly('dark', 160)) + cut(172, 232, 'light', `<div style="position:absolute;inset:0;border:1.5px solid ${OB}"></div>` + markOnly('light', 160)) +
      cut(368, 232, 'dark', T('t-display', 'Drone swarms that keep flying when the signal is jammed.', 'font-size:41px;padding:24px')) +
      PLATFORMS.map((p) => cut(237, 116, 'dark', lockup(p.id, 'dark', 56))).join('') +
      Object.entries(ICONS).filter(([n]) => ['drone', 'swarm', 'no-signal', 'no-gps', 'no-cloud', 'night-vision'].includes(n)).map(([, i]) => cut(106, 106, 'dark', `<svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${i}</svg>`)).join('') +
      cut(760, 190, 'dark', `<div style="position:absolute;inset:0">${fieldSvg('dark', 760, 190, { scale: 1.2 })}</div>`) +
      `</div>` + at('left:40px;bottom:30px', T('t-mono mut', 'Cut on the edge of each shape')),
  );

// ---------- Hardware ----------
const plate = (p) =>
  sheet('dark', 840, 480, 2.4, at('left:40px;top:38px', lockup(p.id, 'dark', 76)) + phBox('QR code', 'Manual or service page', 'position:absolute;right:40px;top:38px;width:150px;height:150px') + at('left:40px;right:40px;bottom:32px;--lw:200px;font-size:19px;--u:2px', rows([['Model', ph('Model no.')], ['Serial', ph('Serial no.')], ['Take-off mass', ph('kg')], ['Battery', ph('V, mAh')]], { end: true })));
const decals = () =>
  sheet(
    'light', 1188, 840, 2,
    at('left:44px;top:38px', eyebrow('Airframe decals')) +
      `<div class="abs" style="left:44px;right:44px;top:100px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">` +
      PLATFORMS.map((p) => cut(353, 130, 'dark', lockup(p.id, 'dark', 70))).join('') + PLATFORMS.map((p) => cut(353, 130, 'light', `<div style="position:absolute;inset:0;border:1.5px solid ${OB}"></div>` + lockup(p.id, 'light', 70))).join('') +
      ['Drone 01', 'Drone 02', 'Drone 03'].map((t) => cut(353, 90, 'dark', T('t-mono', t, 'font-size:34px'))).join('') +
      [['alert', 'Keep clear of propellers'], ['battery', 'Remove battery before service'], ['camera', 'Do not touch lens']].map(([i, t]) => cut(353, 110, 'dark', `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-right:18px">${ICONS[i]}</svg>${T('t-mono', t, 'width:210px')}`)).join('') +
      `</div>` + at('left:44px;bottom:34px', T('t-mono acc', ph('Sizes to be set from the airframe drawings. Safety wording to be approved by engineering.'))),
  );
const boxPanel = (p) =>
  sheet('dark', 1000, 700, 2.6, `<div class="abs" style="left:0;right:0;bottom:0;height:210px;overflow:hidden">${fieldSvg('dark', 1000, 210, { scale: 1.6 })}</div><div class="abs" style="left:0;right:0;bottom:210px;height:1px;background:rgba(var(--fg),0.22)"></div>` + at('left:56px;top:56px', lockup(p.id, 'dark', 150)) + at('left:56px;top:290px', T('t-mono mut', p.kind)) + at('right:56px;top:66px;text-align:right', T('t-mono', ph('Contents and quantity')) + T('t-mono', ph('Gross mass'), 'margin-top:14px')) + at('left:56px;top:380px', T('t-mono', `Built in the Philippines · ${CONTACT.web}`)));
const shipping = () =>
  sheet('light', 800, 1200, 3, at('left:44px;top:44px', mark('light', 230)) + `<div class="abs" style="left:44px;right:44px;top:170px;font-size:25px;--lw:170px">${rows([['From', `${COMPANY.legalName}<br>${ph('Street address')}<br>${CONTACT.place}`], ['To', ph('Name, address, phone')], ['Contents', ph('Product, serial numbers')], ['Mass', ph('kg')], ['Box', ph('1 of 1')]], { end: true })}</div>` + phBox('Lithium battery mark', 'Add the mark and UN number the carrier requires', 'position:absolute;left:44px;width:344px;bottom:230px;height:230px') + phBox('Courier barcode', '', 'position:absolute;right:44px;width:344px;bottom:230px;height:230px') + at('left:44px;right:44px;bottom:60px;display:flex;gap:60px;align-items:center', ['alert', 'document'].map((i) => `<svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${ICONS[i]}</svg>`).join('') + T('t-sub', 'Handle with care. Manual inside.')));

export async function buildObjects(ctx) {
  const m = new Manifest(DIR, 'Merchandise', 'Placement concepts for clothing and desk items, and a print-ready sticker sheet.');
  const make = (dir, name, pages, w, h, mm, extra = {}) => publish(ctx, { dir, name: `ixean-${name}`, title: `IXEAN ${name}`, pages, w, h, mm, css: A4_CSS, scale: 1, ...extra });
  m.add('Clothing', 'Send the logo files, not this drawing, to the supplier. Pantone matches are still to be chosen.', 'concept', await make(DIR, 'merch-clothing', [shirts(), wearables()], 1920, 1080, 420));
  m.add('Desk items', 'Mug, notebook and bag.', 'concept', await make(DIR, 'merch-desk', [deskItems()], 1920, 1080, 420));
  m.add('Sticker sheet', 'A5. The product stickers use the proposed lockups.', 'proposed', await make(DIR, 'sticker-sheet-a5', [stickers()], 840, 1188, 148));
  const k = new Manifest(HW, 'Hardware and packaging', 'Labels for the drones and their boxes. These use the proposed product lockups, and engineering must supply the ratings and safety wording.');
  k.add('Rating plates', '105 × 60 mm, one for each drone.', 'proposed', await make(HW, 'rating-plates-105x60mm', PLATFORMS.map(plate), 840, 480, 105, { bleed: 2, pptx: true }));
  k.add('Airframe decals', 'Names, drone numbers and warnings.', 'proposed', await make(HW, 'airframe-decals-a4', [decals()], 1188, 840, 297));
  k.add('Box panels', 'Front panel for each drone. Resize to the real box.', 'proposed', await make(HW, 'box-panels', PLATFORMS.map(boxPanel), 1000, 700, 400, { bleed: 3 }));
  k.add('Shipping label', '100 × 150 mm.', 'template', await make(HW, 'shipping-label-100x150mm', [shipping()], 800, 1200, 100, { pptx: true }));
  return m.write() + k.write();
}
