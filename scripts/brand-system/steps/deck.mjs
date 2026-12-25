// The company deck: one HTML source rendered three ways.
//   PDF  - the designed master, vector text
//   PNG  - one image per slide
//   PPTX - each slide's artwork as a background image with the text laid over it as editable text boxes,
//          positioned from the measured HTML layout
// All copy comes from lib/content.mjs, which quotes ixean.tech.
import { join } from 'node:path';
import PptxGenJS from 'pptxgenjs';
import { ASSETS, COLORS, logoTag, rgbOf, writeOut } from '../lib/brand.mjs';
import { APPLICATIONS, COMPANY_COPY, CONTACT, HEADLINES, INDUSTRIES, PLATFORMS, PROBLEM, SIAS, SOFTWARE } from '../lib/content.mjs';
import { fieldSvg } from '../lib/circuit.mjs';
import { searchDiagram, stackMatrix } from '../lib/diagrams.mjs';
import { MARKER, doc, eyebrow, photo, rows, tag, twoTone } from '../lib/kit.mjs';

const DIR = join(ASSETS, 'templates', 'slides');
const W = 1920;
const H = 1080;
const M = 96;

const CSS = `
@page{size:${W}px ${H}px;margin:0}
.slide{width:${W}px;height:${H}px;--u:3px;page-break-after:always;font-size:28px}
.abs{position:absolute}
.foot{position:absolute;left:${M}px;right:${M}px;bottom:44px;display:flex;justify-content:space-between;align-items:center;color:rgba(var(--fg),0.62)}
.h1{font-size:76px;max-width:1500px}
.cards{display:grid;gap:40px}
.cards>*{min-width:0}
.name{font:500 44px/1.05 Geist,sans-serif;letter-spacing:-0.03em}
.step{border-top:1px solid rgba(var(--fg),0.22);padding-top:22px}
.step h3{font:500 36px/1.15 Geist,sans-serif;letter-spacing:-0.02em;margin:16px 0 12px}
.step p{font-size:24px;line-height:1.42}
.list .row{display:grid;grid-template-columns:72px 1fr;align-items:baseline;padding:30px 0;border-top:1px solid rgba(var(--fg),0.22)}
.list .n{color:rgba(var(--fg),0.62)}
.fill{position:absolute;left:96px;right:96px;top:96px;bottom:128px;display:flex;flex-direction:column}
.stat{font:500 150px/0.9 Geist,sans-serif;letter-spacing:-0.055em}
.notext [data-t]{visibility:hidden}
`;

const foot = (theme, number, section) =>
  `<div class="foot t-mono">${logoTag(`horizontal-no-tagline-on-${theme}`, { height: 26 })}<span><span data-t>${section} · ${String(number).padStart(2, '0')}</span></span></div>`;

const slide = (theme, body, footer = '') => `<section class="slide k ${theme}" data-theme="${theme}">${body}${footer}</section>`;

const list = (items, size = 34) =>
  `<div class="list">${items
    .map((item, index) => `<div class="row"><div class="n t-mono"><span data-t>${String(index + 1).padStart(2, '0')}</span></div><div style="font-size:${size}px;line-height:1.3;letter-spacing:-0.01em"><span data-t>${item}</span></div></div>`)
    .join('')}</div>`;

function cover() {
  return slide(
    'dark',
    photo('uwak-studio', { night: true, style: `position:absolute;inset:0`, pos: '50% 62%' }) +
      `<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(18,18,18,0.55) 0%,rgba(18,18,18,0) 30%,rgba(18,18,18,0) 62%,rgba(18,18,18,0.9) 100%)"></div>` +
      `<div class="abs" style="left:${M}px;top:80px">${logoTag('horizontal-no-tagline-on-dark', { width: 300 })}</div>` +
      `<h1 class="t-display abs" style="left:${M}px;right:${M}px;top:300px;font-size:142px" data-t>${HEADLINES.hero}</h1>` +
      `<div class="abs t-mono" style="left:${M}px;bottom:64px;line-height:1.9"><span data-t>Lawin<br>Uwak<br>Keris<br>Software</span></div>` +
      `<div class="abs t-mono" style="left:0;right:0;bottom:76px;text-align:center"><span data-t>${HEADLINES.locator}</span></div>` +
      `<div class="abs" style="right:${M}px;bottom:64px">${tag(HEADLINES.cta)}</div>`,
  );
}

