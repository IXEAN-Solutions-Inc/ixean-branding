// Word templates: proposal, quotation, technical report, user manual, and quick-start guide.
// Text in [square brackets], deep cyan and dotted underline, is a placeholder. Previews need LibreOffice.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, ImageRun, LevelFormat, Packer, PageBreak, PageNumber, Paragraph, ShadingType, Table, TableCell, TableOfContents, TableRow, TextRun, WidthType } from 'docx';
import { ASSETS, COLORS, COMPANY, logo, pngPath, writeOut } from '../lib/brand.mjs';
import { COMPANY_COPY, CONTACT, HEADLINES, PLATFORMS } from '../lib/content.mjs';
import { Manifest } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'templates', 'documents');
const MM = 56.6929;
const INK = COLORS.obsidian.slice(1);
const CYAN = COLORS.deepCyan.slice(1);
const SANS = 'Geist';
const MONO = 'IBM Plex Mono';
const WIDTH = Math.round(160 * MM);

// Splits "text [placeholder] text" into runs, so placeholders are always marked the same way.
const runs = (text, extra = {}) =>
  text.split(/(\[[^\]]+\])/).filter(Boolean).map((part) => new TextRun({ text: part, font: SANS, size: 21, color: INK, ...extra, ...(part.startsWith('[') ? { color: CYAN, underline: { type: 'dotted', color: CYAN } } : {}) }));
const P = (text, options = {}) => new Paragraph({ children: runs(text, options.run), spacing: { after: 160, line: 310 }, ...options.para });
const label = (text, para = {}) => new Paragraph({ children: runs(text.toUpperCase(), { font: MONO, size: 15, characterSpacing: 10, color: CYAN }), spacing: { after: 100 }, ...para });
const heading = (level) => (text) => {
  list += 1;
  return new Paragraph({ heading: level, children: [new TextRun(text)] });
};
const H1 = heading(HeadingLevel.HEADING_1);
const H2 = heading(HeadingLevel.HEADING_2);
const bullet = (text) => new Paragraph({ children: runs(text), numbering: { reference: 'dash', level: 0 }, spacing: { after: 90, line: 300 } });
// Numbering restarts at 01 after every heading.
let list = 0;
const step = (text) => new Paragraph({ children: runs(text), numbering: { reference: 'steps', level: 0, instance: list }, spacing: { after: 110, line: 300 } });
const breakPage = () => new Paragraph({ children: [new PageBreak()] });

const LINE = { style: BorderStyle.SINGLE, size: 4, color: INK };
const NONE = { style: BorderStyle.NONE, size: 0, color: 'auto' };
function table(rows, widths, { head = true, right = [] } = {}) {
  const total = widths.reduce((a, b) => a + b, 0);
  const cols = widths.map((x) => Math.round((x / total) * WIDTH));
  return new Table({
    width: { size: WIDTH, type: WidthType.DXA },
    columnWidths: cols,
    rows: rows.map((cells, r) =>
      new TableRow({
        tableHeader: head && r === 0,
        cantSplit: true,
        children: cells.map((text, c) =>
          new TableCell({
            width: { size: cols[c], type: WidthType.DXA },
            margins: { top: 90, bottom: 90, left: c ? 90 : 0, right: 90 },
            borders: { top: r === 0 ? NONE : { ...LINE, size: r === 1 && head ? 8 : 2 }, bottom: r === rows.length - 1 ? LINE : NONE, left: NONE, right: NONE },
            children: [new Paragraph({ alignment: right.includes(c) ? AlignmentType.RIGHT : AlignmentType.LEFT, children: head && r === 0 ? runs(text.toUpperCase(), { font: MONO, size: 15, characterSpacing: 10 }) : runs(text, { size: 20 }) })],
          }),
        ),
      }),
    ),
  });
}
const gap = (after = 200) => new Paragraph({ children: [], spacing: { after } });
const note = (text) => new Paragraph({ children: runs(text), shading: { type: ShadingType.CLEAR, fill: COLORS.white.slice(1), color: 'auto' }, border: { left: { style: BorderStyle.SINGLE, size: 18, color: CYAN, space: 10 } }, spacing: { before: 120, after: 200, line: 300 } });

