// Ready-to-use templates: social frames, business card, email signature, slide deck, letterhead.
// Text in square brackets is a placeholder for the person using the template.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AlignmentType, Document, Footer, Header, ImageRun, LineRuleType, Packer, Paragraph, TextRun } from 'docx';
import PptxGenJS from 'pptxgenjs';
import { ASSETS, COLORS, COMPANY, FONTS, THEMES, fontFaceCss, logo, logoTag, pngPath, writeOut } from '../lib/brand.mjs';
import { LINE_OPACITY, fieldSvg } from '../lib/circuit.mjs';

const DIR = join(ASSETS, 'templates');
const hex = (colour) => colour.slice(1);

const doc = (body, css = '') =>
  `<!doctype html><html lang="en"><meta charset="utf-8"><style>${fontFaceCss()}html,body{margin:0;padding:0}svg{display:block}${css}</style>${body}</html>`;

// ---------- Social frames ----------

// The logo sits in a solid band with at least 1R of clear space; the rest of the frame is free for content.
const FRAMES = [
  { name: 'post-square', width: 1080, height: 1080, logoWidth: 300, corner: 'bottom-left' },
  { name: 'post-portrait', width: 1080, height: 1350, logoWidth: 300, corner: 'bottom-left' },
  { name: 'story', width: 1080, height: 1920, logoWidth: 340, corner: 'bottom-center', inset: 270 },
  { name: 'title-card', width: 1920, height: 1080, logoWidth: 380, corner: 'bottom-left' },
  { name: 'video-call-background', width: 1920, height: 1080, logoWidth: 300, corner: 'top-right' },
];

function frameHtml(frame, theme) {
  const key = `horizontal-no-tagline-on-${theme}`;
  const art = logo(key);
  const { bg, rgb } = THEMES[theme];
  const scale = frame.logoWidth / art.w;
  const logoHeight = art.h * scale;
  const margin = Math.max(art.R * scale, frame.width * 0.06);
  const inset = frame.inset ?? margin;
  // The logo sits in a solid band across the frame, so the pattern never enters its clear space.
  const band = Math.round(logoHeight + inset + margin);
  const top = frame.corner === 'top-right';
  const left = { 'bottom-left': margin, 'bottom-center': (frame.width - frame.logoWidth) / 2, 'top-right': frame.width - margin - frame.logoWidth }[frame.corner];
  const logoTop = top ? inset : frame.height - inset - logoHeight;
  const bandY = top ? 0 : frame.height - band;
  const edge = top ? band : bandY;
  const cover =
    `<rect x="0" y="${bandY}" width="${frame.width}" height="${band}" fill="${bg}"/>` +
    `<path d="M0 ${edge}H${frame.width}" stroke="rgb(${rgb})" stroke-opacity="${LINE_OPACITY}" stroke-width="2"/>`;
  return doc(
    `<body style="width:${frame.width}px;height:${frame.height}px;position:relative;overflow:hidden">` +
      fieldSvg(theme, frame.width, frame.height, { scale: 1.5, extra: cover }) +
      `<div style="position:absolute;left:${left}px;top:${logoTop}px">${logoTag(key, { width: frame.logoWidth })}</div></body>`,
  );
}

async function buildSocial(ctx) {
  let count = 0;
  for (const frame of FRAMES) {
    for (const theme of ['dark', 'light']) {
      const png = await ctx.renderer.png(frameHtml(frame, theme), frame.width, frame.height);
      writeOut(join(DIR, 'social', `ixean-${frame.name}-${frame.width}x${frame.height}-${theme}.png`), png);
      if (frame.name === 'post-square' && theme === 'dark') ctx.previews.social = png;
      count += 1;
    }
  }
  return count;
}

// ---------- Business card ----------

const CARD = { width: 85, height: 55, bleed: 3 };
const BAND = 17; // mm of pattern along the bottom of the front, bleed included