function problem(n) {
  return slide(
    'dark',
    `<div class="fill" style="justify-content:space-between"><div style="display:grid;grid-template-columns:820px 1fr;gap:110px">` +
      `<div>${eyebrow('The problem')}<h2 class="t-h" style="margin-top:48px;font-size:88px" data-t>${twoTone('Most search and tracking drones', 'are still flown by remote control.')}</h2></div>` +
      `<div style="padding-top:8px">${list(PROBLEM.points, 38)}<div class="hair"></div></div></div>` +
      `<div style="display:flex;align-items:center;gap:30px;border-top:1px solid rgba(var(--fg),0.22);padding-top:44px">` +
      `<span style="width:76px;flex:none">${MARKER}</span><p style="font-size:46px;letter-spacing:-0.025em;font-weight:500" data-t>${PROBLEM.answer}</p></div></div>`,
    foot('dark', n, 'The problem'),
  );
}

function statement(n) {
  const [strong, soft] = HEADLINES.autonomy;
  return slide(
    'light',
    `<div class="fill" style="justify-content:space-between">${eyebrow('Onboard autonomy')}` +
      `<h2 class="t-h" style="font-size:168px;line-height:0.98;letter-spacing:-0.045em;margin-bottom:40px" data-t>${strong} <span class="dim">${soft}</span></h2></div>`,
    foot('light', n, 'Onboard autonomy'),
  );
}

function card(item, image, ratio) {
  return (
    `<div>${photo(image, { style: `aspect-ratio:${ratio}`, node: true })}` +
    `<p class="name" style="margin-top:34px" data-t>${item.name}</p>` +
    `<p class="t-mono mut" style="margin:14px 0 18px" data-t>${item.tags}</p>` +
    `<p class="mut" style="font-size:26px" data-t>${item.short}</p></div>`
  );
}

function platforms(n) {
  return slide(
    'dark',
    `<div class="fill" style="justify-content:space-between"><div>${eyebrow('Robotic platforms')}` +
      `<h2 class="t-h h1" style="margin-top:40px" data-t>${HEADLINES.platforms}</h2></div>` +
      `<div class="cards" style="grid-template-columns:repeat(3,1fr)">${PLATFORMS.map((p) => card(p, p.studio, '3/2')).join('')}</div></div>`,
    foot('dark', n, 'Robotic platforms'),
  );
}

// The studio photograph is shown whole, never cropped into the drone; the product's headline number sits under it.
function productHero(product, n) {
  const split = 900;
  return slide(
    'dark',
    photo(product.studio, { style: `position:absolute;left:0;top:0;width:${split}px;height:675px`, hud: product.name }) +
      `<div class="abs" style="left:${M}px;top:675px;width:${split - M}px;bottom:0;display:flex;flex-direction:column;justify-content:center">` +
      `<p class="stat" data-t>${product.stat[0]}</p><p class="t-mono mut" style="margin-top:20px" data-t>${product.stat[1]}</p></div>` +
      `<div class="abs" style="left:${split + 96}px;right:${M}px;top:${M}px">${eyebrow(product.kind)}` +
      `<h2 class="t-h" style="font-size:200px;letter-spacing:-0.05em;margin:30px 0 36px -8px;line-height:0.95" data-t>${product.name}</h2>` +
      `<p class="mut" style="font-size:30px;margin-bottom:48px" data-t>${product.summary}</p>` +
      rows(product.specs, { end: true }) +
      `</div>`,
    `<div class="foot t-mono" style="left:${split + 96}px"><span></span><span><span data-t>${product.name} · ${String(n).padStart(2, '0')}</span></span></div>`,
  );
}

