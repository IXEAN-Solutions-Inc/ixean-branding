// Typography and UI theme tokens. Colour values come only from the four brand colours:
// every other tone is one of them at a stated opacity over the theme background.
import { join } from 'node:path';
import { ASSETS, COLORS, FONTS, THEMES, writeOut } from '../lib/brand.mjs';

// Type scale, taken from ixean.tech. Sizes in px at 100% zoom.
export const TYPE = [
  { id: 'display', label: 'Display', family: 'display', face: 'Anta', size: 80, line: 0.92, weight: 400, tracking: '-0.04em', use: 'One per page or slide: the main statement. Never for paragraphs.' },
  { id: 'heading', label: 'Heading', family: 'sans', face: 'Geist', size: 40, line: 1.05, weight: 500, tracking: '-0.025em', use: 'Section titles' },
  { id: 'subheading', label: 'Subheading', family: 'sans', face: 'Geist', size: 22, line: 1.2, weight: 500, tracking: '-0.018em', use: 'Card and paragraph titles' },
  { id: 'body', label: 'Body', family: 'sans', face: 'Geist', size: 16, line: 1.5, weight: 400, tracking: '0.01em', use: 'Running text. Keep lines under 70 characters.' },
  { id: 'label', label: 'Label', family: 'mono', face: 'IBM Plex Mono', size: 12, line: 1.2, weight: 500, tracking: '0.0625em', upper: true, use: 'Eyebrows, buttons, captions, data. Always uppercase.' },
];

// Opacity steps of the theme foreground. Contrast figures in docs/brand-guidelines.md are measured on these.
export const ALPHA = { muted: 0.74, faint: 0.62, lineStrong: 0.22, line: 0.1, surface: 0.04 };

function typographyCss() {
  const vars = TYPE.map((t) => {
    const family = `var(--ixean-font-${t.family})`;
    return (
      `  --ixean-type-${t.id}: ${t.weight} ${t.size}px/${t.line} ${family};\n` +
      `  --ixean-type-${t.id}-tracking: ${t.tracking};`
    );
  }).join('\n');
  const classes = TYPE.map(
    (t) =>
      `.ixean-${t.id} { font: var(--ixean-type-${t.id}); letter-spacing: var(--ixean-type-${t.id}-tracking);${t.upper ? ' text-transform: uppercase;' : ''} }`,
  ).join('\n');
  return (
    `/* IXEAN typography, matching ixean.tech. Load Anta (400), Geist (400, 500) and IBM Plex Mono (500) yourself:\n` +
    `   npm install @fontsource/anta @fontsource/geist @fontsource/ibm-plex-mono, or Google Fonts. */\n` +
    `:root {\n  --ixean-font-display: ${FONTS.display};\n  --ixean-font-sans: ${FONTS.sans};\n  --ixean-font-mono: ${FONTS.mono};\n${vars}\n}\n\n${classes}\n`
  );
}

// W3C Design Tokens format.
function typographyJson() {
  const font = { $type: 'fontFamily', display: { $value: ['Anta', 'Geist', 'Arial', 'sans-serif'] }, sans: { $value: ['Geist', 'Inter', 'Arial', 'sans-serif'] }, mono: { $value: ['IBM Plex Mono', 'ui-monospace', 'monospace'] } };
  const type = { $type: 'typography' };
  for (const t of TYPE) {
    type[t.id] = {
      $value: { fontFamily: `{font.${t.family}}`, fontWeight: t.weight, fontSize: `${t.size}px`, lineHeight: t.line, letterSpacing: t.tracking },
      $description: t.use,
    };
  }
  return `${JSON.stringify({ font, type }, null, 2)}\n`;
}

function themeBlock({ bg, fg, accent, rgb }, scheme) {
  return (
    `  --ixean-bg: ${bg};\n  --ixean-text: ${fg};\n  --ixean-accent: ${accent};\n` +
    `  --ixean-text-muted: rgba(${rgb}, ${ALPHA.muted});\n  --ixean-text-faint: rgba(${rgb}, ${ALPHA.faint});\n` +
    `  --ixean-line: rgba(${rgb}, ${ALPHA.line});\n  --ixean-line-strong: rgba(${rgb}, ${ALPHA.lineStrong});\n` +
    `  --ixean-surface: rgba(${rgb}, ${ALPHA.surface});\n  --ixean-on-accent: ${scheme === 'dark' ? COLORS.obsidian : COLORS.white};\n  color-scheme: ${scheme};\n`
  );
}

function themeCss() {
  return (
    `/* IXEAN UI theme. Dark is the default; add data-ixean-theme="light" to any element for the light theme.\n` +
    `   Electric cyan is the accent on dark and deep cyan on light: never swap them. */\n` +
    `:root, [data-ixean-theme="dark"] {\n${themeBlock(THEMES.dark, 'dark')}}\n\n` +
    `[data-ixean-theme="light"] {\n${themeBlock(THEMES.light, 'light')}}\n`
  );
}

function themeJson() {
  const theme = {};
  for (const [id, t] of Object.entries(THEMES)) {
    theme[id] = {
      $type: 'color',
      bg: { $value: t.bg },
      text: { $value: t.fg },
      accent: { $value: t.accent },
      'text-muted': { $value: `rgba(${t.rgb}, ${ALPHA.muted})` },
      'text-faint': { $value: `rgba(${t.rgb}, ${ALPHA.faint})` },
      line: { $value: `rgba(${t.rgb}, ${ALPHA.line})` },
      'line-strong': { $value: `rgba(${t.rgb}, ${ALPHA.lineStrong})` },
      surface: { $value: `rgba(${t.rgb}, ${ALPHA.surface})` },
      'on-accent': { $value: id === 'dark' ? COLORS.obsidian : COLORS.white },
    };
  }
  return `${JSON.stringify({ theme }, null, 2)}\n`;
}

export async function buildTokens() {
  const files = {
    'typography/typography.css': typographyCss(),
    'typography/typography.tokens.json': typographyJson(),
    'ui/theme.css': themeCss(),
    'ui/theme.tokens.json': themeJson(),
  };
  for (const [name, data] of Object.entries(files)) writeOut(join(ASSETS, name), data);
  return Object.keys(files).length;
}
