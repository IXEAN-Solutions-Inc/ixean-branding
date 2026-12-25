# Which logo file to use

You do not need a GitHub account. Click any file on GitHub, then click the download button (↓) at the top right of the file view.

To get everything at once, download [ixean-brand-kit.zip](https://github.com/IXEAN-Solutions-Inc/ixean-branding/releases/latest/download/ixean-brand-kit.zip). The release page also holds the large video files for editors.

## Pick the right colour

- Dark background (obsidian, black, dark photo area): use a file named `on-dark`.
- Light background (white, light grey): use a file named `on-light`.
- `color` files have a cyan tagline. `mono` files are one colour only.

## By tool

| You are working in | Static logo | Animated logo |
| --- | --- | --- |
| Canva | SVG from `assets/logo/svg/`, or PNG from `assets/logo/png/` | MP4 from `assets/motion/video/`. For a transparent overlay, use a GIF or WebP from `assets/motion/gif/` or `assets/motion/webp/`: Canva turns video transparency black. |
| PowerPoint | SVG (Microsoft 365 / 2019 and later), otherwise PNG | MP4 from `assets/motion/video/` |
| Google Slides | PNG (Slides does not accept SVG) | GIF from `assets/motion/gif/`, or upload the MP4 to Google Drive and insert it from there |
| Keynote | PDF from `assets/logo/print/` (`-rgb.pdf`) or PNG | MP4, or the ProRes MOV from the release for transparency |
| Premiere, After Effects, Final Cut, DaVinci | PNG or SVG | ProRes 4444 `.mov` from the release: it keeps transparency |
| CapCut | PNG | MP4. Transparent video is unreliable in CapCut; test before relying on it. |
| Email signature | PNG at 512 px, or the 320 px PNG in `assets/web/` | GIF (keep it short; some mail apps show only the first frame) |
| Word, Google Docs | PNG at 1024 px | — |

## Templates

Everything is in `assets/templates/`. Replace the text in [square brackets]. For slides, letterhead, and business cards, install IBM Plex Sans and IBM Plex Mono first (free from Google Fonts); without them the text falls back to a system font.

| You need | File | Notes |
| --- | --- | --- |
| A presentation | `slides/ixean-presentation-template.pptx` | Five layouts: Title, Section, Content light, Content dark, Closing. Opens in PowerPoint and Keynote. For Google Slides, upload it to Drive and open it there. |
| A letter | `letterhead/ixean-letterhead-a4.docx` or `-letter.docx` | Logo in the header at 55 mm. Fill in the footer line once and save your own copy. |
| Business cards | `business-card/ixean-business-card-85x55mm-bleed3mm-rgb.pdf` | 85 × 55 mm with 3 mm bleed, front and back. It is RGB: ask the printer to convert to CMYK. Open in Illustrator or Affinity to set the name and details. |
| An email signature | `email-signature/ixean-email-signature.html` | Follow the three steps in the comment at the top of the file. The logo image must be hosted on the website first. |
| A social post or story | `social/ixean-post-square-1080x1080-*.png`, `ixean-post-portrait-1080x1350-*.png`, `ixean-story-1080x1920-*.png` | Brand background with the logo already placed. Add your text or image above the line. Dark and light. |
| A video title card | `social/ixean-title-card-1920x1080-*.png` | Background for a title or end slate in a video editor. |
| A video-call background | `social/ixean-video-call-background-1920x1080-*.png` | For Zoom, Teams, and Meet. The logo is top right, clear of your head. Your own preview may show it mirrored; other people see it the right way round. |
| A plain brand background | `../patterns/ixean-circuit-background-on-*-3840x2160.png` | The circuit pattern with no logo. |

## Social media

| Placement | File in `assets/social/` |
| --- | --- |
| Profile picture (any network) | `avatar-1024-dark.png` or `avatar-1024-light.png` |
| Link preview image for a website | `og-image-1200x630-dark.png` or `-light.png` |
| LinkedIn page cover | `linkedin-cover-1512x256.png` |
| Facebook page cover | `facebook-cover-851x315.jpg` |
| X (Twitter) header | `x-header-1500x500.png` |
| YouTube channel banner | `youtube-banner-2560x1440.png` |
| Reels, TikTok, Shorts intro | `assets/motion/video/ixean-ignition-on-dark-1080x1920-60.mp4` |
| Square feed post intro | `assets/motion/video/ixean-ignition-on-dark-1080x1080-60.mp4` |

## Print vendors

Send the CMYK PDF from `assets/logo/print/` (`-cmyk.pdf`). If the vendor asks for EPS, send the `-cmyk.eps` file. If they ask for a Pantone colour, tell them none has been specified yet; do not let them guess one.

For print, the logo must be at least 50 mm wide with the tagline, or 25 mm without it. See [brand-guidelines.md](brand-guidelines.md) for clear space and the full list of rules.

## The animations

| Name | What it does | Length | Use it for |
| --- | --- | --- | --- |
| Ignition | Rings light up, circuit traces run to the centre, the name and tagline appear | 5 s | Opening a video, presentation, or event screen |
| Formation | Four rings fly in and lock into the vertical logo | 4.1 s | Opening, when a vertical layout fits better |
| Dispersal | The logo lifts apart and fades out | 3.4 s | Closing a video or presentation |
| Loaders: circuit, rotor, handshake, progress | Short seamless loops | 1.2–3.7 s | Loading screens in apps and websites |

Watch them all live at https://ixean-logo-motion.pages.dev
