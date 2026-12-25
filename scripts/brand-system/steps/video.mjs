// Product videos and an explainer, landscape and vertical: field footage, title cards, diagrams, and the Ignition
// logo animation as the ending. Silent, so they work muted and a licensed track can be added. Needs ffmpeg.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { ASSETS, writeOut } from '../lib/brand.mjs';
import { A4_CSS, T, at } from '../lib/a4.mjs';
import { HEADLINES, PLATFORMS, PROBLEM } from '../lib/content.mjs';
import { flankDiagram, interceptDiagram, searchDiagram } from '../lib/diagrams.mjs';
import { doc, eyebrow, phBox, photo } from '../lib/kit.mjs';
import { Manifest } from '../lib/publish.mjs';

const run = promisify(execFile);
const DIR = join(ASSETS, 'video');
const FOOTAGE = join(dirname(fileURLToPath(import.meta.url)), '..', 'source', 'footage');
const FADE = 0.35;
const OUTRO = 4.8;
const FORMATS = { '1920x1080': [1920, 1080], '1080x1920': [1080, 1920] };

const big = (text, size, lh = 1) => T('', text, `font:500 ${size}px/${lh} Geist,sans-serif;letter-spacing:-0.045em`);
const page = (w, h, html, clear) => doc(`<body style="background:${clear ? 'transparent' : 'rgb(18,18,18)'}"><div class="k dark" style="width:${w}px;height:${h}px;--u:${w > h ? 3.4 : 4}px;${clear ? 'background:transparent' : ''}">${html}</div></body>`, A4_CSS);
const tall = (w, h) => h > w;

// Each scene returns { seconds, clip?, html(w, h) }.
const footage = (clip, seconds, label, line) => ({
  seconds, clip,
  html: (w, h) =>
    tall(w, h)
      ? at('left:72px;right:72px;top:1090px', eyebrow(label) + `<div style="margin-top:34px">${big(line, 74, 1.04)}</div>`)
      : `<div class="abs" style="left:0;right:0;bottom:0;height:480px;background:linear-gradient(180deg,rgba(18,18,18,0),rgba(18,18,18,0.88))"></div>` + at('left:96px;width:1300px;bottom:84px', eyebrow(label) + `<div style="margin-top:26px">${big(line, 66, 1.05)}</div>`),
});
const title = (p, seconds = 3) => ({
  seconds,
  html: (w, h) =>
    tall(w, h)
      ? photo(p.studio, { style: 'position:absolute;left:0;top:300px;width:1080px;height:810px', hud: '' }) + at('left:72px;right:72px;top:1190px', big(p.name, 260, 0.9) + T('t-mono acc', p.kind, 'margin-top:40px'))
      : photo(p.studio, { style: 'position:absolute;right:0;top:0;width:1440px;height:1080px', hud: '' }) + at('left:0;top:0;bottom:0;width:480px;background:rgb(18,18,18)', '') + at('left:72px;bottom:96px;width:390px', big(p.name, 150, 0.9) + T('t-mono acc', p.kind, 'margin-top:32px;line-height:1.5')),
});
const statement = (strong, soft, seconds) => ({
  seconds,
  html: (w, h) => at(tall(w, h) ? 'left:72px;right:72px;top:600px' : 'left:96px;right:240px;top:330px', `<p style="font:500 ${tall(w, h) ? 116 : 128}px/1.02 Geist,sans-serif;letter-spacing:-0.045em">${strong} <span class="dim">${soft}</span></p>`),
});
const diagram = (label, svg, seconds) => ({
  seconds,
  html: (w, h) => (tall(w, h) ? at('left:72px;right:72px;top:560px', eyebrow(label) + `<div style="margin-top:60px">${svg}</div>`) : at('left:330px;width:1260px;top:110px', eyebrow(label) + `<div style="margin-top:50px">${svg}</div>`)),
});
const missing = (shot, label, line, seconds) => ({
  seconds,
  html: (w, h) => `<div style="--u:7px">${phBox('Footage needed', shot, tall(w, h) ? 'position:absolute;left:0;top:420px;width:1080px;height:608px' : 'position:absolute;inset:0;padding-bottom:300px')}</div>` + footage(null, 0, label, line).html(w, h),
});

const [lawin, uwak, keris] = PLATFORMS;
const FILMS = {
  lawin: [title(lawin), footage('lawin-pair', 5.6, lawin.tags, 'The drones coordinate with each other instead of a remote pilot.'), diagram(lawin.stepsTitle, searchDiagram(), 4.5), footage('lawin-town', 2.8, 'Mata · detection', 'Each drone scores what its onboard vision detects.'), footage('lawin-thermal', 3, 'RGB and thermal', 'It bends its path to keep targets in view.'), footage('lawin-far', 3.9, 'After a set time', 'The swarm flies back to the operator.')],
  uwak: [title(uwak), footage('uwak-night', 2.8, uwak.tags, 'Micro drones that watch the flanks a squad can’t hold.'), diagram(uwak.stepsTitle, flankDiagram(), 5), footage('uwak-detect', 3.6, 'Detection with night vision', 'The operator gets an alert in real time.'), footage('uwak-alert', 1.9, 'Linked drones', 'And is told which drone to switch to.')],
  keris: [title(keris), ...keris.steps.slice(0, 1).map(([t, x]) => missing('Keris leaving its dock, 3 seconds', t, x, 3.4)), missing('Tracking view with the target locked, 3 seconds', 'Lock on', 'Target-homing guidance locks onto the hostile drone.', 3.4), diagram(keris.stepsTitle, interceptDiagram(), 5), missing('Return to the charging dock, 3 seconds', 'Return', 'Keris flies back to its automated charging dock.', 3.4)],
  explainer: [statement(PROBLEM.title, '', 3.6), statement(...HEADLINES.autonomy, 3.6), footage('lawin-pair', 4, 'Lawin', lawin.kind), footage('lawin-overhead', 2.6, 'Mata', 'Detection on a standard CPU, with no GPU.'), title(uwak, 2.6), footage('uwak-detect', 3.4, 'Uwak', uwak.kind), title(keris, 2.8), statement(HEADLINES.platforms, '', 3)],
};

