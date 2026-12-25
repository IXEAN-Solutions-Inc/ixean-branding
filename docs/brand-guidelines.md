# IXEAN brand guidelines

How to use the IXEAN logo, colours, typography, circuit pattern, voice, and motion. The rules apply to every file in `assets/`.

The same guidelines as a PDF for vendors and partners: [ixean-brand-guidelines.pdf](../assets/guidelines/ixean-brand-guidelines.pdf).

## The system on one page

![Logo, colour, type, devices, photography, and pattern on one page](../assets/guidelines/pages/glance.png)

One mark, four colours, three typefaces, five graphic devices, and monochrome photography. Everything IXEAN publishes is built from these parts. An outside review of what works and what is still open is in [brand-review.md](brand-review.md).

## The lockups

![The five IXEAN lockups on light and dark backgrounds](../assets/guidelines/pages/lockups.png)

| Lockup | Files | Use it when |
| --- | --- | --- |
| Horizontal | `ixean-horizontal-*` | Default. Website headers, documents, slides, banners. |
| Horizontal, no tagline | `ixean-horizontal-no-tagline-*` | The horizontal lockup is too small for the tagline to read. |
| Vertical | `ixean-vertical-*` | Square or tall spaces: posters, title slides, merchandise. |
| Vertical, no tagline | `ixean-vertical-no-tagline-*` | The vertical lockup is too small for the tagline to read. |
| Mark | `ixean-mark-*` | Avatars, app icons, favicons, watermarks, and loaders. |

## Colour variants

![The four colour variants of the horizontal lockup](../assets/guidelines/pages/variants.png)

| Variant | Artwork | Tagline | Place it on |
| --- | --- | --- | --- |
| `color-on-light` | Obsidian `#121212` | Deep cyan `#1B5F6F` | White or a light, plain background |
| `mono-on-light` | Obsidian | Obsidian | Light backgrounds where one colour is required (fax, stamps, one-colour print) |
| `color-on-dark` | White `#F4F6F8` | Electric cyan `#00CFEF` | Obsidian or a dark, plain background |
| `mono-on-dark` | White | White | Dark backgrounds where one colour is required (embossing, etching, single-colour reverse print) |

Lockups without a tagline and the mark have only `on-light` (obsidian) and `on-dark` (white).

Electric cyan is for dark backgrounds only. Deep cyan is for light backgrounds only. Swapping them makes the tagline fail contrast.


## Clear space

![Clear space of 1R around the logo, and each lockup at its minimum print size](../assets/guidelines/pages/clear-space.png)

The unit of clear space is **R**, the outer diameter of one ring in the mark.

Keep at least **1R** of empty space on every side of the logo. Nothing goes inside that space: no text, no edge of the page, no other logo, no busy photo detail.

The print PDFs and the JPG files already include 1R of space. The SVG, PNG, and EPS files are cropped tight to the artwork, so add the space yourself in layout.

## Minimum size

Below these sizes the tagline or the ring holes stop reading. Switch to the next lockup down instead of shrinking further.

| Lockup | Screen, width | Print, width |
| --- | --- | --- |
| Horizontal | 240 px | 50 mm |
| Horizontal, no tagline | 120 px | 25 mm |
| Vertical | 160 px | 35 mm |
| Vertical, no tagline | 80 px | 18 mm |
| Mark | 16 px tall (favicon only), 24 px tall elsewhere | 6 mm tall |

At these sizes the tagline letters are about 6 px tall on screen and 1.5 mm tall in print.

## Do not

![Eight examples of logo misuse](../assets/guidelines/pages/misuse.png)

- Stretch, squash, rotate, or skew the logo. Scale it proportionally only.
- Redraw, re-space, or retype the wordmark or tagline. Always use the supplied files.
- Change the colours, add gradients, or use colours other than the four brand colours.
- Add shadows, outlines, glows, or bevels. The motion files already contain the approved glow.
- Rearrange the mark, wordmark, and tagline into a new layout.
- Place the logo on a busy photo or a background with low contrast. Use a plain area or a solid brand colour behind it.
- Put electric cyan on a light background or deep cyan on a dark one.
- Crop any part of the logo.

## Colour

![The four brand colours and their contrast ratios](../assets/guidelines/pages/colour.png)

