// Circuit pattern files: seamless tiles, trace rules, and full-size backgrounds.
import { join } from 'node:path';
import { ASSETS, writeOut } from '../lib/brand.mjs';
import { fieldSvg, tileSvg, traceRuleSvg } from '../lib/circuit.mjs';

const DIR = join(ASSETS, 'patterns');
const BACKGROUND = { width: 3840, height: 2160, scale: 2 };

const page = (svg) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0}svg{display:block}</style>${svg}`;

export async function buildPatterns(ctx) {
  let count = 0;
  for (const theme of ['dark', 'light']) {
    writeOut(join(DIR, `ixean-circuit-tile-on-${theme}.svg`), tileSvg(theme));
    writeOut(join(DIR, `ixean-trace-rule-on-${theme}.svg`), traceRuleSvg(theme));
    const { width, height, scale } = BACKGROUND;
    const png = await ctx.renderer.png(page(fieldSvg(theme, width, height, { scale })), width, height);
    writeOut(join(DIR, `ixean-circuit-background-on-${theme}-${width}x${height}.png`), png);
    count += 3;
  }
  return count;
}
