// Builds the brand system on top of the generated logo files. Run after scripts/static/build.mjs:
//   node scripts/brand-system/build.mjs [step ...]
// Steps: patterns, tokens, templates, guidelines. With no arguments every step runs.
import { openRenderer } from './lib/brand.mjs';
import { buildGuidelines } from './steps/guidelines.mjs';
import { buildPatterns } from './steps/patterns.mjs';
import { buildTemplates } from './steps/templates.mjs';
import { buildTokens } from './steps/tokens.mjs';

// The guidelines embed template previews, so `templates` always runs before `guidelines`.
const STEPS = [
  ['patterns', buildPatterns],
  ['tokens', buildTokens],
  ['templates', buildTemplates],
  ['guidelines', buildGuidelines],
];

async function main() {
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((name) => !STEPS.some(([step]) => step === name));
  if (unknown.length > 0) throw new Error(`unknown step: ${unknown.join(', ')}`);
  if (wanted.includes('guidelines') && !wanted.includes('templates')) wanted.push('templates');
  const ctx = { renderer: await openRenderer(), previews: {} };
  try {
    for (const [name, step] of STEPS) {
      if (wanted.length > 0 && !wanted.includes(name)) continue;
      const started = Date.now();
      const count = await step(ctx);
      console.log(`${name}: ${count} files, ${((Date.now() - started) / 1000).toFixed(1)}s`);
    }
  } finally {
    await ctx.renderer.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