function productSteps(product, n, visual) {
  const steps = product.steps
    .map(
      ([title, text], index) =>
        `<div class="step"><p class="t-mono acc" data-t>${String(index + 1).padStart(2, '0')}</p><h3 data-t>${title}</h3><p class="mut" data-t>${text}</p></div>`,
    )
    .join('');
  return slide(
    'light',
    `<div class="fill" style="display:grid;grid-template-columns:1000px 1fr;gap:80px">` +
      `<div><div>${eyebrow(product.name)}` +
      `<h2 class="t-h h1" style="margin:40px 0 60px" data-t>${product.stepsTitle}</h2></div>` +
      `<div class="cards" style="grid-template-columns:1fr 1fr;gap:44px 48px">${steps}</div></div>` +
      `<div style="display:flex;flex-direction:column;justify-content:space-between">${visual}` +
      `<p style="font-size:26px;border-top:1px solid rgba(var(--fg),0.22);padding-top:24px" data-t>${product.closing}</p></div></div>`,
    foot('light', n, product.name),
  );
}

function software(n) {
  const [soft, strong] = HEADLINES.software;
  const column = (item) =>
    `<div><p class="stat" style="font-size:118px" data-t>${item.stat[0]}</p>` +
    `<p class="t-mono mut" style="margin:22px 0 34px" data-t>${item.stat[1]}</p><div class="hair"></div>` +
    `<p class="name" style="margin-top:34px" data-t>${item.name}</p>` +
    `<p class="t-mono acc" style="margin:14px 0 20px" data-t>${item.kind} · “${item.meaning}”</p>` +
    `<p class="mut" style="font-size:26px" data-t>${item.short}</p></div>`;
  return slide(
    'dark',
    `<div class="fill" style="justify-content:space-between"><div>${eyebrow('Software')}` +
      `<h2 class="t-h h1" style="margin-top:40px;font-size:88px" data-t>${twoTone(strong, soft, true)}</h2></div>` +
      `<div class="cards" style="grid-template-columns:repeat(3,1fr);gap:64px">${SOFTWARE.map(column).join('')}</div></div>`,
    foot('dark', n, 'Software'),
  );
}

function sias(n) {
  const uses = SOFTWARE.map((module) => PLATFORMS.map((p) => p.specs.at(-1)[1].includes(module.name)));
  return slide(
    'light',
    `<div class="fill" style="display:grid;grid-template-columns:860px 1fr;gap:120px">` +
      `<div>${eyebrow(`${SIAS.name} · ${SIAS.long}`)}` +
      `<h2 class="t-h" style="font-size:88px;margin-top:48px" data-t>${HEADLINES.sias}</h2></div>` +
      `<div style="display:flex;flex-direction:column;justify-content:space-between;padding-top:76px">` +
      stackMatrix(PLATFORMS.map((p) => p.name), SOFTWARE.map((s) => s.name), uses) +
      `<p class="mut" style="font-size:26px;border-top:1px solid rgba(var(--fg),0.22);padding-top:24px;margin-bottom:30px" data-t>Mata, Landas and Diwa can also be supplied as separate modules to other drone and robotics companies.</p></div></div>`,
    foot('light', n, SIAS.name),
  );
}

function applications(n) {
  return slide(
    'dark',
    `<div class="fill" style="justify-content:space-between"><div>${eyebrow('Industrial applications')}` +
      `<h2 class="t-h h1" style="margin-top:40px" data-t>${HEADLINES.applications}</h2></div>` +
      `<div class="cards" style="grid-template-columns:1fr 1fr">${APPLICATIONS.map(
        (a) =>
          `<div>${photo(a.image, { style: 'aspect-ratio:2/1', hud: a.name })}` +
          `<p class="name" style="margin-top:30px" data-t>${a.name}</p><p class="t-mono mut" style="margin:12px 0 16px" data-t>${a.tags}</p>` +
          `<p class="mut" style="font-size:26px" data-t>${a.short}</p></div>`,
      ).join('')}</div></div>`,
    foot('dark', n, 'Industrial applications'),
  );
}

