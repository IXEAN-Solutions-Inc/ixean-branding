# Source photographs

Product and field photographs copied from the public website, [ixean.tech](https://www.ixean.tech), at the largest size the site serves. They are inputs to `scripts/brand-system/` (deck, datasheets, social kit, guidelines) and are always rendered in monochrome by `lib/kit.mjs`.

Replace a file here with a higher-resolution original when one is available: keep the file name and rebuild. The widest file is 2534 px and most are 1000 to 1280 px, which is enough for screens and A4 documents but not for large-format print.

| File | Shows |
| --- | --- |
| `lawin-studio.webp` | Lawin, studio, front view |
| `lawin-aerial-town.webp`, `lawin-aerial-detection.webp`, `lawin-thermal-tracking.webp` | Lawin onboard camera views |
| `lawin-swarm-field.webp` | Two Lawin drones in flight |
| `lawin-urban.webp`, `lawin-solar.webp` | Lawin Urban and Lawin Solar application views |
| `uwak-studio.webp`, `uwak-with-remote.webp` | Uwak, studio |
| `keris-studio.webp`, `keris-render.webp` | Keris, studio and render |
| `mata-detection.webp`, `landas-plots.webp` | Mata detection view and Landas test plots |
| `lawin-field-low.webp` | Lawin flying low over open land |
| `team-bench.webp`, `team-field.webp` | IXEAN engineers, from the company and careers pages |
| `workshop-solder.webp`, `workshop-talk.webp` | "Build Your Drones" workshop, from the newsroom |

`source/industries.json` holds the copy of the four industry pages, taken from `src/data/industries.ts` in the ixean-website repository.

The Google Gemini sparkle near the lower right corner was removed from `lawin-studio.webp`, `uwak-studio.webp`, and `uwak-with-remote.webp`. They are saved as lossless WebP so that every pixel outside that spot stays the same as the website copy. If you replace one of them, check the same corner of the new file with the contrast raised.