const image = (key, widthMm) => {
  const art = logo(key);
  const width = (widthMm / 25.4) * 96;
  return new ImageRun({ type: 'png', data: readFileSync(pngPath(`ixean-${key}-2048w.png`)), transformation: { width, height: (width * art.h) / art.w }, altText: { title: 'IXEAN', description: 'IXEAN logo', name: 'IXEAN logo' } });
};

const cover = (kind, title, meta) => [
  new Paragraph({ children: [image('horizontal-color-on-light', 62)], spacing: { after: 2600 } }),
  label(kind),
  new Paragraph({ children: runs(title, { size: 72, characterSpacing: -30 }), spacing: { after: 1600, line: 760 } }),
  table(meta, [1, 3], { head: false }),
  breakPage(),
];

function word(title, children, { contents = false } = {}) {
  const headingStyle = (size, before, after) => ({ run: { font: SANS, size, color: INK, bold: false, characterSpacing: -8 }, paragraph: { spacing: { before, after }, keepNext: true } });
  return new Document({
    creator: 'IXEAN', title, features: { updateFields: contents },
    styles: { default: { document: { run: { font: SANS, size: 21, color: INK } }, heading1: headingStyle(40, 480, 200), heading2: headingStyle(27, 320, 120) } },
    numbering: {
      config: [
        { reference: 'dash', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 360 } }, run: { color: CYAN } } }] },
        { reference: 'steps', levels: [{ level: 0, format: LevelFormat.DECIMAL_ZERO, text: '%1', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 620, hanging: 620 } }, run: { font: MONO, size: 17, color: CYAN } } }] },
      ],
    },
    sections: [
      {
        properties: { titlePage: true, page: { size: { width: Math.round(210 * MM), height: Math.round(297 * MM) }, margin: { top: Math.round(32 * MM), bottom: Math.round(28 * MM), left: Math.round(25 * MM), right: Math.round(25 * MM), header: Math.round(13 * MM), footer: Math.round(12 * MM) } } },
        headers: { default: new Header({ children: [new Paragraph({ children: [image('horizontal-no-tagline-on-light', 26)] })] }), first: new Header({ children: [new Paragraph({ children: [] })] }) },
        footers: Object.fromEntries(['default', 'first'].map((k) => [k, new Footer({ children: [new Paragraph({ children: [...runs(`${COMPANY.legalName.toUpperCase()}  ·  ${CONTACT.web.toUpperCase()}  ·  `, { font: MONO, size: 14, characterSpacing: 10 }), new TextRun({ children: [PageNumber.CURRENT], font: MONO, size: 14, color: CYAN })] })] })])),
        children,
      },
    ],
  });
}
const toc = () => [label('Contents'), new TableOfContents('Contents', { hyperlink: true, headingStyleRange: '1-2' }), breakPage()];

const proposal = () =>
  word('IXEAN proposal', [
    ...cover('Proposal', '[Project title]', [['Prepared for', '[Client, contact name and role]'], ['Prepared by', '[Your name and role]'], ['Reference', '[Proposal no.]'], ['Date', '[Date]'], ['Valid until', '[Date]']]),
    H1('Summary'), P('[Two or three sentences: what the client needs, what we propose, and what it will let them do.]'),
    H1('The need'), P('[Describe the client’s situation in their words. Include the site, the operating conditions, and what they do today.]'),
    H1('What we propose'), P('[Name the system and the configuration.]'), P(HEADLINES.sias), P(COMPANY_COPY.what),
    H2('Systems and quantities'), table([['System', 'Purpose', 'Quantity'], ...PLATFORMS.map((p) => [p.name, p.kind, '[00]'])], [2, 5, 2], { right: [2] }), gap(80), P('[Delete the systems this proposal does not include.]'),
    H2('What is not included'), bullet('[Item the client might expect but will not receive]'), bullet('[Item]'),
    H1('Delivery'), table([['Stage', 'What happens', 'Date'], ['01', '[Site visit and configuration]', '[Date]'], ['02', '[Delivery and acceptance test]', '[Date]'], ['03', '[Operator training]', '[Date]'], ['04', '[Support period]', '[Dates]']], [1, 5, 2]),
    H1('Who you work with'), P(COMPANY_COPY.work), table([['Name', 'Role', 'Contact'], ['[Name]', '[Role]', '[Email and phone]'], ['[Name]', '[Role]', '[Email and phone]']], [3, 3, 4]),
    H1('Price and terms'), P('[Total price, currency, and tax. Attach the quotation for the breakdown.]'), bullet('Payment: [terms]'), bullet('Warranty: [terms]'), bullet('Permits: [who obtains flight and import permits]'),
    H1('Acceptance'), P('Signing below accepts this proposal and the terms above.'), gap(400), table([['For the client', 'For IXEAN Solutions Inc.'], ['[Name, role, signature, date]', '[Name, role, signature, date]']], [1, 1]),
  ]);

