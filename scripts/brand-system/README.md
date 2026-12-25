# Brand-system build

`build.mjs` generates everything that sits on top of the logo files: the visual guidelines, the circuit pattern, typography and UI tokens, and the templates. It reads the logo SVGs in `assets/logo/svg/`, `assets/logo/trace-report.json`, the PNGs in `assets/logo/png/` and `assets/web/`, and the poster frames in `assets/motion/poster/`, so run the other builds first. It never reads or changes the masters.

## Run

From the repository root:

```bash
cd scripts/brand-system && npm install && cd ../..
node scripts/brand-system/build.mjs            # every step
node scripts/brand-system/build.mjs patterns   # one step: patterns, tokens, templates, guidelines
node scripts/brand-system/verify.mjs
```

A full run takes about ten seconds. `guidelines` embeds the template previews, so it always runs `templates` too.

## Prerequisites

- Node 20 or later.
- Playwright's Chromium (the lockfile pins Playwright 1.63.0).

Anta, Geist, and IBM Plex Mono come from the `@fontsource` npm packages and are embedded at render time, so the fonts do not need to be installed.

## Outputs

| Folder | Contents |
| --- | --- |
| `assets/guidelines/` | `ixean-brand-guidelines.pdf` (A4 landscape) and `pages/*.png`, one image per page, used by `docs/brand-guidelines.md` |
| `assets/patterns/` | Seamless circuit tiles and trace rules as SVG, 3840x2160 backgrounds as PNG, each for dark and light |
| `assets/typography/` | `typography.css` and `typography.tokens.json` |
| `assets/ui/` | `theme.css` and `theme.tokens.json`: dark and light UI themes |
| `assets/templates/` | Social frames (PNG), business card (PDF and previews), email signature (HTML), slide deck (PPTX), letterhead (DOCX, A4 and US Letter) |

## Where to change things

| To change | Edit |
| --- | --- |
| Colours, font stacks, company name and website, the renderer | `lib/brand.mjs` |
| The circuit pattern routes, line weight, opacity | `lib/circuit.mjs` |
| Voice and messaging page | `lib/voice.mjs` |
| Type scale and theme opacity steps | `steps/tokens.mjs` |
| A template | `steps/templates.mjs` |
| A guidelines page, or the guidelines version number | `steps/guidelines.mjs` |

## What verify checks

- Every SVG, CSS, JSON, and HTML output uses only the four brand colours.
- Every PNG named with a size has that size.
- The guidelines PDF has one page per page image, and the business card PDF has two pages.
- Every text token reaches 4.5:1 on its theme background.

## Limits

- PDF, PPTX, and DOCX files carry a creation time, so they are not byte-identical between runs. Their content is.
- The business card PDF is RGB. Ghostscript is not part of this build; ask the printer to convert it, or convert it with their profile.
- The PPTX and DOCX files name Anta, Geist, and IBM Plex Mono but do not embed them. Without the fonts installed, Office substitutes a system font.
