// Event and workshop materials: roll-up banner, booth backdrop, posters, table sign, badge, and certificates.
// Pages are drawn at 1 px per millimetre (large formats) or per quarter millimetre (small ones) and exported at real size.
import { join } from 'node:path';
import { ASSETS } from '../lib/brand.mjs';
import { A4_CSS, T, at, mark } from '../lib/a4.mjs';
import { fieldSvg } from '../lib/circuit.mjs';
import { CONTACT, HEADLINES, PLATFORMS } from '../lib/content.mjs';
import { eyebrow, ph, phBox, photo, rows, tag } from '../lib/kit.mjs';
import { Manifest, publish, sheet } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'templates', 'events');
const big = (text, size, lh = 0.95) => T('', text, `font:500 ${size}px/${lh} Geist,sans-serif;letter-spacing:-0.05em`);
const display = (text, size) => T('t-display', text, `font-size:${size}px`);
const field = (theme, x, y, w, h, scale) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden">${fieldSvg(theme, w, h, { scale })}</div>`;
const swap = (style) => `<div class="abs" style="${style}">${T('t-mono', ph('Replace with a high-resolution photo before printing'), 'background:rgb(18,18,18);padding:0.8em 1em;color:rgb(0,207,239)')}</div>`;

// 850 x 2000 mm. The bottom 150 mm disappears into the stand on many models, so it holds only background.
const rollup = () =>
  sheet(
    'dark', 850, 2000, 2.7,
    at('left:70px;top:90px', mark('dark', 380)) +
      at('left:70px;right:60px;top:330px', display(HEADLINES.hero, 112)) +
      photo('uwak-studio', { style: 'position:absolute;left:0;top:890px;width:850px;height:560px', hud: 'Uwak', pos: '50% 50%' }) +
      swap('right:24px;top:1396px') +
      at('left:70px;right:70px;top:1500px;font-size:27px;--lw:170px', rows(PLATFORMS.map((p) => [p.name, p.kind]), { end: true })) +
      at('left:70px;right:70px;top:1745px;display:flex;justify-content:space-between;align-items:center', tag(HEADLINES.cta) + T('t-mono', CONTACT.web)),
  );

// 3000 x 2250 mm. Logo and headline sit above 900 mm, clear of the table and people standing in front.
const backdrop = () =>
  sheet(
    'dark', 3000, 2250, 7,
    field('dark', 0, 1500, 3000, 750, 3.2) + `<div class="abs" style="left:0;right:0;top:1500px;height:2px;background:rgba(var(--fg),0.22)"></div>` +
      at('left:200px;top:210px', mark('dark', 980)) +
      at('left:200px;width:2200px;top:760px', display(HEADLINES.hero, 230)) +
      at('right:200px;top:330px', T('t-mono', HEADLINES.locator)),
  );

const poster = (p) =>
  sheet(
    'dark', 1050, 1485, 3.2,
    photo(p.studio, { style: 'position:absolute;left:0;top:0;width:1050px;height:788px', hud: p.kind }) + swap('right:26px;top:728px') +
      at('left:66px;right:66px;top:850px', big(p.name, 250, 0.85) + T('mut', p.short, 'font-size:35px;line-height:1.35;margin-top:44px;max-width:860px')) +
      at('left:66px;right:66px;bottom:66px;display:flex;justify-content:space-between;align-items:flex-end', mark('dark', 230) + T('t-mono', CONTACT.web)),
  );

const eventPoster = () =>
  sheet(
    'light', 1050, 1485, 3.2,
    field('light', 0, 0, 1050, 420, 1.7) + `<div class="abs" style="left:0;right:0;top:420px;height:1px;background:rgba(var(--fg),0.22)"></div>` +
      at('left:66px;right:66px;top:490px', eyebrow(ph('Type of event')) + `<div style="margin-top:36px">${big(ph('Event title on two or three lines'), 128, 1)}</div>`) +
      at('left:66px;right:66px;bottom:210px;font-size:33px;--lw:200px', rows([['Date', ph('Day and time')], ['Venue', ph('Venue, city')], ['Entry', ph('Free, or price and link')]], { end: true })) +
      at('left:66px;right:66px;bottom:66px;display:flex;justify-content:space-between;align-items:flex-end', mark('light', 230) + T('t-mono', CONTACT.web)),
  );

