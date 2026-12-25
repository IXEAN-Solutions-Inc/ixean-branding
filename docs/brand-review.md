# IXEAN brand review

An outside review of the brand as it stands on 2026-12-25: the logo masters, this repository, and ixean.tech. It lists what works, what does not, and what to do about each. Nothing here has been applied to the logo masters or the website. Each item needs a decision from IXEAN.

## Summary

The logo is good and the website is better than the brand kit was. The site already has a clear visual language (node-and-trace labels, cut-corner buttons, numbered rows, two-tone headlines, product photographs on light tiles). None of that was written down or available as files, so decks, datasheets, and posts had nothing to start from. Version 2.0 of the guidelines closes that gap. The remaining problems are decisions, not files: one descriptor for the company, the tagline's legibility, the palette the product UI needs, the photographs, and the voice outside the home page.

## What works

- **The mark.** It reads three ways at once: the letter X, a circuit with four nodes, and a quadcopter seen from above. It holds up in one colour and at 24 px.
- **The palette.** Obsidian, white, and one cyan hue is easy to keep consistent. Text contrast is high: 17.2:1 for body text in both themes.
- **The home-page copy.** "Drone swarms that keep flying when the signal is jammed" says what the product does, to whom it matters, in ten words. Most defence-technology sites do not manage this.
- **The product names.** Lawin, Uwak, Keris, Mata, Landas, and Diwa are short, pronounceable, and tied to where the company is from. Competitors use acronyms and model numbers.

## Problems and proposals

### 1. The company is described three different ways

| Where | Wording |
| --- | --- |
| Logo tagline | Autonomous Systems |
| Website hero | Physical AI and robotics |
| Legal name | IXEAN Solutions Inc. |

A reader meets all three on one page. **Proposal:** choose one descriptor and use it everywhere under the name. "Autonomous Systems" is already in the artwork and is the most accurate, so the simplest fix is to change the website line to match. If "Physical AI and robotics" is preferred, the tagline artwork has to be redrawn by the logo's designer.

### 2. The tagline is too small to read at normal sizes

The tagline is set in widely spaced capitals at roughly one fifth of the wordmark's height. Below 240 px wide it stops reading, which is why the guidelines already switch to the no-tagline lockup. On ixean.tech the header logo has no tagline at all. **Proposal:** treat the no-tagline horizontal lockup as the default, and the tagline lockup as the formal version for covers, signage, and documents. This matches what the website already does and needs no new artwork.

### 3. Anta is risky as the headline face

Anta has unusual lowercase forms (a, d, e, g). At one short line it looks distinctive. In a three-line headline it slows reading, and because it resembles the wordmark, people will be tempted to type "IXEAN" in it. **Proposal:** keep Anta to one headline of at most ten words per piece, as the site hero does, and use Geist for every other headline. The deck and posts in this repository follow that rule. A stricter option is to drop Anta and use Geist only.

### 4. Two different cyans are in use for light backgrounds

The palette says deep cyan `#1B5F6F` (6.6:1 on white). The website uses `#08788E` (4.7:1 on white, which only just passes AA for body text). **Proposal:** keep `#1B5F6F` and change the site, because the logo's tagline is drawn in it and it has more contrast.

### 5. The palette has no colours for a product interface

Four colours are right for marketing. They are not enough for an operator interface, which needs to show warning, danger, and success, and the source camera views already use red, purple, yellow, and green overlays. The website has added greys and status colours ad hoc. **Proposal:** keep the brand palette at four colours and define a separate interface palette for software only: a warning amber, an alert red, and a confirmation green, each checked for contrast on obsidian and for colour-blind separation. It should never appear in marketing. This is design work for whoever owns the operator interface (Diwa), and it has not been started here.

### 6. Photography is the weakest asset

