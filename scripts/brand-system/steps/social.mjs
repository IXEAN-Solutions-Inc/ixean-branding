// The social kit: finished posts with real headlines and photographs, plus profile banners.
// All copy comes from lib/content.mjs, which quotes ixean.tech.
import { join } from 'node:path';
import { ASSETS, logoTag, writeOut } from '../lib/brand.mjs';
import { HEADLINES, PLATFORMS, SOFTWARE } from '../lib/content.mjs';
import { doc, eyebrow, photo, tag } from '../lib/kit.mjs';

const DIR = join(ASSETS, 'templates', 'social');

const CSS = `
.post{position:relative;overflow:hidden}
.abs{position:absolute}
.big{font:500 1px/0.92 Geist,sans-serif;letter-spacing:-0.055em}
`;

const canvas = (theme, w, h, unit, body) => `<body><div class="post k ${theme}" style="width:${w}px;height:${h}px;--u:${unit}px">${body}</div></body>`;
const mark = (theme, width) => logoTag(`horizontal-no-tagline-on-${theme}`, { width });

// Product post: the studio photograph shown whole (4:3), then name, type, and one sentence.
// The square post puts the headline number beside the photograph; the portrait post gives the photograph full width.
function productPost(product, w, h) {
  const m = 72;
  const square = h < 1200;
  const photoWidth = square ? 720 : w;
  const photoHeight = (photoWidth * 3) / 4;
  const side = square
    ? `<div class="abs" style="left:${photoWidth + 44}px;right:44px;top:0;height:${photoHeight}px;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:44px">` +
      `<p class="big" style="font-size:${product.stat[0].length > 6 ? 62 : 78}px">${product.stat[0]}</p><p class="t-mono mut" style="margin-top:16px;line-height:1.5">${product.stat[1]}</p></div>`
    : '';
  return canvas(
    'dark',
    w,
    h,
    3.4,
    photo(product.studio, { style: `position:absolute;left:0;top:0;width:${photoWidth}px;height:${photoHeight}px`, hud: product.kind }) +
      side +
      `<div class="abs" style="left:${m}px;right:${m}px;top:${photoHeight + 40}px">` +
      `<p class="big" style="font-size:150px;margin-left:-6px">${product.name}</p>` +
      `<p class="t-mono acc" style="margin:20px 0 18px">${product.tags}</p>` +
      `<p class="mut" style="font-size:37px;line-height:1.3;letter-spacing:-0.01em">${product.short}</p></div>` +
      `<div class="abs" style="right:${m}px;top:${photoHeight + 62}px">${mark('dark', 170)}</div>`,
  );
}

// Statement post: one two-tone headline.
function statementPost(theme, w, h) {
  const m = 72;
  const [strong, soft] = HEADLINES.autonomy;
  return canvas(
    theme,
    w,
    h,
    3.4,
    `<div class="abs" style="left:${m}px;top:${m}px">${eyebrow('Onboard autonomy')}</div>` +
      `<p class="big abs" style="left:${m}px;right:${m}px;bottom:${m + 130}px;font-size:${h < 1200 ? 118 : 132}px;line-height:0.98;letter-spacing:-0.045em">${strong} <span class="dim">${soft}</span></p>` +
      `<div class="abs" style="left:${m}px;bottom:${m - 8}px">${mark(theme, 190)}</div>`,
  );
}

// Number post: one figure, what it measures, and which product it belongs to.
function statPost(item, image, w, h) {
  const m = 72;
  return canvas(
    'dark',
    w,
    h,
    3.4,
    photo(image, { night: true, style: `position:absolute;inset:0`, hud: item.name }) +
      `<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(18,18,18,0.2) 0%,rgba(18,18,18,0.92) 78%)"></div>` +
      `<div class="abs" style="left:${m}px;right:${m}px;bottom:${m + 120}px">` +
      `<p class="big" style="font-size:${item.stat[0].length > 6 ? 200 : 260}px;margin-left:-10px">${item.stat[0]}</p>` +
      `<p class="t-mono acc" style="margin:26px 0 22px">${item.stat[1]}</p>` +
      `<p style="font-size:36px;line-height:1.3;letter-spacing:-0.01em">${item.short}</p></div>` +
      `<div class="abs" style="left:${m}px;bottom:${m - 8}px">${mark('dark', 190)}</div>`,
  );
}