function industries(n) {
  const items = INDUSTRIES.map(
    ([name, text], index) =>
      `<div class="row" style="grid-template-columns:72px 700px 1fr;padding:44px 0"><div class="n t-mono"><span data-t>${String(index + 1).padStart(2, '0')}</span></div>` +
      `<p class="name" style="font-size:48px" data-t>${name}</p><p class="mut" style="font-size:28px" data-t>${text}</p></div>`,
  ).join('');
  return slide(
    'light',
    `<div class="fill" style="justify-content:space-between"><div>${eyebrow('Industries')}` +
      `<h2 class="t-h h1" style="margin-top:40px" data-t>${HEADLINES.industries}</h2></div><div class="list">${items}<div class="hair"></div></div></div>`,
    foot('light', n, 'Industries'),
  );
}

function company(n) {
  return slide(
    'dark',
    `<div class="fill" style="display:grid;grid-template-columns:980px 1fr;gap:110px">` +
      `<div>${eyebrow('Company · Carmona, Cavite')}` +
      `<div style="margin-top:52px"><p style="font:500 60px/1.12 Geist,sans-serif;letter-spacing:-0.03em" data-t>${COMPANY_COPY.what}</p>` +
      `<p class="mut" style="margin:40px 0 20px;font-size:28px" data-t>${COMPANY_COPY.why}</p></div></div>` +
      `<div style="display:flex;flex-direction:column;justify-content:flex-start;padding-top:82px">${rows(COMPANY_COPY.facts, { end: true, attrs: 'style="--lw:190px"' })}` +
      `<p class="mut" style="margin-top:36px;font-size:26px" data-t>${COMPANY_COPY.work}</p></div></div>` +
      photo('lawin-swarm-field', { style: `position:absolute;left:${M}px;right:${M}px;bottom:128px;height:270px`, hud: 'Lawin', pos: '50% 42%' }),
    foot('dark', n, 'Company'),
  );
}

function closing() {
  const band = 330;
  return slide(
    'dark',
    `<div class="abs" style="left:0;right:0;bottom:0;height:${band}px;border-top:1px solid rgba(244,246,248,0.16)">${fieldSvg('dark', W, band, { scale: 1.4 })}</div>` +
      `<div class="abs" style="left:${M}px;top:${M + 30}px">${logoTag('horizontal-color-on-dark', { width: 820 })}</div>` +
      `<div class="abs" style="left:${M}px;top:540px;display:flex;align-items:center;gap:56px">${tag(HEADLINES.cta, 'style="--u:4.5px"')}` +
      `<p class="t-mono" style="font-size:22px;line-height:1.9" data-t>${CONTACT.email}<br>${CONTACT.web}<br>${CONTACT.place}</p></div>`,
  );
}

function slides() {
  const [lawin, uwak, keris] = PLATFORMS;
  const build = [
    () => cover(),
    (n) => problem(n),
    (n) => statement(n),
    (n) => platforms(n),
    (n) => productHero(lawin, n),
    (n) => productSteps(lawin, n, `<div style="padding-top:20px">${searchDiagram()}</div>`),
    (n) => productHero(uwak, n),
    (n) => productSteps(uwak, n, photo(uwak.field, { style: 'aspect-ratio:4/3', node: true })),
    (n) => productHero(keris, n),
    (n) => productSteps(keris, n, photo(keris.field, { style: 'aspect-ratio:4/3', night: false, pos: '60% 50%' })),
    (n) => software(n),
    (n) => sias(n),
    (n) => applications(n),
    (n) => industries(n),
    (n) => company(n),
    () => closing(),
  ];
  return build.map((make, index) => make(index + 1));
}

// ---------- PPTX from the measured layout ----------