const tableSign = (p) =>
  sheet('light', 840, 594, 2.3, at('left:56px;top:52px;width:330px', eyebrow(p.kind) + `<div style="margin-top:26px">${big(p.name, 118)}</div>` + T('mut', p.short, 'font-size:20px;margin-top:28px')) + photo(p.studio, { style: 'position:absolute;right:0;top:0;width:420px;height:315px', hud: '' }) + at('left:476px;right:56px;top:352px', big(p.stat[0], 62) + T('t-mono mut', p.stat[1], 'margin-top:14px')) + at('left:56px;right:56px;bottom:46px;display:flex;justify-content:space-between;align-items:flex-end', mark('light', 150) + T('t-mono', CONTACT.web)));

const badge = (role, theme) =>
  sheet(
    theme, 360, 520, 1.55,
    `<div class="abs" style="left:150px;top:18px;width:60px;height:12px;border:1px dashed rgba(var(--fg),0.62)"></div>` +
      at('left:32px;top:62px', mark(theme, 130)) +
      at('left:32px;right:32px;top:206px', big(ph('First name'), 50, 1) + T('t-sub', ph('Last name'), 'margin-top:12px') + T('t-mono mut', ph('Organization'), 'margin-top:18px')) +
      at('left:32px;right:32px;bottom:34px;display:flex;justify-content:space-between;align-items:center', tag(role) + T('t-mono mut', ph('Event, year'))),
  );

const certificate = (kind, line) =>
  sheet(
    'light', 1123, 794, 2,
    field('light', 823, 0, 300, 794, 1.4) + `<div class="abs" style="left:823px;top:0;bottom:0;width:1px;background:rgba(var(--fg),0.22)"></div>` +
      at('left:72px;top:64px', mark('light', 190)) +
      at('left:72px;width:690px;top:210px', eyebrow(kind) + `<div style="margin:30px 0 26px">${big(ph('Full name'), 76, 1)}</div>` + T('', line, 'font-size:20px;line-height:1.5')) +
      at('left:72px;width:690px;bottom:66px', `<div class="g2">${['Signatory name, role', 'Signatory name, role'].map((t) => `<div><div style="height:52px"></div><div class="hair"></div>${T('t-mono mut', ph(t), 'margin-top:12px')}</div>`).join('')}</div>`),
  );

export async function buildEvents(ctx) {
  const out = new Manifest(DIR, 'Events and workshops', 'Banners, posters, badges and certificates at real print size with 3 to 5 mm bleed. Colors are RGB, so ask the printer for a proof.');
  const make = (name, pages, w, h, mm, extra = {}) => publish(ctx, { dir: DIR, name: `ixean-${name}`, title: `IXEAN ${name}`, pages, w, h, mm, css: A4_CSS, scale: 1, ...extra });
  out.add('Roll-up banner', '850 × 2000 mm. The bottom 150 mm is plain because many stands hide it. Check the size with your supplier.', 'template', await make('rollup-banner-850x2000mm', [rollup()], 850, 2000, 850, { bleed: 5 }));
  out.add('Booth backdrop', '3000 × 2250 mm, all vector, so it prints sharp. Confirm the size with the organizer.', 'template', await make('booth-backdrop-3000x2250mm', [backdrop()], 3000, 2250, 3000, { bleed: 5, scale: 0.6 }));
  out.add('Product posters', 'A2. Lawin, Uwak and Keris.', 'template', await make('product-posters-a2', PLATFORMS.map(poster), 1050, 1485, 420, { bleed: 3 }));
  out.add('Event poster', 'A2, with editable text.', 'template', await make('event-poster-a2', [eventPoster()], 1050, 1485, 420, { bleed: 3, pptx: true }));
  out.add('Table signs', 'A5 landscape, one for each drone on the table.', 'ready', await make('table-signs-a5', PLATFORMS.map(tableSign), 840, 594, 210, { bleed: 3 }));
  out.add('Badges', '90 × 130 mm: staff, speaker, participant and visitor.', 'template', await make('badges-90x130mm', [badge('Staff', 'dark'), badge('Speaker', 'dark'), badge('Participant', 'light'), badge('Visitor', 'light')], 360, 520, 90, { bleed: 3, pptx: true, scale: 2 }));
  out.add(
    'Certificates', 'A4 landscape: workshop participation and speaker appreciation.', 'template',
    await make('certificates-a4', [
      certificate('Certificate of participation', `took part in the “Build Your Drones” workshop held on ${ph('date')} at ${ph('venue')}, for a total of ${ph('number')} hours.`),
      certificate('Certificate of appreciation', `spoke at ${ph('event name')} on ${ph('date')} at ${ph('venue')}. Topic: ${ph('title of the talk')}.`),
    ], 1123, 794, 297, { bleed: 3, pptx: true }),
  );
  return out.write();
}