Use only the four brand colours. For secondary text, borders, and surfaces, use the text colour at lower opacity instead of a new grey. The steps are in [`assets/ui/theme.css`](../assets/ui/theme.css).

Contrast ratios (WCAG 2.2), text colour on background colour:

| Text | On obsidian | On white | On electric cyan | On deep cyan |
| --- | --- | --- | --- | --- |
| Obsidian | — | 17.2:1 AAA | 9.9:1 AAA | 2.5:1 fail |
| White | 17.2:1 AAA | — | 1.7:1 fail | 6.6:1 AA |
| Electric cyan | 9.9:1 AAA | 1.7:1 fail | — | 3.8:1 large text only |
| Deep cyan | 2.5:1 fail | 6.6:1 AA | 3.8:1 large text only | — |

AA needs 4.5:1 for body text and 3:1 for large text (24 px, or 19 px bold) and graphics. AAA needs 7:1.

- On a filled electric cyan button, use obsidian text. White text fails.
- On a filled deep cyan button, use white text. Obsidian text fails.
- Muted text (74% opacity) measures 9.7:1 on obsidian and 7.7:1 on white. Faint text (62%) measures 7.0:1 and 5.0:1. Do not go below 62% for text.

The full colour specification, with CMYK, is in [`assets/colors/colors.md`](../assets/colors/colors.md).

## Typography

![The IXEAN type scale in Anta, Geist, and IBM Plex Mono](../assets/guidelines/pages/typography.png)