const quotation = () =>
  word('IXEAN quotation', [
    new Paragraph({ children: [image('horizontal-color-on-light', 55)], spacing: { after: 500 } }),
    new Paragraph({ children: runs('Quotation', { size: 56, characterSpacing: -20 }), spacing: { after: 300 } }),
    table([['Quotation no.', '[Number]'], ['Date', '[Date]'], ['Valid until', '[Date]'], ['Client', '[Company, contact, address, TIN]'], ['Prepared by', '[Name, email, phone]']], [1, 3], { head: false }), gap(300),
    table([['Item', 'Description', 'Qty', 'Unit price', 'Amount'], ...[1, 2, 3, 4].map((n) => [`0${n}`, '[Product or service, with model no.]', '[00]', '[0.00]', '[0.00]'])], [1, 5, 1, 2, 2], { right: [2, 3, 4] }), gap(160),
    table([['Subtotal', '[0.00]'], ['Tax, [rate]', '[0.00]'], ['Total, [currency]', '[0.00]']], [4, 1], { head: false, right: [1] }),
    H2('Terms'), bullet('Payment: [terms and bank details]'), bullet('Delivery: [time and place]'), bullet('Warranty: [terms]'),
    H2('Accepted by'), P('[Name, role, signature, date]'),
  ]);

const report = () =>
  word('IXEAN technical report', [
    ...cover('Technical report', '[Report title]', [['Report no.', '[Number and revision]'], ['Author', '[Names]'], ['Reviewed by', '[Name]'], ['Date', '[Date]'], ['Distribution', '[Internal, client, or public]']]),
    ...toc(),
    H1('Result'), P('[Start with the answer. State what was tested, the main number, and whether it met the requirement.]'),
    H1('What was tested'), table([['Item', 'Detail'], ['System', '[Product, serial no., software version]'], ['Site', '[Location, terrain, light]'], ['Weather', '[Wind, temperature, visibility]'], ['Date', '[Date and time]']], [1, 3]),
    H1('Method'), step('[First step]'), step('[Second step]'), step('[Third step]'),
    H1('Measurements'), table([['Measure', 'Requirement', 'Result', 'Pass'], ['[Name, unit]', '[Value]', '[Value]', '[Yes or no]'], ['[Name, unit]', '[Value]', '[Value]', '[Yes or no]'], ['[Name, unit]', '[Value]', '[Value]', '[Yes or no]']], [3, 2, 2, 1]),
    H1('Limits'), P('[What this test does not show: conditions not covered, sample size, and known errors.]'),
    H1('Next steps'), bullet('[Action, owner, date]'), bullet('[Action, owner, date]'),
  ], { contents: true });

