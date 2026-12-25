# Asset requirements checklist

Every deliverable that the [asset standards](asset-standards.md) call for, and whether this repository has it. Last checked 2026-12-25.

✅ done · ⚠️ done with a limit · ⬜ open

## Static logo

| Requirement | Status | Where |
| --- | --- | --- |
| SVG for every lockup and colour variant, tight `viewBox`, text as outlines | ✅ 14 files. Traced from each master PNG; every lockup differs from its PNG by under 0.34% of pixels, all on anti-aliased edges. | `assets/logo/svg/` |
| Vector PDF, RGB | ✅ with 1R clear space | `assets/logo/print/*-rgb.pdf` |
| Vector PDF, CMYK, print-ready | ⚠️ Marked PDF/X-3 by Ghostscript using its generic SWOP profile. Not checked with a preflight tool. Ask the printer for their profile before a large run. | `assets/logo/print/*-cmyk.pdf` |
| EPS, CMYK | ⚠️ Vector. Bounding box is tight, so add clear space in layout. | `assets/logo/print/*-cmyk.eps` |
| Transparent PNG at 512, 1024, 2048, 4096 px | ✅ rendered from the vectors, not enlarged from the masters | `assets/logo/png/` |
| JPG on a solid brand background | ✅ colour variants, 2048 px | `assets/logo/jpg/` |
| Mono (one-colour) PNG and vector files | ✅ PNG, SVG, PDF, EPS. JPG and web sets carry the colour variants only. | `assets/logo/` |
| Native Adobe Illustrator `.ai` file | ⬜ No Illustrator on the build machine. The PDFs open and edit in Illustrator. | — |

## Colour

| Requirement | Status | Where |
| --- | --- | --- |
| HEX and RGB | ✅ | `assets/colors/colors.md` |
| CMYK with the ICC profile named | ⚠️ Approximate, from Ghostscript's generic SWOP profile. Confirm with the printer's profile and a printed proof. | `assets/colors/colors.md` |
| Pantone spot colours | ⬜ Must be matched against a physical Pantone guide. Not guessed. | — |
| Design tokens: CSS, SCSS, JSON (W3C format), Tailwind | ✅ | `assets/colors/` |
| Adobe swatch file | ✅ `.ase`, RGB. Not yet opened in an Adobe app to confirm. | `assets/colors/palette.ase` |

## Brand system

