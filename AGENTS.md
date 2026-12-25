# AGENTS.md

IXEAN logo masters, a single-file animated logo showcase, and the generated brand assets built from both: logo files, motion, guidelines, tokens, the circuit pattern, and templates. Read `README.md` first for the colour table and the file layout, then `docs/asset-requirements.md` for what is done and what is open.

## Scope

- `*.png` and `IXEAN LOGOTYPES.psd` are the brand masters. Treat them as read-only. Never re-export, resize, recolour, or overwrite them.
- `motion/ixean-logo-motion.html` is the showcase and the only file normally edited. It is the source of truth: no template or generator for it is kept in the repo.
- `motion/ixean-paths.json` holds the traced vector paths. Change it only when the logo artwork itself changes (see "Regenerating the paths" in `docs/motion-showcase.md`).
- `assets/**` is generated. Never edit a generated file by hand: change the script under `scripts/` and rebuild (see `scripts/README.md`). Each build script deletes only its own temp folders; never `rm -rf` a shared folder such as `assets/` or `assets/motion/`.
- `dist/` is gitignored and holds the release-only video masters. Publish them with `docs/releasing.md`.

This folder is the public repository https://github.com/IXEAN-Solutions-Inc/ixean-branding. The PSD is stored with Git LFS. Commit before a large rewrite.

## Brand rules

- Use only the four brand colours: obsidian `#121212`, white `#F4F6F8`, electric cyan `#00CFEF`, deep cyan `#1B5F6F`. Electric cyan belongs on dark backgrounds and deep cyan on light ones.
- Never redraw, restyle, re-space, or substitute a font for the mark, wordmark, or tagline. Every animation must end on a frame identical to the matching PNG lockup.
- Render logo paths with `fill-rule="evenodd"`. Without it the ring holes and letter counters fill in solid.
- Softer tones (muted text, borders, surfaces) are the theme's text colour at an opacity step from `scripts/brand-system/steps/tokens.mjs`. Never add a fifth colour. Text never goes below 62% opacity.
- Typography matches ixean.tech: Anta (one display headline per page), Geist (headings and text), IBM Plex Mono (uppercase labels). If the website changes its typefaces, change `scripts/brand-system/lib/brand.mjs` and `steps/tokens.mjs` to match. Never typeset "IXEAN" or the tagline as live text in place of the logo.
- The circuit pattern (`scripts/brand-system/lib/circuit.mjs`) is supporting texture, not a logo. Keep it out of the logo's 1R clear space, and end it at a straight edge instead of cutting a hole around the logo.
- Photographs are always monochrome (`photo()` in `scripts/brand-system/lib/kit.mjs`). The only colour on a photograph is electric cyan, as frame brackets or a caption. Show a studio photograph whole: never crop into the airframe.
- Use the five graphic devices in `lib/kit.mjs` (node-and-trace label, cut-corner tag, two-tone headline, numbered rows, frame brackets). Do not add a sixth without asking.
- Product and company copy lives in `scripts/brand-system/lib/content.mjs` and is quoted from ixean.tech. Do not write new claims, numbers, or product descriptions there: the website changes first.
- The product lockups in `assets/products/` are proposed, not approved. Keep them labelled that way until the user says otherwise.
- Mark every missing detail with `ph()` or `phBox()` from `lib/kit.mjs`: [square brackets] in the accent colour. Never fill a gap with an invented name, number, client, rating, or safety instruction.
- Do not use studio shots from the website's videos. They carry an image tool's watermark (see `scripts/brand-system/source/footage/README.md`).
- Do not invent positioning, taglines, or tone-of-voice copy. In `scripts/brand-system/lib/voice.mjs` every "write" example is a verbatim quote from ixean.tech; keep it that way.

## How the showcase is built