const manual = () =>
  word('IXEAN user manual', [
    ...cover('User manual', '[Product name]', [['Model', '[Model no.]'], ['Software version', '[Version]'], ['Manual revision', '[Revision and date]'], ['Support', `${CONTACT.email} · [Phone]`]]),
    ...toc(),
    H1('Safety'), note('[Engineering must write and approve this section before the manual is issued.]'), bullet('[Propeller hazard and safe distance]'), bullet('[Battery handling, charging, and storage]'), bullet('[Flight limits: wind, rain, temperature]'), bullet('[Laws and permits the operator must follow]'),
    H1('What is in the box'), table([['Item', 'Quantity'], ['[Drone]', '[00]'], ['[Battery and charger]', '[00]'], ['[Operator device]', '[00]'], ['[Spare propellers]', '[00]']], [4, 1], { right: [1] }),
    H1('Parts of the drone'), P('[Labeled photo or drawing, with each part numbered.]'), table([['No.', 'Part', 'What it does'], ['01', '[Part]', '[Purpose]'], ['02', '[Part]', '[Purpose]'], ['03', '[Part]', '[Purpose]']], [1, 3, 5]),
    H1('Before each flight'), step('[Check the airframe and propellers]'), step('[Check battery charge]'), step('[Check the operator interface shows every drone]'),
    H1('Flying'), H2('Start a mission'), step('[Step]'), step('[Step]'), H2('During the mission'), P('[What the operator sees, and what each status means.]'), H2('End a mission'), step('[Step]'), step('[Step]'),
    H1('If something goes wrong'), table([['What you see', 'What to do'], ['[Drone stops responding]', '[Action]'], ['[Low battery warning]', '[Action]'], ['[Camera feed lost]', '[Action]']], [2, 3]),
    H1('Care and service'), table([['Task', 'How often'], ['[Inspect propellers]', '[Interval]'], ['[Clean lenses]', '[Interval]'], ['[Return for service]', '[Interval]']], [3, 2]),
    H1('Specifications'), table([['Item', 'Value'], ['Dimensions', '[mm]'], ['Take-off mass', '[kg]'], ['Flight time', '[Minutes, and the conditions]'], ['Battery', '[V, mAh]'], ['Operating temperature', '[°C]']], [2, 3]),
  ], { contents: true });

const quickstart = () =>
  word('IXEAN quick-start guide', [
    new Paragraph({ children: [image('horizontal-color-on-light', 55)], spacing: { after: 500 } }), label('Quick-start guide'),
    new Paragraph({ children: runs('[Product name]', { size: 56, characterSpacing: -20 }), spacing: { after: 200 } }),
    note('[Safety warning approved by engineering. Read the full manual before the first flight.]'),
    ...['[Unpack and inspect]', '[Charge and fit the battery]', '[Turn on the operator device and the drone]', '[Set the search area]', '[Launch]', '[Land and turn off]'].flatMap((text) => [step(text), P('[Photo, and one sentence.]', { para: { indent: { left: 620 }, spacing: { after: 260 } } })]),
    H2('Need help?'), P(`${CONTACT.email} · [Phone]`),
  ]);

const DOCS = [
  ['proposal', 'Proposal', 'Cover, need, systems, delivery, price and acceptance.', proposal],
  ['quotation', 'Quotation', 'One page with an item table and terms. Totals are typed in, not calculated.', quotation],
  ['technical-report', 'Technical report', 'Starts with the result, then method, measurements and limits.', report],
  ['user-manual', 'User manual', 'Every section is outlined. Engineering must write the safety and flying steps.', manual],
  ['quick-start-guide', 'Quick-start guide', 'Six steps for the box.', quickstart],
];

export async function buildDocuments() {
  const out = new Manifest(DIR, 'Word documents', 'Editable Word files. Fields in [square brackets] are placeholders. Install Geist and IBM Plex Mono first, or Word substitutes another font.');
  const temp = mkdtempSync(join(tmpdir(), 'ixean-docs-'));
  mkdirSync(join(DIR, 'previews'), { recursive: true });
  try {
    const files = [];
    for (const [id, , , make] of DOCS) files.push(writeOut(join(DIR, `ixean-${id}.docx`), await Packer.toBuffer(make())));
    execFileSync('soffice', ['--headless', '--convert-to', 'pdf', '--outdir', temp, ...files], { stdio: 'ignore' });
    for (const [i, [id, title, text]] of DOCS.entries()) {
      execFileSync('pdftoppm', ['-r', '110', '-png', join(temp, `ixean-${id}.pdf`), join(temp, id)]);
      const pages = readdirSync(temp).filter((f) => f.startsWith(`${id}-`) && f.endsWith('.png')).sort();
      const previews = pages.map((f) => writeOut(join(DIR, 'previews', `ixean-${id}-${f.match(/(\d+)\.png$/)[1].padStart(2, '0')}.png`), readFileSync(join(temp, f))));
      out.add(title, text, 'template', { files: [files[i]], previews });
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
  return out.write();
}
