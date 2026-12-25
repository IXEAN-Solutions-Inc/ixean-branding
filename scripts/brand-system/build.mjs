// Builds the brand system on top of the generated logo files. Run after scripts/static/build.mjs:
//   node scripts/brand-system/build.mjs [step ...]
// Steps: patterns, tokens, products, templates, deck, datasheets, social, sales, graphics, campaign, events, objects, interface,
//   documents (needs LibreOffice and pdftoppm), video (needs ffmpeg), guidelines. With no arguments every step runs.
import { openRenderer } from './lib/brand.mjs';
import { buildCampaign } from './steps/campaign.mjs';
import { buildDatasheets } from './steps/datasheets.mjs';
import { buildDeck } from './steps/deck.mjs';
import { buildDocuments } from './steps/documents.mjs';
import { buildEvents } from './steps/events.mjs';
import { buildGraphics } from './steps/graphics.mjs';
import { buildGuidelines } from './steps/guidelines.mjs';
import { buildInterface } from './steps/interface.mjs';
import { buildObjects } from './steps/objects.mjs';
import { buildPatterns } from './steps/patterns.mjs';
import { buildProducts } from './steps/products.mjs';
import { buildSales } from './steps/sales.mjs';
import { buildSocial } from './steps/social.mjs';
import { buildTemplates } from './steps/templates.mjs';
import { buildTokens } from './steps/tokens.mjs';
import { buildVideo } from './steps/video.mjs';

// The guidelines embed previews of the templates, deck, datasheets, and social kit, so those always run first.
const STEPS = [
  ['patterns', buildPatterns],
  ['tokens', buildTokens],
  ['products', buildProducts],
  ['templates', buildTemplates],
  ['deck', buildDeck],
  ['datasheets', buildDatasheets],
  ['social', buildSocial],
  ['sales', buildSales],
  ['graphics', buildGraphics],
  ['campaign', buildCampaign],
  ['events', buildEvents],
  ['objects', buildObjects],
  ['interface', buildInterface],
  ['documents', buildDocuments],
  ['video', buildVideo],
  ['guidelines', buildGuidelines],
];

async function main() {
  const wanted = process.argv.slice(2);
  const unknown = wanted.filter((name) => !STEPS.some(([step]) => step === name));
  if (unknown.length > 0) throw new Error(`unknown step: ${unknown.join(', ')}`);
  if (wanted.includes('guidelines')) for (const need of ['templates', 'deck', 'datasheets', 'social']) if (!wanted.includes(need)) wanted.push(need);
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