function cardHtml() {
  const pageW = CARD.width + 2 * CARD.bleed;
  const pageH = CARD.height + 2 * CARD.bleed;
  const mm = 96 / 25.4;
  const css =
    `@page{size:${pageW}mm ${pageH}mm;margin:0}` +
    `.side{width:${pageW}mm;height:${pageH}mm;position:relative;overflow:hidden;page-break-after:always;box-sizing:border-box}` +
    // The pattern stays in a band along the bottom edge, closed by a hairline, clear of the logo.
    `.front{background:${COLORS.obsidian}}.front .field{position:absolute;left:0;right:0;bottom:0;height:${BAND}mm;overflow:hidden;border-top:0.2mm solid rgba(${THEMES.dark.rgb},${LINE_OPACITY})}` +
    `.front .logo{position:absolute;left:50%;top:${(CARD.bleed * 2 + CARD.height - BAND) / 2}mm;transform:translate(-50%,-50%)}` +
    `.back{background:${COLORS.white};color:${COLORS.obsidian};padding:${CARD.bleed + 7}mm;font-family:${FONTS.sans}}` +
    `.name{font-size:11pt;font-weight:500;letter-spacing:-0.018em;margin:0}` +
    `.role{font:500 6pt/1 ${FONTS.mono};letter-spacing:0.0625em;text-transform:uppercase;color:${COLORS.deepCyan};margin:1.6mm 0 0}` +
    `.lines{position:absolute;left:${CARD.bleed + 7}mm;bottom:${CARD.bleed + 7}mm;font-size:7.5pt;line-height:1.5;margin:0}` +
    `.mark{position:absolute;right:${CARD.bleed + 7}mm;top:${CARD.bleed + 7}mm}`;
  const field = fieldSvg('dark', Math.round(pageW * mm), Math.round(BAND * mm), { scale: 0.5, solid: false });
  return doc(
    `<body><div class="side front"><div class="field">${field}</div><div class="logo">${logoTag('horizontal-color-on-dark', { width: 52 * mm })}</div></div>` +
      `<div class="side back"><p class="name">[Full name]</p><p class="role">[Job title]</p>` +
      `<div class="mark">${logoTag('mark-on-light', { height: 11 * mm })}</div>` +
      `<p class="lines">[name]@${COMPANY.emailDomain}<br>[+00 000 000 0000]<br>${COMPANY.website}</p></div></body>`,
    css,
  );
}

async function buildCard(ctx) {
  const html = cardHtml();
  writeOut(join(DIR, 'business-card', 'ixean-business-card-85x55mm-bleed3mm-rgb.pdf'), await ctx.renderer.pdf(html));
  const mm = 96 / 25.4;
  const width = Math.round((CARD.width + 2 * CARD.bleed) * mm);
  const height = Math.round((CARD.height + 2 * CARD.bleed) * mm);
  const sides = await ctx.renderer.elements(html.replace('</style>', '.side{margin-bottom:8px}</style>'), '.side', { width, height: height * 2 + 16 }, 4);
  writeOut(join(DIR, 'business-card', 'ixean-business-card-front-preview.png'), sides[0].data);
  writeOut(join(DIR, 'business-card', 'ixean-business-card-back-preview.png'), sides[1].data);
  ctx.previews.cardFront = sides[0].data;
  ctx.previews.cardBack = sides[1].data;
  return 3;
}

// ---------- Email signature ----------

// Table layout and inline styles only: mail clients strip <style> blocks and web fonts.
// The solid light background keeps the obsidian logo readable when a client switches to dark mode.
// The website serves this file under /brand/, so the signature needs no extra hosting.
const SIGNATURE_LOGO = 'ixean-horizontal-no-tagline-on-light-1024w.png';
const MAIL_FONT = "Geist, Inter, Arial, sans-serif";

function signatureHtml(logoSrc) {
  return (
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.white}" style="background:${COLORS.white};border-collapse:collapse">` +
    `<tr><td style="padding:16px 20px 16px 20px;font-family:${MAIL_FONT};color:${COLORS.obsidian}">` +
    `<p style="margin:0;font-size:15px;line-height:20px;font-weight:bold">[Full name]</p>` +
    `<p style="margin:2px 0 0;font-size:12px;line-height:18px;letter-spacing:1px;text-transform:uppercase;color:${COLORS.deepCyan}">[Job title]</p>` +
    `<p style="margin:10px 0 14px;font-size:13px;line-height:19px">` +
    `<a href="mailto:[name]@${COMPANY.emailDomain}" style="color:${COLORS.obsidian};text-decoration:none">[name]@${COMPANY.emailDomain}</a><br>[phone]<br>` +
    `<a href="https://${COMPANY.website}" style="color:${COLORS.deepCyan};text-decoration:underline">${COMPANY.website}</a></p>` +
    `<img src="${logoSrc}" alt="IXEAN" width="140" height="44" style="display:block;border:0;width:140px;height:44px">` +
    `</td></tr></table>`
  );
}