- The largest photograph the site serves is 2,534 px wide and most are 1,000 to 1,280 px. That is too small for a trade-show banner or a magazine page.
- The set mixes studio photographs, a CAD render (Keris), and screenshots with burned-in overlays in five colours.
- There is no photograph of Keris as real hardware, of a swarm of more than two drones, of an operator, or of the team.

Version 2.0 works around this by showing every photograph in monochrome with cyan frame brackets, which makes the mixed set look deliberate. **Proposal:** commission one shoot. Shot list: each drone on a plain light ground from three angles at 6,000 px or more; each drone in the hand for scale; a swarm of four or more in flight; an operator with the control interface; the workshop. Deliver originals without overlays, and replace the files in `scripts/brand-system/source/imagery/`.

### 7. The detection imagery shows people on a residential street

Two of the camera views show people labelled "persons" by the detector on what looks like an ordinary street. For a defence buyer this demonstrates the product. For a city government, a journalist, or the public it reads as surveillance of civilians. **Proposal:** for public material, use detection views of vehicles, drones, or staged test subjects, and keep street views for briefings. This repository's layouts use the street view once (the Mata number post); change `steps/social.mjs` if IXEAN prefers not to.

### 8. The voice changes between pages

The home and product pages are plain and specific. The company page is not: "Using state-of-the-art Swarm Intelligence and AI, IXEAN turns individual drone units into coordinated swarms of autonomous agents". The vision statement ("consent-based power structures and market competition") reads as a political position, which is a legitimate choice but should be a deliberate one in buyer-facing material. **Proposal:** approve the four voice principles in the guidelines, then rewrite the company page to match. No rewrite was done here, because the rule in this repository is that copy comes from the website, not the other way round.

### 9. The platform names are not explained

The site explains that Mata means "eye", Landas "pathway", and Diwa "mind". It does not say what Lawin, Uwak, and Keris mean. The names are part of what makes the company distinctive, and half the story is missing. **Proposal:** add one line to each platform page, written by IXEAN.

### 10. Products have no visual identity of their own

Product names appear as plain text. A datasheet, a hardware label, or a partner's slide has nothing to place. **Proposal:** `assets/products/` now holds a proposed lockup for each product: the mark, a hairline, and the name outlined from Geist Medium. It uses nothing new, so it cannot drift from the master brand. It is marked "proposed" until IXEAN approves it.

### 11. Nobody is told who may use the logo

The repository is public and has no licence file or trademark notice. A partner or journalist cannot tell whether they may use the logo, and a bad actor is not told they may not. **Proposal:** add a short usage notice: who may use the logo without asking (press, partners named in a contract), what they may not do (alter it, imply endorsement), and an address for requests. Check whether "IXEAN" and the mark are registered with IPOPHL. This needs IXEAN's lawyer, not a designer.

### 12. Smaller points

- **Motion.** Ignition's signal packets slow down before the bloom, and Formation's fly-in is over in 0.6 s. Both are listed in `AGENTS.md` and were left alone by agreement.
- **Wordmark weight.** The mark's strokes look heavier than the wordmark's at small sizes. This is a judgement by eye, not a measurement, and any change belongs to the logo's designer.
- **Favicon.** Below 16 px the ring holes close. A simplified favicon mark would fix it, and is also a job for the logo's designer.
- **Pantone and CMYK.** No Pantone match exists, and the business card is RGB. Needed before any large print run.

## What was done about it in version 2.0

| Problem | Done here | Still open |
| --- | --- | --- |
| Site's visual language not written down | Five graphic devices defined and built as reusable code (`lib/kit.mjs`) | — |
| Templates were empty frames | 16-slide deck (PDF and PPTX), four datasheets, 15 finished posts and banners, all with website copy | Check the PPTX in PowerPoint and Keynote |
| Mixed photography | Monochrome rule with cyan brackets | A real shoot (item 6) |
| No product identity | Proposed lockups for nine names | Approval (item 10) |
| Items 1 to 5, 7 to 9, 11 | Written up here | Decisions from IXEAN |