// Story: the hero line over the darkened photograph, clear of the top and bottom interface zones.
function story(w, h) {
  const m = 84;
  return canvas(
    'dark',
    w,
    h,
    3.6,
    photo('uwak-studio', { night: true, style: 'position:absolute;inset:0', pos: '50% 50%' }) +
      `<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(18,18,18,0.75) 0%,rgba(18,18,18,0.1) 40%,rgba(18,18,18,0.92) 82%)"></div>` +
      `<div class="abs" style="left:${m}px;top:270px">${mark('dark', 260)}</div>` +
      `<p class="t-display abs" style="left:${m}px;right:${m}px;top:440px;font-size:126px">${HEADLINES.hero}</p>` +
      `<div class="abs" style="left:${m}px;bottom:330px">${tag(HEADLINES.cta)}</div>` +
      `<p class="t-mono abs" style="left:${m}px;right:${m}px;bottom:270px">${HEADLINES.locator}</p>`,
  );
}

// Banner: the hero line and the logo. `safe` keeps a corner clear where a platform overlays the profile picture.
function banner(w, h, { size, logoWidth, safeLeft = 0 }) {
  const m = Math.round(h * 0.16);
  return canvas(
    'dark',
    w,
    h,
    Math.max(2.2, h / 190),
    photo('uwak-studio', { night: true, style: `position:absolute;right:0;top:0;width:${Math.round(w * 0.5)}px;height:${h}px`, pos: '50% 58%' }) +
      `<div class="abs" style="inset:0;background:linear-gradient(90deg,rgb(18,18,18) 50%,rgba(18,18,18,0) 82%)"></div>` +
      `<div class="abs" style="left:${m + safeLeft}px;top:${m}px">${mark('dark', logoWidth)}</div>` +
      `<p class="t-display abs" style="left:${m + safeLeft}px;bottom:${m}px;width:${Math.round(w * 0.5) - m - safeLeft}px;font-size:${size}px">${HEADLINES.hero}</p>`,
  );
}

export async function buildSocial(ctx) {
  const [lawin, uwak, keris] = PLATFORMS;
  const [mata] = SOFTWARE;
  const jobs = [];
  for (const product of [lawin, uwak, keris]) {
    jobs.push([`post-${product.id}`, 1080, 1080, productPost(product, 1080, 1080)]);
    jobs.push([`post-${product.id}`, 1080, 1350, productPost(product, 1080, 1350)]);
  }
  jobs.push(['post-autonomy-dark', 1080, 1080, statementPost('dark', 1080, 1080)]);
  jobs.push(['post-autonomy-light', 1080, 1080, statementPost('light', 1080, 1080)]);
  jobs.push(['post-autonomy-dark', 1080, 1350, statementPost('dark', 1080, 1350)]);
  jobs.push(['post-stat-mata', 1080, 1080, statPost(mata, 'lawin-aerial-detection', 1080, 1080)]);
  jobs.push(['post-stat-lawin', 1080, 1080, statPost(lawin, 'lawin-swarm-field', 1080, 1080)]);
  jobs.push(['story-hero', 1080, 1920, story(1080, 1920)]);
  jobs.push(['linkedin-cover', 1584, 396, banner(1584, 396, { size: 50, logoWidth: 190 })]);
  jobs.push(['x-header', 1500, 500, banner(1500, 500, { size: 58, logoWidth: 200 })]);
  jobs.push(['link-preview', 1200, 630, banner(1200, 630, { size: 62, logoWidth: 230 })]);
  ctx.previews.posts = {};
  for (const [name, w, h, body] of jobs) {
    const png = await ctx.renderer.png(doc(body, CSS), w, h);
    writeOut(join(DIR, `ixean-${name}-${w}x${h}.png`), png);
    ctx.previews.posts[`${name}-${w}x${h}`] = png;
  }
  return jobs.length;
}