The typefaces and sizes are the ones [ixean.tech](https://www.ixean.tech) uses.

| Style | Font | Size | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display | Anta 400 | 80 px | 0.92 | -0.04em | One per page or slide: the main statement. Never for paragraphs. |
| Heading | Geist 500 | 40 px | 1.05 | -0.025em | Section titles |
| Subheading | Geist 500 | 22 px | 1.2 | -0.018em | Card and paragraph titles |
| Body | Geist 400 | 16 px | 1.5 | 0.01em | Running text, lines under 70 characters |
| Label | IBM Plex Mono 500 | 12 px | 1.2 | 0.0625em | Eyebrows, buttons, captions, data. Always uppercase. |

- All three families are free under the SIL Open Font License. Get them from Google Fonts, or from the `@fontsource/anta`, `@fontsource/geist`, and `@fontsource/ibm-plex-mono` npm packages.
- Anta has one weight. Do not set it below 32 px or in paragraphs.
- The wordmark and tagline are artwork. Never type "IXEAN" or "AUTONOMOUS SYSTEMS" in Anta, or in any font, to stand in for the logo.
- Where the fonts cannot load (email, shared Office files without the fonts), fall back to Inter or Arial, as the website does.

Tokens: [`assets/typography/`](../assets/typography/typography.css).

## Graphic devices

![The five graphic devices and the circuit pattern](../assets/guidelines/pages/devices.png)

The same devices as ixean.tech. They come from the mark: its ring nodes, its straight traces, and its 45-degree corners. Use them as drawn; do not invent new ones.

| Device | Use | Rule |
| --- | --- | --- |
| Node and trace | Opens every label and section | Accent colour, hairline weight, ring on the left |
| Cut-corner tag | The one call to action in a layout | Accent fill, 45-degree cut at bottom right, mono uppercase text |
| Two-tone headline | Headlines with two clauses | Key clause at full strength, the rest at 62% opacity. Never a second colour |
| Numbered rows | Specifications and lists | Number, mono label, value, hairline between rows |
| Frame brackets | On photographs | Four corner brackets and a mono caption, electric cyan only |

For developers and designers building new layouts, the devices are HTML and CSS in `scripts/brand-system/lib/kit.mjs`.

## The circuit pattern

![The circuit pattern on dark and light, and the trace rule](../assets/guidelines/pages/pattern.png)

A supporting texture built from the logic of the mark: ring nodes, straight traces, and 45-degree bends. It is not the logo and never replaces it. Files: [`assets/patterns/`](../assets/patterns/).

- Use it as a quiet background on slides, social frames, event screens, and packaging.
- Lines are the text colour at 16% opacity, with one accent node per tile. Do not raise the opacity until the pattern competes with content.
- Scale it freely, but keep the lines hairline: 1 to 2 px on screen.
- Keep it out of the logo's clear space. End the pattern at a straight edge before the logo, as the social frames do.
- Do not put body text on top of a dense area.
- Do not redraw it with rounded corners or angles other than 45 and 90 degrees.
- The trace rule (`ixean-trace-rule-*.svg`) is a divider in the same style: node, trace, one 45-degree step.

## Photography

![Studio, field, and night treatments, and a colour photograph marked as not allowed](../assets/guidelines/pages/photography.png)

Every photograph is shown in black and white. The only colour on a photograph is electric cyan, added as frame brackets or a caption. This keeps the palette at four colours even when the source is a thermal or detection view.

- **Studio:** the product whole, on a light ground. Never crop into the airframe.
- **Field:** what the drone sees, in monochrome, with brackets.
- **Night:** darkened to about half brightness when text sits on top.
- Use real hardware and real camera views. Avoid stock drone imagery, colour grading, and renders passed off as photographs.
- The current photographs come from ixean.tech and are at most 2,534 px wide: enough for screens and A4, not for large print. See [brand-review.md](brand-review.md#6-photography-is-the-weakest-asset).

## Products

![The three tiers of product names and the proposed product lockups](../assets/guidelines/pages/products.png)

| Tier | Names |
| --- | --- |
| Platforms (the drones) | Lawin, Uwak, Keris |
| Software (SIAS, Swarm Integrated Autonomous Systems) | Mata ("eye"), Landas ("pathway"), Diwa ("mind") |
| Applications | Lawin Urban, Lawin Solar |

- In text, write the company name once, then the product name alone: "IXEAN Lawin", then "Lawin".
- Capitalise product names. Never set them in all capitals or in Anta. Write IXEAN and SIAS in capitals.
- **Product lockups (proposed, not yet approved):** the mark, a hairline, and the name outlined from Geist Medium, in [`assets/products/`](../assets/products/). For product pages, datasheets, and hardware labels. The master logo's clear-space rule applies.

## Voice

![Voice principles with examples from the website](../assets/guidelines/pages/voice.png)

This section is a draft until IXEAN approves it. The principles describe how the home page of ixean.tech is written, and every "write" example is quoted from it.

- **Lead with the outcome.** Open with what happens in the field. Explain how it works second.
- **Give the number.** Range, frame rate, size. A figure does more than an adjective.
- **One reason, one clause.** Add the cause after a comma or "so", in the same sentence.
- **Plain and short.** Everyday verbs, short sentences. No buzzwords, no exclamation marks.

| Write | Avoid |
| --- | --- |
| Drone swarms that keep flying when the signal is jammed. | Next-generation resilient swarm technology. |
| The AI runs on the drone. Jam the signal and the mission carries on. | Our edge-native architecture ensures mission continuity. |
| Object detection and tracking that runs on an ordinary CPU, so it fits on small drones. | State-of-the-art computer vision, optimised for efficiency. |
| Wide-area ISR swarm · up to 8 km radius | Unmatched long-range performance |

Write IXEAN and SIAS in capitals. Write product names as the website does: Lawin, Uwak, Keris, Mata, Landas, Diwa.

## Motion

![End frames of the Ignition and Formation animations and a loader](../assets/guidelines/pages/motion.png)

- Ignition and Formation end on the static logo. Do not cut either video before its end frame.
- Use the reveal (Ignition) to open a video or presentation and the outro (Dispersal) to close it. Use each one once per piece.
- Loaders loop forever. Show them only while something is loading, and remove them when it finishes. A loop that runs longer than 5 seconds next to other content must have a way to stop (WCAG 2.2.2).
- On websites and apps, respect the reduced-motion setting: show the static logo instead. The animated SVG files do this automatically.
- An animation must not flash more than three times in a second (WCAG 2.3.1). The supplied videos pass an automated brightness check; re-check any edit that adds flashes or fast cuts.

## Layouts and templates

![Twelve slides of the company deck](../assets/guidelines/pages/layouts-deck.png)

![Two datasheets and four social posts](../assets/guidelines/pages/layouts-print.png)

![Previews of the business card, social frame, and email signature templates](../assets/guidelines/pages/applications.png)

The company deck, datasheets, and social kit are finished pieces built from the devices above, with the copy and photographs of ixean.tech.

Start from a template in [`assets/templates/`](../assets/templates/) instead of building from scratch. The list, with which file to use where, is in [for-marketing.md](for-marketing.md#templates).