async function render(ctx, name, scenes, format, temp) {
  const [w, h] = FORMATS[format];
  const inputs = [];
  const filters = [];
  for (const [i, scene] of scenes.entries()) {
    const png = join(temp, `${name}-${format}-${i}.png`);
    writeOut(png, await ctx.renderer.png(page(w, h, scene.html(w, h), Boolean(scene.clip)), w, h, { transparent: Boolean(scene.clip) }));
    const at0 = inputs.length / 2;
    inputs.push('-i', png);
    const seconds = scene.seconds;
    const still = `[${at0}:v]loop=-1:1,fps=30,trim=duration=${seconds},setpts=PTS-STARTPTS,format=rgba`;
    if (scene.clip) {
      inputs.push('-i', join(FOOTAGE, `${scene.clip}.mp4`));
      const y = tall(w, h) ? 420 : 0;
      filters.push(`color=c=0x121212:s=${w}x${h}:r=30:d=${seconds}[b${i}]`, `[${at0 + 1}:v]fps=30,scale=${w}:-2:flags=lanczos,trim=duration=${seconds},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1,trim=duration=${seconds}[c${i}]`, `${still},fade=in:st=0.25:d=0.4:alpha=1[o${i}]`, `[b${i}][c${i}]overlay=0:${y}[x${i}]`, `[x${i}][o${i}]overlay=0:0,format=yuv420p,settb=1/30[s${i}]`);
    } else filters.push(`${still},format=yuv420p,settb=1/30[s${i}]`);
  }
  const outro = join(ASSETS, 'motion', 'video', `ixean-ignition-on-dark-${format}-60.mp4`);
  filters.push(`[${inputs.length / 2}:v]fps=30,scale=${w}:${h},tpad=stop_mode=clone:stop_duration=${OUTRO},trim=duration=${OUTRO},setpts=PTS-STARTPTS,format=yuv420p,settb=1/30[s${scenes.length}]`);
  inputs.push('-i', outro);
  let last = 's0';
  let offset = 0;
  scenes.forEach((scene, i) => {
    offset += scene.seconds - FADE;
    filters.push(`[${last}][s${i + 1}]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(3)}[m${i}]`);
    last = `m${i}`;
  });
  const out = join(DIR, `ixean-video-${name}-${format}.mp4`);
  mkdirSync(DIR, { recursive: true });
  await run('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', filters.join(';'), '-map', `[${last}]`, '-an', '-c:v', 'libx264', '-crf', '21', '-preset', 'fast', '-threads', '2', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-movflags', '+faststart', out]);
  const poster = join(DIR, 'previews', `ixean-video-${name}-${format}.png`);
  mkdirSync(dirname(poster), { recursive: true });
  await run('ffmpeg', ['-v', 'error', '-y', '-ss', '1.2', '-i', out, '-frames:v', '1', poster]);
  return { out, poster };
}

const INFO = {
  lawin: ['Lawin', 'Field footage and the search diagram.', 'ready'],
  uwak: ['Uwak', 'Field footage and the two-person diagram.', 'ready'],
  keris: ['Keris storyboard', 'There is no Keris flight footage yet, so three shots are marked as placeholders.', 'template'],
  explainer: ['Company explainer', 'The problem, the approach and the three drones.', 'ready'],
};

export async function buildVideo(ctx) {
  if (!existsSync(FOOTAGE)) throw new Error('source/footage is missing');
  const temp = mkdtempSync(join(tmpdir(), 'ixean-video-'));
  const out = new Manifest(DIR, 'Videos', 'Landscape and vertical, ending on the logo animation. They are silent: add a licensed music track or voice-over if you need one.');
  try {
    // IXEAN_FILM=keris re-renders one film and keeps the others.
    const only = process.env.IXEAN_FILM;
    for (const [name, scenes] of Object.entries(FILMS)) {
      const kept = (format) => ({ out: join(DIR, `ixean-video-${name}-${format}.mp4`), poster: join(DIR, 'previews', `ixean-video-${name}-${format}.png`) });
      const done = await Promise.all(Object.keys(FORMATS).map((format) => (only && only !== name ? kept(format) : render(ctx, name, scenes, format, temp))));
      out.add(...INFO[name], { files: done.map((d) => d.out), previews: done.map((d) => d.poster) });
      out.data.items.at(-1).files.forEach((file, i) => (file.label = ['MP4 landscape', 'MP4 vertical'][i]));
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
  return out.write();
}
