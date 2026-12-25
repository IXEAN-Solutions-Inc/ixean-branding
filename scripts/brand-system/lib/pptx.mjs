// Editable PowerPoint from HTML. Each page's artwork becomes a background image and every [data-t] element an
// editable text box, placed from the layout measured in the browser.
import PptxGenJS from 'pptxgenjs';
import { COLORS, rgbOf } from './brand.mjs';

// Runs in the page: every [data-t] element as a text box with its box, type style, and coloured runs.
export function measure() {
  const parse = (colour) => colour.match(/[\d.]+/g).map(Number);
  return [...document.querySelectorAll('[data-theme]')].map((section) => {
    const origin = section.getBoundingClientRect();
    const boxes = [...section.querySelectorAll('[data-t]')].map((element) => {
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      const runs = [];
      const walk = (node, colour) => {
        for (const child of node.childNodes) {
          if (child.nodeType === 3) {
            if (child.textContent) runs.push({ text: child.textContent, colour });
          } else if (child.nodeName === 'BR') runs.push({ br: true });
          else walk(child, parse(getComputedStyle(child).color));
        }
      };
      walk(element, parse(style.color));
      const size = parseFloat(style.fontSize);
      return {
        x: box.left - origin.left,
        y: box.top - origin.top,
        w: box.width,
        h: box.height,
        font: style.fontFamily.split(',')[0].replace(/['"]/g, '').trim(),
        size,
        weight: Number(style.fontWeight),
        lineHeight: style.lineHeight === 'normal' ? 1.2 : parseFloat(style.lineHeight) / size,
        spacing: style.letterSpacing === 'normal' ? 0 : parseFloat(style.letterSpacing),
        upper: style.textTransform === 'uppercase',
        align: style.textAlign === 'center' ? 'center' : 'left',
        runs,
      };
    });
    return { theme: section.dataset.theme, boxes };
  });
}

const toHex = (channels) => channels.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('').toUpperCase();

// PowerPoint has no per-run opacity worth relying on, so a translucent colour is blended onto the slide background.
function solid([r, g, b, a = 1], background) {
  const base = rgbOf(background);
  return toHex([r, g, b].map((value, index) => value * a + base[index] * (1 - a)));
}

// `inch` is the width of one CSS pixel in inches; `w` and `h` are the page size in pixels.
export async function writePptx(layout, backgrounds, { w, h, inchPerPx, title }) {
  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: 'IXEAN', width: w * inchPerPx, height: h * inchPerPx });
  pptx.layout = 'IXEAN';
  pptx.title = title;
  pptx.company = 'IXEAN Solutions Inc.';
  const inch = (px) => px * inchPerPx;
  const point = (px) => px * inchPerPx * 72;
  layout.forEach((item, index) => {
    const page = pptx.addSlide();
    const background = item.theme === 'dark' ? COLORS.obsidian : COLORS.white;
    page.background = { color: background.slice(1) };
    page.addImage({ data: `image/png;base64,${backgrounds[index].toString('base64')}`, x: 0, y: 0, w: w * inchPerPx, h: h * inchPerPx });
    for (const box of item.boxes) {
      const parts = box.runs.map((run) =>
        run.br
          ? { text: '', options: { breakLine: true } }
          : { text: box.upper ? run.text.toUpperCase() : run.text, options: { color: solid(run.colour, background) } },
      );
      // A little extra width keeps PowerPoint from wrapping a line one word earlier than the browser did.
      const slack = Math.min(box.w * 0.04, 24);
      const centred = box.align === 'center';
      page.addText(parts, {
        x: inch(box.x - (centred ? slack : 0)),
        y: inch(box.y),
        w: inch(box.w + slack * (centred ? 2 : 1)),
        h: inch(box.h),
        margin: 0,
        valign: 'top',
        align: box.align,
        // The static font files name the 500 weight as its own family ("Geist Medium").
        fontFace: box.weight === 500 ? `${box.font} Medium` : box.font,
        fontSize: Number(point(box.size).toFixed(1)),
        bold: box.weight >= 600,
        charSpacing: Number(point(box.spacing).toFixed(2)),
        // Exact line pitch in points, so lines land where the browser put them.
        lineSpacing: Number(point(box.size * box.lineHeight).toFixed(1)),
        fit: 'none',
        wrap: true,
      });
    }
  });
  return pptx.write({ outputType: 'nodebuffer' });
}