// Runs in the page: every [data-t] element as a text box with its box, type style, and coloured runs.
function measure() {
  const parse = (colour) => colour.match(/[\d.]+/g).map(Number);
  return [...document.querySelectorAll('.slide')].map((section) => {
    const origin = section.getBoundingClientRect();
    const boxes = [...section.querySelectorAll('[data-t]')].map((element) => {
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      const runs = [];
      const walk = (node, colour) => {
        for (const child of node.childNodes) {
          if (child.nodeType === 3) {
            if (child.textContent) runs.push({ text: child.textContent, colour });
          } else if (child.nodeName === 'BR') runs.push({ br: true });
          else walk(child, parse(getComputedStyle(child).color));
        }
      };
      walk(element, parse(style.color));
      const size = parseFloat(style.fontSize);
      return {
        x: box.left - origin.left,
        y: box.top - origin.top,
        w: box.width,
        h: box.height,
        font: style.fontFamily.split(',')[0].replace(/['"]/g, '').trim(),
        size,
        weight: Number(style.fontWeight),
        lineHeight: style.lineHeight === 'normal' ? 1.2 : parseFloat(style.lineHeight) / size,
        spacing: style.letterSpacing === 'normal' ? 0 : parseFloat(style.letterSpacing),
        upper: style.textTransform === 'uppercase',
        align: style.textAlign === 'center' ? 'center' : 'left',
        runs,
      };
    });
    return { theme: section.dataset.theme, boxes };
  });
}

const toHex = (channels) => channels.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('').toUpperCase();

// PowerPoint has no per-run opacity worth relying on, so a translucent colour is blended onto the slide background.
function solid([r, g, b, a = 1], background) {
  const base = rgbOf(background);
  return toHex([r, g, b].map((value, index) => value * a + base[index] * (1 - a)));
}

async function writePptx(layout, backgrounds) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.title = 'IXEAN company deck';
  pptx.company = 'IXEAN Solutions Inc.';
  const inch = (px) => (px * 13.333) / W;
  const point = (px) => (px * 960) / W;
  layout.forEach((item, index) => {
    const page = pptx.addSlide();
    const background = item.theme === 'dark' ? COLORS.obsidian : COLORS.white;
    page.background = { color: background.slice(1) };
    page.addImage({ data: `image/png;base64,${backgrounds[index].toString('base64')}`, x: 0, y: 0, w: 13.333, h: 7.5 });
    for (const box of item.boxes) {
      const parts = box.runs.map((run) =>
        run.br
          ? { text: '', options: { breakLine: true } }
          : { text: box.upper ? run.text.toUpperCase() : run.text, options: { color: solid(run.colour, background) } },
      );
      // A little extra width keeps PowerPoint from wrapping a line one word earlier than the browser did.
      const slack = Math.min(box.w * 0.04, 24);
      const centred = box.align === 'center';
      page.addText(parts, {
        x: inch(box.x - (centred ? slack : 0)),
        y: inch(box.y),
        w: inch(box.w + slack * (centred ? 2 : 1)),
        h: inch(box.h),
        margin: 0,
        valign: 'top',
        align: box.align,
        // The static font files name the 500 weight as its own family ("Geist Medium").
        fontFace: box.weight === 500 ? `${box.font} Medium` : box.font,
        fontSize: Number(point(box.size).toFixed(1)),
        bold: box.weight >= 600,
        charSpacing: Number(point(box.spacing).toFixed(2)),
        // Exact line pitch in points, so lines land where the browser put them.
        lineSpacing: Number(point(box.size * box.lineHeight).toFixed(1)),
        fit: 'none',
        wrap: true,
      });
    }
  });
  return pptx.write({ outputType: 'nodebuffer' });
}

export async function buildDeck(ctx) {
  const pages = slides();
  const html = doc(`<body>${pages.join('')}</body>`, CSS);
  writeOut(join(DIR, 'ixean-company-deck.pdf'), await ctx.renderer.pdf(html));
  const shots = await ctx.renderer.elements(html, '.slide', { width: W, height: H }, 1);
  shots.forEach((shot, index) => writeOut(join(DIR, 'ixean-company-deck', `slide-${String(index + 1).padStart(2, '0')}.png`), shot.data));
  ctx.previews.deck = shots.map((shot) => shot.data);
  const layout = await ctx.renderer.evaluate(html, { width: W, height: H }, measure);
  const bare = await ctx.renderer.elements(html.replace('<body>', '<body class="notext">'), '.slide', { width: W, height: H }, 1);
  writeOut(join(DIR, 'ixean-company-deck.pptx'), await writePptx(layout, bare.map((shot) => shot.data)));
  return shots.length + 2;
}