async function buildSignature(ctx) {
  const hosted = `https://${COMPANY.website}/brand/${SIGNATURE_LOGO}`;
  const file =
    `<!doctype html>\n<html lang="en">\n<meta charset="utf-8">\n<title>IXEAN email signature</title>\n` +
    `<!-- 1. Replace every [placeholder].\n` +
    `     2. Open this file in a browser, select the signature, copy, and paste it into your mail app's signature box.\n` +
    `     The logo loads from ${COMPANY.website}/brand/. If it does not show, check that the file is still published there. -->\n` +
    `<body style="margin:24px">\n${signatureHtml(hosted)}\n</body>\n</html>\n`;
  writeOut(join(DIR, 'email-signature', 'ixean-email-signature.html'), file);
  const local = `data:image/png;base64,${readFileSync(pngPath(`ixean-${SIGNATURE_LOGO.replace('ixean-', '')}`)).toString('base64')}`;
  const preview = doc(`<body style="width:360px;background:${COLORS.white}">${signatureHtml(local)}</body>`);
  const png = await ctx.renderer.png(preview, 360, 190, { scale: 2 });
  writeOut(join(DIR, 'email-signature', 'ixean-email-signature-preview.png'), png);
  ctx.previews.signature = png;
  return 2;
}

// ---------- Slide deck ----------

const SLIDE = { width: 13.333, height: 7.5 };
const DISPLAY = 'Anta';
const SANS = 'Geist';
const MONO = 'IBM Plex Mono';

