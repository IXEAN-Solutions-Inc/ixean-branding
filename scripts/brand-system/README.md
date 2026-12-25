# Brand-system build

`build.mjs` generates everything that sits on top of the logo files: the visual guidelines, the circuit pattern, typography and UI tokens, product lockups, the company deck, datasheets, the social kit, and the stationery templates. It reads the logo SVGs in `assets/logo/svg/`, `assets/logo/trace-report.json`, the PNGs in `assets/logo/png/` and `assets/web/`, and the poster frames in `assets/motion/poster/`, so run the other builds first. It never reads or changes the masters.

## Run

From the repository root:

```bash
cd scripts/brand-system && npm install && cd ../..
node scripts/brand-system/build.mjs            # every step
node scripts/brand-system/build.mjs patterns   # one step: patterns, tokens, products, templates, deck, datasheets, social,
                                               # sales, graphics, campaign, events, objects, interface, documents, video, guidelines
node scripts/brand-system/verify.mjs
```

A full run takes about three minutes, most of it `video`. Steps can run at the same time in separate processes. `IXEAN_FILM=keris node build.mjs video` renders one film. `documents` needs LibreOffice and `pdftoppm`; `video` needs `ffmpeg`.

The newer steps publish through `lib/publish.mjs`, which writes a PDF at real size, previews, an editable PPTX where useful, and a `manifest.json` for each folder. The website's `/brand-kit` page reads those manifests: after a rebuild, run `node scripts/sync-brand-kit.mjs ../ixean-branding` in the ixean-website repository. `guidelines` embeds previews of the other outputs, so it always runs `templates`, `deck`, `datasheets`, and `social` too.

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
| `assets/products/` | Proposed product lockups as SVG (name outlined, no font needed) and PNG, dark and light |
| `assets/templates/slides/` | `ixean-company-deck.pdf`, `.pptx`, and one PNG per slide; the blank `ixean-presentation-template.pptx` |
| `assets/templates/datasheets/` | One A4 PDF and a preview PNG for Lawin, Uwak, Keris, and the SIAS software |
| `assets/templates/social/` | Finished posts, story, and banners; blank frames |
| `assets/templates/` (rest) | Business card (PDF and previews), email signature (HTML), letterhead (DOCX, A4 and US Letter) |

## Where to change things

| To change | Edit |
| --- | --- |
| Colours, font stacks, company name and website, the renderer | `lib/brand.mjs` |
| The circuit pattern routes, line weight, opacity | `lib/circuit.mjs` |
| Voice and messaging page | `lib/voice.mjs` |
| Type scale and theme opacity steps | `steps/tokens.mjs` |
| Product and company copy (quoted from ixean.tech) | `lib/content.mjs` |
| A graphic device: label marker, tag, rows, photograph treatment, frame brackets | `lib/kit.mjs` |
| A diagram | `lib/diagrams.mjs` |
| A photograph | replace the file in `source/imagery/` (see its README) |
| A slide | `steps/deck.mjs` |
| A datasheet, a post or banner, a product lockup | `steps/datasheets.mjs`, `steps/social.mjs`, `steps/products.mjs` |
| Stationery and blank frames | `steps/templates.mjs` |
| A guidelines page, or the guidelines version number | `steps/guidelines.mjs` |

## What verify checks

- Every SVG, CSS, JSON, and HTML output uses only the four brand colours.
- Every PNG named with a size has that size.
- The guidelines PDF has one page per page image, the deck PDF one page per slide image, each datasheet one page, and the business card PDF two pages.
- Every text token reaches 4.5:1 on its theme background.

## How the deck becomes a PowerPoint file

`steps/deck.mjs` writes each slide once, as HTML. Every text element carries a `data-t` attribute. The build renders the slide without its text as a background image, measures each `data-t` element in the browser (position, size, font, colour), and places an editable text box at the same spot in the PPTX. To make text on a new slide editable, give its element `data-t`.

## Limits

- In the company deck PPTX, photographs and graphics are one background image per slide, so they cannot be moved in PowerPoint. Change them in `steps/deck.mjs` and rebuild.
- The 500 weight is named "Geist Medium" and "IBM Plex Mono Medium" in the PPTX, which matches the static font files from Google Fonts.

- PDF, PPTX, and DOCX files carry a creation time, so they are not byte-identical between runs. Their content is.
- The business card PDF is RGB. Ghostscript is not part of this build; ask the printer to convert it, or convert it with their profile.
- The PPTX and DOCX files name Anta, Geist, and IBM Plex Mono but do not embed them. Without the fonts installed, Office substitutes a system font.