- Plain JavaScript with the Web Animations API, inline SVG, inline CSS. No libraries and no build step. Keep it that way so the file opens offline and deploys as one file.
- Path data is inlined in the `PATHS` constant. `MARK`, `RINGS`, `BUS`, and `ROUTES` describe the brandmark geometry in the traced `viewBox="0 0 2822 1440"` coordinates: ring centres, the centre bar, and the centre-line routes used for masks and signal packets.
- Draw-on uses an SVG mask of thick centre-line strokes (`MASK_TRACE_W`, `MASK_RING_R`, `MASK_RING_W`) over the real filled path. Do not replace this with outline stroking: the final frame would no longer match the logo.
- Each demo is an `<article class="card" data-stage="...">` built by a function in `BUILDERS`. `data-replay` and `data-fullscreen` buttons are wired by stage. Replay must cancel the stage's running animations before starting again so animations never stack.
- Colours come only from CSS custom properties set on `:root[data-theme][data-logo]`:
  - logo: `--lf` fill, `--la` accent, `--lc` packet core, `--lp` pulse on a solid mark, `--le` fill edge, `--gk` glow strength
  - page: `--bg`, `--surface`, `--text`, `--muted`, `--line`, and similar
  Never put a hex colour in JavaScript or in animation keyframes. A colour change runs as an opacity fade between layers, so the theme toggle restyles running animations without restarting them.
- Loader panels carry fixed `.lp.dark` / `.lp.light` scopes and follow only the colour/mono toggle. The light hero (`.stage.hero`) always stays light.
- Respect `prefers-reduced-motion` through the `REDUCED` constant: show end states with a fade, and cancel idle loops.
- Theme and logo choices persist in `localStorage` (`ixean-theme`, `ixean-logo`). Keep every storage access inside `try/catch`.

## Verifying a change

There are no automated tests. Verify in a real browser with `npx -y chrome-devtools-axi`:

1. Open the file through a `file:///` URL and confirm the console has no errors.
2. Check all four combinations: dark/light theme with colour/mono logo.
3. Freeze animations to check specific frames:
   `document.getAnimations().forEach(a => { a.pause(); a.currentTime = T })`.
   Loader L4 runs on `requestAnimationFrame` and does not freeze this way.
4. Compare the Ignition end state (about 4.4 s) against the matching PNG. Ring holes and letter counters must be open, with no unrevealed slivers.
5. Resize to 375 px wide and confirm `document.documentElement.scrollWidth` is 375.
6. Click Replay several times and confirm the stage's animation count does not grow.

Report what was checked by eye and what was measured. Do not call a frame "pixel-identical" without a pixel diff.

## Changing the brand system

Guidelines, tokens, pattern, and templates come from `scripts/brand-system/` (see its README). After a change:

1. Run `node scripts/brand-system/build.mjs` and `node scripts/brand-system/verify.mjs`.
2. Read every changed PNG in `assets/guidelines/pages/` and `assets/templates/` (slides, datasheets, social) by eye. Check for clipped logos, overflowing grids, and pattern lines entering a logo's clear space.
3. For the PPTX and DOCX, install the brand fonts first if you can (convert the `@fontsource` woff2 files to TTF in `~/.fonts`), then convert to PDF with `soffice --headless --convert-to pdf` and look at the pages. A valid zip is not proof that the file renders.
4. If a page was added or removed, update the image links in `docs/brand-guidelines.md`.

## Deploying

Deploy only when asked. The live site is public at https://ixean-logo-motion.pages.dev (Cloudflare Pages project `ixean-logo-motion`), and every deploy is visible immediately. Use the command in `docs/deploying.md`. It renames the HTML to `index.html` and adds the `X-Robots-Tag: noindex` header, and both steps are required.

Read the API token and account ID from environment variables. Never write either into a file, a command saved to disk, or chat output. If a token turns up in a file or a log, tell the user so they can revoke and replace it.

## Known weak spots

- Ignition: the expo-out ease puts most of the trace travel before 1.0 s, so the signal packets slow down before the bloom.
- Formation: the fly-in lands by about 0.6 s and reads short.
- Mid-animation frames can show a small seam where a trace meets a ring. End frames are exact.
- The nav hover demo has no tap handler, so touch screens never trigger it.
- At 375 px the lockup is about 230 px wide and the tagline is very small.