async function buildSlides(ctx) {
  // Pattern only inside `region` (px on a 1920 x 1080 slide), closed by a hairline, so it never meets the logo.
  const background = async (region, edge) => {
    const html = doc(
      `<body style="width:1920px;height:1080px;background:${COLORS.obsidian};position:relative;overflow:hidden">` +
        `<div style="position:absolute;left:${region.x}px;top:${region.y}px;width:${region.w}px;height:${region.h}px;overflow:hidden;${edge}:2px solid rgba(${THEMES.dark.rgb},${LINE_OPACITY})">` +
        `${fieldSvg('dark', region.w, region.h, { scale: 1.5 })}</div></body>`,
    );
    return `image/png;base64,${(await ctx.renderer.png(html, 1920, 1080)).toString('base64')}`;
  };
  const backgrounds = {
    title: await background({ x: 1200, y: 0, w: 720, h: 1080 }, 'border-left'),
    closing: await background({ x: 0, y: 0, w: 1920, h: 300 }, 'border-bottom'),
  };
  const image = (name) => `image/png;base64,${readFileSync(pngPath(name)).toString('base64')}`;
  const ratio = (key) => logo(key).h / logo(key).w;

  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: 'IXEAN_16x9', width: SLIDE.width, height: SLIDE.height });
  pptx.layout = 'IXEAN_16x9';
  pptx.title = 'IXEAN presentation template';
  pptx.company = 'IXEAN';
  pptx.theme = { headFontFace: SANS, bodyFontFace: SANS };

  const label = (theme) => ({ fontFace: MONO, fontSize: 10, charSpacing: 0.6, color: hex(THEMES[theme].accent), bold: false });
  const title = (theme, size) => ({ fontFace: SANS, fontSize: size, bold: false, color: hex(THEMES[theme].fg), charSpacing: -0.5, align: 'left', valign: 'top' });
  const footer = (theme) => {
    const key = `horizontal-no-tagline-on-${theme}`;
    const width = 1.5;
    return [
      { image: { data: image(`ixean-${key}-1024w.png`), x: 0.6, y: SLIDE.height - 0.5 - width * ratio(key), w: width, h: width * ratio(key) } },
      { line: { x: 0.6, y: SLIDE.height - 1.25, w: SLIDE.width - 1.2, h: 0, line: { color: hex(THEMES[theme].fg), width: 0.5, transparency: 85 } } },
    ];
  };

  pptx.defineSlideMaster({
    title: 'IXEAN_TITLE',
    background: { data: backgrounds.title },
    objects: [
      { image: { data: image('ixean-horizontal-color-on-dark-2048w.png'), x: 0.9, y: 1.2, w: 4.2, h: 4.2 * ratio('horizontal-color-on-dark') } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.9, y: 4.0, w: 6.8, h: 1.4, ...title('dark', 40), fontFace: DISPLAY }, text: '[Presentation title]' } },
      { placeholder: { options: { name: 'subtitle', type: 'body', x: 0.9, y: 5.5, w: 6.8, h: 0.5, valign: 'top', ...label('dark') }, text: '[PRESENTER · DATE]' } },
    ],
  });
  pptx.defineSlideMaster({
    title: 'IXEAN_SECTION',
    background: { color: hex(COLORS.obsidian) },
    objects: [
      ...footer('dark'),
      { placeholder: { options: { name: 'label', type: 'body', x: 0.6, y: 2.4, w: 9, h: 0.4, ...label('dark') }, text: '[01]' } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 2.9, w: 11, h: 1.6, ...title('dark', 54), fontFace: DISPLAY }, text: '[Section title]' } },
    ],
  });
  for (const theme of ['light', 'dark']) {
    pptx.defineSlideMaster({
      title: `IXEAN_CONTENT_${theme.toUpperCase()}`,
      background: { color: hex(THEMES[theme].bg) },
      objects: [
        ...footer(theme),
        { placeholder: { options: { name: 'label', type: 'body', x: 0.6, y: 0.55, w: 9, h: 0.3, ...label(theme) }, text: '[SECTION]' } },
        { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.9, w: 12.1, h: 0.9, ...title(theme, 30) }, text: '[Slide title]' } },
        {
          placeholder: {
            options: { name: 'body', type: 'body', x: 0.6, y: 2.0, w: 12.1, h: 3.9, valign: 'top', fontFace: SANS, fontSize: 18, color: hex(THEMES[theme].fg), paraSpaceAfter: 10 },
            text: '[Body text. One idea per slide.]',
          },
        },
      ],
      slideNumber: { x: SLIDE.width - 1.2, y: SLIDE.height - 0.85, w: 0.6, h: 0.3, align: 'right', fontFace: MONO, fontSize: 9, color: hex(THEMES[theme].fg) },
    });
  }
  pptx.defineSlideMaster({
    title: 'IXEAN_CLOSING',
    background: { data: backgrounds.closing },
    objects: [
      { image: { data: image('ixean-horizontal-color-on-dark-2048w.png'), x: 4.166, y: 3.1, w: 5, h: 5 * ratio('horizontal-color-on-dark') } },
      { placeholder: { options: { name: 'contact', type: 'body', x: 3.4, y: 5.6, w: 6.533, h: 0.5, align: 'center', ...label('dark') }, text: '[CONTACT · WEBSITE]' } },
    ],
  });

  const opener = pptx.addSlide({ masterName: 'IXEAN_TITLE' });
  opener.addText('[Presentation title]', { placeholder: 'title' });
  opener.addText('[PRESENTER · DATE]', { placeholder: 'subtitle' });
  const section = pptx.addSlide({ masterName: 'IXEAN_SECTION' });
  section.addText('[01]', { placeholder: 'label' });
  section.addText('[Section title]', { placeholder: 'title' });
  const bullets = pptx.addSlide({ masterName: 'IXEAN_CONTENT_LIGHT' });
  bullets.addText('HOW TO USE THIS TEMPLATE', { placeholder: 'label' });
  bullets.addText('Five layouts, two themes', { placeholder: 'title' });
  bullets.addText(
    [
      { text: 'Pick a layout from Home > Layout: Title, Section, Content light, Content dark, Closing.', options: { bullet: true } },
      { text: 'Install Anta, Geist, and IBM Plex Mono first (free from Google Fonts), or the text falls back to a system font.', options: { bullet: true } },
      { text: 'Use electric cyan only on dark slides and deep cyan only on light slides.', options: { bullet: true } },
      { text: 'Do not move, resize, or recolour the logo in the footer.', options: { bullet: true } },
    ],
    { placeholder: 'body' },
  );
  const dark = pptx.addSlide({ masterName: 'IXEAN_CONTENT_DARK' });
  dark.addText('[SECTION]', { placeholder: 'label' });
  dark.addText('[Slide title]', { placeholder: 'title' });
  dark.addText('[Body text. One idea per slide.]', { placeholder: 'body' });
  const closing = pptx.addSlide({ masterName: 'IXEAN_CLOSING' });
  closing.addText('[CONTACT · WEBSITE]', { placeholder: 'contact' });

  const data = await pptx.write({ outputType: 'nodebuffer' });
  writeOut(join(DIR, 'slides', 'ixean-presentation-template.pptx'), data);
  return 1;
}

