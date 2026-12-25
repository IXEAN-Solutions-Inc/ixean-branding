// Editable social post templates for news, events, workshops, and hiring. Sample wording is quoted from ixean.tech.
import { join } from 'node:path';
import { ASSETS } from '../lib/brand.mjs';
import { A4_CSS, T, at, mark } from '../lib/a4.mjs';
import { HEADLINES } from '../lib/content.mjs';
import { eyebrow, ph, phBox, photo, rows, tag } from '../lib/kit.mjs';
import { Manifest, publish, sheet } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'templates', 'campaign');
const [W, H, M] = [1080, 1350, 72];
const post = (theme, html) => sheet(theme, W, H, 3.4, html);
const big = (text, size) => T('', text, `font:500 ${size}px/1 Geist,sans-serif;letter-spacing:-0.045em`);
const foot = (theme) => at(`left:${M}px;right:${M}px;bottom:${M - 8}px;display:flex;justify-content:space-between;align-items:center`, mark(theme, 190) + T('t-mono mut', 'www.ixean.tech'));

const news = (filled) =>
  post(
    'dark',
    (filled ? photo('workshop-solder', { style: `position:absolute;left:0;top:0;width:${W}px;height:700px`, hud: '' }) : phBox('Photo from the event', 'Monochrome. At least 1080 × 700 px.', `position:absolute;left:0;top:0;width:${W}px;height:700px`)) +
      at(`left:${M}px;right:${M}px;top:752px`, eyebrow(filled ? 'Newsroom · July 29, 2026' : `Newsroom · ${ph('Date')}`) + `<div style="margin-top:34px">${big(filled ? 'IXEAN Leads Drone-Making Workshop in Partnership with Animo Labs' : ph('Headline from the newsroom, at most 12 words'), 68)}</div>`) +
      foot('dark'),
  );

const event = () =>
  post(
    'light',
    at(`left:${M}px;top:${M}px`, eyebrow('Meet us')) +
      at(`left:${M}px;right:${M}px;top:210px`, big(ph('Event name'), 128) + T('mut', ph('One sentence: what we are showing, and to whom'), 'font-size:38px;line-height:1.35;margin-top:44px')) +
      at(`left:${M}px;right:${M}px;bottom:230px;font-size:38px;--lw:230px`, rows([['Date', ph('Day and time')], ['Venue', ph('Venue and city')], ['Booth', ph('Number')]], { end: true })) +
      foot('light'),
  );

const workshop = () =>
  post(
    'dark',
    photo('workshop-talk', { style: `position:absolute;left:0;top:0;width:${W}px;height:660px`, hud: '', pos: '50% 60%' }) +
      at(`left:${M}px;right:${M}px;top:712px`, eyebrow('Workshop') + `<div style="margin-top:28px">${big('Build Your Drones', 112)}</div>`) +
      at(`left:${M}px;right:${M}px;bottom:200px;font-size:33px;--lw:230px`, rows([['Date', ph('Day and time')], ['Venue', ph('Venue')], ['Sign up', ph('Link')]], { end: true })) +
      foot('dark'),
  );

const hiring = (filled) =>
  post(
    'dark',
    photo('team-bench', { style: `position:absolute;left:0;top:0;width:${W}px;height:609px`, hud: '' }) +
      at(`left:${M}px;right:${M}px;top:662px`, eyebrow('We’re hiring') + `<div style="margin:30px 0 40px">${big(filled ? 'Robotics Engineer' : ph('Job title'), 112)}</div><div style="font-size:33px;--lw:230px">${rows([['Location', filled ? 'Laguna · Hybrid' : ph('Place and arrangement')], ['Type', filled ? 'Full time' : ph('Type')], ['Apply', 'careers@ixean.tech']], { end: true })}</div>`) +
      foot('dark'),
  );

const quote = () =>
  post(
    'light',
    at(`left:${M}px;top:${M}px`, eyebrow(ph('Topic'))) +
      at(`left:${M}px;right:${M}px;top:230px`, big(ph('One sentence quoted from the speaker, approved by them'), 88)) +
      at(`left:${M}px;bottom:230px;display:flex;gap:36px;align-items:center`, phBox('Portrait', '', 'width:200px;height:200px') + `<div>${T('t-sub', ph('Name'))}${T('t-mono acc', ph('Role'), 'margin-top:16px')}</div>`) +
      foot('light'),
  );

export async function buildCampaign(ctx) {
  const out = new Manifest(DIR, 'Social post templates', 'Portrait posts (1080 × 1350) for news, events, workshops and hiring. Edit the text in PowerPoint, then export the slide as PNG.');
  const make = (name, pages) => publish(ctx, { dir: DIR, name: `ixean-post-${name}`, title: `IXEAN post: ${name}`, pages, w: W, h: H, mm: 254, css: A4_CSS, pdf: false, pptx: true, scale: 1 });
  out.add('News post', 'A filled example and a blank.', 'template', await make('news', [news(true), news(false)]));
  out.add('Event post', 'For forums and exhibitions.', 'template', await make('event', [event()]));
  out.add('Workshop post', 'For the “Build Your Drones” series.', 'template', await make('workshop', [workshop()]));
  out.add('Hiring post', 'A filled example with the open Robotics Engineer role, and a blank.', 'template', await make('hiring', [hiring(true), hiring(false)]));
  out.add('Quote post', 'For a speaker or engineer.', 'template', await make('quote', [quote()]));
  return out.write();
}