| Requirement | Status | Where |
| --- | --- | --- |
| Contrast ratio for every colour pairing | ✅ computed with the WCAG 2.2 formula and re-checked by `scripts/brand-system/verify.mjs` | [brand-guidelines.md](brand-guidelines.md#colour) |
| Typeface and type scale | ✅ Anta, Geist, and IBM Plex Mono with the sizes ixean.tech uses, five styles, as CSS and W3C tokens | `assets/typography/` |
| UI theme tokens, dark and light | ✅ built only from the four colours and opacity steps; every text token passes AA | `assets/ui/` |
| Supporting graphic: circuit pattern | ✅ seamless SVG tiles, 3840×2160 backgrounds, trace rule, dark and light | `assets/patterns/` |
| Voice and messaging | ⚠️ Draft. Four principles with examples quoted from the ixean.tech home page. Not yet approved by IXEAN. No positioning statement or boilerplate. | [brand-guidelines.md](brand-guidelines.md#voice) |
| Website follows the four-colour rule | ⬜ ixean.tech also uses `#08788E`, a grey `rgb(88 96 102)`, lifted surfaces, and status colours that are not in the palette. Either add them to the palette or change the site. Needs a decision from IXEAN. | — |
| Graphic devices | ✅ five devices from ixean.tech, defined in the guidelines and built as reusable HTML and CSS | `scripts/brand-system/lib/kit.mjs` |
| Photography style | ✅ monochrome with cyan frame brackets. ⚠️ Source photographs are copied from ixean.tech, at most 2,534 px wide. A shoot is needed for print. | [brand-guidelines.md](brand-guidelines.md#photography) |
| Product naming and lockups | ⚠️ Naming rules written. Lockups for nine names are proposed, not approved by IXEAN. | `assets/products/` |
| Brand review | ✅ twelve findings with proposals. Most need a decision from IXEAN. | [brand-review.md](brand-review.md) |
| Iconography | ✅ thirty 24 px line icons as SVG, plus a sprite | `assets/icons/` |
| Diagrams | ⚠️ Six, dark and light. Drawn from the descriptions on ixean.tech, not yet checked by an engineer. SVG text needs IBM Plex Mono installed. | `assets/diagrams/` |
| Operator interface | ⚠️ Concept with sample data. Warning, alert, and success colours are still not defined, so status uses shape and word. See the review, item 5. | `assets/interface/` |

## Templates

| Requirement | Status | Where |
| --- | --- | --- |
| Company deck, 16 slides | ⚠️ PDF and PPTX with website copy and photographs. PPTX text is editable over a background image per slide. Checked in LibreOffice with the brand fonts installed, not yet in PowerPoint, Keynote, or Google Slides. | `assets/templates/slides/` |
| Datasheets: Lawin, Uwak, Keris, SIAS software | ✅ one A4 page each, PDF, RGB | `assets/templates/datasheets/` |
| Social kit: product, statement, and number posts, story, banners | ✅ 15 images | `assets/templates/social/` |
| Short product decks: Lawin, Uwak, Keris, 5 slides each | ⚠️ PDF and PPTX, same limits as the company deck | `assets/templates/slides/` |
| Sales and press: capability statement, brochure, four industry sheets, Lawin Urban and Lawin Solar datasheets, case study, press fact sheet | ⚠️ Registration numbers, past projects, phone, address, and biographies are placeholders | `assets/templates/sales/` |
| Word documents: proposal, quotation, technical report, user manual, quick-start guide | ⚠️ Checked in LibreOffice only. Engineering must write the safety and flying sections. | `assets/templates/documents/` |
| Post templates: news, event, workshop, hiring, quote | ✅ PPTX and PNG | `assets/templates/campaign/` |
| Events: roll-up, backdrop, posters, table signs, badges, certificates | ⚠️ RGB, real size with bleed. Photographs are too small for the banner and posters and are marked for replacement. Sizes not confirmed with a supplier. | `assets/templates/events/` |
| Merchandise | ⚠️ Placement concepts, plus a print-size sticker sheet. No Pantone matches. | `assets/merchandise/` |
| Hardware labels and packaging | ⚠️ Proposed. Uses the unapproved lockups. Ratings, sizes, and safety wording must come from engineering. | `assets/hardware/` |
| Product videos: Lawin, Uwak, explainer | ⚠️ 1920×1080 and 1080×1920, silent. Footage is enlarged from 720p. | `assets/video/` |
| Keris video | ⬜ Storyboard only. There is no flight footage. | `assets/video/` |
| Blank slide template | ⚠️ PPTX with five layouts. Rendered and checked in LibreOffice only, not yet opened in PowerPoint, Keynote, or Google Slides. Fonts are named, not embedded. | `assets/templates/slides/` |
| Letterhead, A4 and US Letter | ⚠️ DOCX. Checked in LibreOffice only. The address and phone are placeholders. | `assets/templates/letterhead/` |
| Business card, 85×55 mm, 3 mm bleed | ⚠️ Vector PDF in RGB, not CMYK. No Pantone. Proof with the printer. | `assets/templates/business-card/` |
| Email signature | ⚠️ Table-based HTML. Not yet tested in Outlook, Gmail, or Apple Mail. The logo loads from `www.ixean.tech/brand/`; that path was confirmed on the preview host only. | `assets/templates/email-signature/` |
| Social frames: square, portrait, story, title card, video-call background | ✅ dark and light, logo with at least 1R clear space | `assets/templates/social/` |

## Web

| Requirement | Status | Where |
| --- | --- | --- |
| Optimized logo files: SVG, WebP, AVIF, PNG at 320, 640, 1280 px | ✅ | `assets/web/` |
| `favicon.ico` (16, 32, 48) and `icon.svg` with dark-mode colours | ✅ | `assets/app-icons/` |
| `apple-touch-icon.png` 180 | ✅ | `assets/app-icons/` |
| Manifest icons 192 and 512 plus a maskable 512 | ✅ with an example `site.webmanifest` | `assets/app-icons/` |
| Open Graph image 1200×630 | ✅ dark and light | `assets/social/` |

## Apps

| Requirement | Status | Where |
| --- | --- | --- |
| iOS app icon 1024, opaque, plus background and foreground layers for Icon Composer | ✅ dark only | `assets/app-icons/ios-1024*.png` |
| Android adaptive icon: foreground, background, monochrome, 108 dp, 66 dp safe zone | ✅ SVG and VectorDrawable | `assets/app-icons/android/` |
| Google Play icon 512, opaque, under 1 MB | ✅ 15 KB | `assets/app-icons/play-store-512.png` |
| Light-theme app icons | ⬜ Not needed unless an app ships a light icon | — |

## Social

| Requirement | Status | Where |
| --- | --- | --- |
| Profile avatar 1024, circle-safe | ✅ dark and light | `assets/social/` |
| LinkedIn cover 1512×256 | ✅ The tagline is about 9 px tall here: readable, but small. | `assets/social/` |
| Facebook cover 851×315, under 100 KB | ✅ 20 KB | `assets/social/` |
| X header 1500×500 | ✅ | `assets/social/` |
| YouTube banner 2560×1440, logo in the safe area | ✅ | `assets/social/` |

## Motion

| Requirement | Status | Where |
| --- | --- | --- |
| MP4 H.264 High, yuv420p, fast start, 1920×1080 60 fps: reveal, assemble, outro | ✅ dark and light background. 8-bit video decodes obsidian as 17,17,17 instead of 18,18,18; the difference is not visible. | `assets/motion/video/` |
| MP4 square 1080×1080 and vertical 1080×1920 for social | ✅ reveal, logo inside the 5% safe area | `assets/motion/video/` |
| MP4 4K 3840×2160 60 fps | ✅ reveal | release download |
| ProRes 4444 MOV with transparency for video editors | ✅ 1080p 30 fps for all three, 4K 30 fps for the reveal | release download |
| 4K PNG sequence with transparency | ✅ reveal, on-dark art | release download |
| WebM VP9 with transparency for websites | ✅ all animations and loaders | `assets/motion/alpha/` |
| HEVC with transparency for Safari | ⬜ Only Apple's encoder on macOS can make it. Build on a Mac with `hevc_videotoolbox -alpha_quality 0.75 -tag:v hvc1`. | — |
| Loaders as seamless MP4 and WebM loops | ✅ 4 loaders, first frame equals the frame after the last | `assets/motion/video/`, `assets/motion/alpha/` |
| GIF for Google Slides, email, chat | ✅ reveal and loaders, all under 200 KB | `assets/motion/gif/` |
| Animated WebP with transparency | ✅ reveal and loaders | `assets/motion/webp/` |
| Animated SVG for web and apps, reduced-motion fallback built in | ⚠️ Reveal and 3 loaders. The progress loader is drawn by JavaScript and has no SVG version; use its WebM or MP4. | `assets/motion/svg/` |
| Poster frame for every video | ✅ end frame; first frame for loaders | `assets/motion/poster/` |
| Lottie JSON / dotLottie for native apps | ⬜ Needs the animation rebuilt in After Effects with Bodymovin or a Lottie editor. No direct export exists from the showcase. | — |
| Section transition (scanline wipe) as video | ⬜ Its frames include showcase UI text ("01 Presentation") and a panel, not only the logo. Needs a logo-only version in the showcase before export. | — |
| Flash safety (WCAG 2.3.1) | ⚠️ Every MP4 passes a frame-by-frame proxy: whole-frame mean luminance never swings by 0.10 or more, and the largest single-frame step is 0.055. The proxy is not a certified analysis; run PEAT or a Harding test before broadcast use. | `scripts/motion/verify.mjs` |
| Reduced-motion fallback | ✅ animated SVGs fall back to the static logo; poster frames for video | `assets/motion/svg/`, `assets/motion/poster/` |

## Guidance

| Requirement | Status | Where |
| --- | --- | --- |
| Clear space, minimum sizes, misuse rules | ✅ | [brand-guidelines.md](brand-guidelines.md) |
| Which file to use in which tool | ✅ | [for-marketing.md](for-marketing.md) |
| Sizes, tokens, and code snippets for developers | ✅ | [for-developers.md](for-developers.md) |
| Guidelines as a PDF for vendors | ✅ A4 landscape, 11 pages, vector logos, fonts embedded. Minimum sizes are true to scale when printed at 100%. | `assets/guidelines/ixean-brand-guidelines.pdf` |
| Usage terms for third parties (who may use the logo, and how to ask) | ⬜ The repository is public but has no licence or trademark notice. Needs a decision from IXEAN. | — |