// ---------- Letterhead ----------

const MM = 56.6929; // twentieths of a point per millimetre
const PAPER = { a4: { width: 210, height: 297 }, letter: { width: 215.9, height: 279.4 } };

async function buildLetterhead() {
  const key = 'horizontal-color-on-light';
  const logoWidthMm = 55;
  const logoPx = (logoWidthMm / 25.4) * 96;
  const art = logo(key);
  const run = (text, extra = {}) => new TextRun({ text, font: SANS, size: 21, color: hex(COLORS.obsidian), ...extra });
  const small = (text) => new TextRun({ text, font: MONO, size: 14, color: hex(COLORS.deepCyan), characterSpacing: 10 });
  let count = 0;
  for (const [name, paper] of Object.entries(PAPER)) {
    const document = new Document({
      creator: 'IXEAN',
      title: 'IXEAN letterhead',
      styles: { default: { document: { run: { font: SANS, size: 21, color: hex(COLORS.obsidian) }, paragraph: { spacing: { line: 320, lineRule: LineRuleType.AUTO, after: 160 } } } } },
      sections: [
        {
          properties: {
            page: {
              size: { width: Math.round(paper.width * MM), height: Math.round(paper.height * MM) },
              margin: { top: Math.round(50 * MM), bottom: Math.round(30 * MM), left: Math.round(25 * MM), right: Math.round(25 * MM), header: Math.round(15 * MM), footer: Math.round(12 * MM) },
            },
          },
          headers: {
            default: new Header({
              children: [
                new Paragraph({
                  spacing: { line: 240, lineRule: LineRuleType.AUTO, after: 0 },
                  children: [
                    new ImageRun({
                      type: 'png',
                      data: readFileSync(pngPath(`ixean-${key}-2048w.png`)),
                      transformation: { width: logoPx, height: (logoPx * art.h) / art.w },
                      altText: { title: 'IXEAN', description: 'IXEAN Autonomous Systems logo', name: 'IXEAN logo' },
                    }),
                  ],
                }),
              ],
            }),
          },
          footers: {
            default: new Footer({
              children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [small(`${COMPANY.legalName.toUpperCase()}  ·  [ADDRESS]  ·  [PHONE]  ·  ${COMPANY.website.toUpperCase()}`)] })],
            }),
          },
          children: [
            new Paragraph({ children: [run('[Date]')] }),
            new Paragraph({ children: [run('[Recipient name]'), run('[Recipient address]', { break: 1 })] }),
            new Paragraph({ spacing: { before: 400 }, children: [run('[Subject]', { bold: true })] }),
            new Paragraph({ children: [run('[Letter text. Set in Geist 10.5 pt. Install the font before editing, or Word substitutes another.]')] }),
            new Paragraph({ spacing: { before: 600 }, children: [run('[Sender name]'), run('[Job title]', { break: 1 })] }),
          ],
        },
      ],
    });
    writeOut(join(DIR, 'letterhead', `ixean-letterhead-${name}.docx`), await Packer.toBuffer(document));
    count += 1;
  }
  return count;
}

export async function buildTemplates(ctx) {
  return (await buildSocial(ctx)) + (await buildCard(ctx)) + (await buildSignature(ctx)) + (await buildSlides(ctx)) + (await buildLetterhead());
}
