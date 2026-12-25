// Sales and press documents: capability statement, brochure, industry sheets, civilian datasheets, case study
// template, and press fact sheet. Copy comes from lib/content.mjs and source/industries.json, both quoted from ixean.tech.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, COMPANY } from '../lib/brand.mjs';
import { A4, A4_CSS, T, at, cells, foot, mark, page } from '../lib/a4.mjs';
import { APPLICATIONS, APPLICATION_SHEETS, COMPANY_COPY, CONTACT, HEADLINES, INDUSTRIES, LEADERS, MILESTONES, PLATFORMS, PROBLEM, SOFTWARE } from '../lib/content.mjs';
import { searchDiagram, stackMatrix } from '../lib/diagrams.mjs';
import { eyebrow, ph, phBox, photo, rows, tag } from '../lib/kit.mjs';
import { Manifest, publish } from '../lib/publish.mjs';

const DIR = join(ASSETS, 'templates', 'sales');
const industries = JSON.parse(readFileSync(new URL('../source/industries.json', import.meta.url), 'utf8'));
const { m, w, h } = A4;
const body = (top, html) => at(`left:${m}px;right:${m}px;top:${top}px`, html);
const band = (height, html) => `<div class="dark abs" style="left:0;top:0;width:${w}px;height:${height}px">${html}</div>`;
const gap = (px) => `<div style="height:${px}px"></div>`;

function capability() {
  const head = band(
    300,
    at(`left:${m}px;top:44px`, mark('dark', 150)) +
      at(`left:${m}px;top:124px;width:330px`, eyebrow('Capability statement') + T('h1', 'Autonomous drone systems, built in the Philippines.', 'margin-top:16px;font-size:32px;line-height:1.06')) +
      photo('lawin-studio', { style: 'position:absolute;right:0;top:0;width:400px;height:300px', hud: 'Lawin' }),
  );
  const systems = [...PLATFORMS.map((p) => [p.name, p.short]), ['Mata, Landas, Diwa', 'Detection, GPS-free navigation and swarm software. Can also be supplied as separate modules to other drone and robotics companies.']];
  return page(
    'light',
    head +
      body(
        330,
        T('b', COMPANY_COPY.what, 'font-size:14px;max-width:640px') +
          gap(20) + eyebrow('What we supply') + gap(12) + cells(systems, 4) +
          gap(24) +
          `<div class="g2"><div>${eyebrow('Why IXEAN')}${gap(8)}<div style="--lw:0px">` +
          [HEADLINES.sias, PROBLEM.answer, COMPANY_COPY.work].map((line) => T('b cell', line, 'padding-bottom:10px')).join('') +
          `</div></div><div>${eyebrow('Company data')}<div style="margin-top:8px;--lw:122px;font-size:11.5px">` +
          rows([['Legal name', COMPANY.legalName], ['Location', CONTACT.place], ['SEC number', ph('SEC registration no.')], ['TIN', ph('Tax ID')], ['PhilGEPS', ph('Membership no. and tier')], ['Certificates', ph('List, or delete this row')]], { end: true }) +
          `</div></div></div>` +
          gap(22) + eyebrow('Past performance') + gap(12) +
          `<div class="g3">${[1, 2, 3].map((n) => phBox(`Project ${n}`, 'Client, year, scope and result. Publish only with the client’s written approval.', 'height:92px')).join('')}</div>`,
      ) +
      foot(),
  );
}

function brochure() {
  const cover = page(
    'dark',
    photo('uwak-studio', { night: true, style: `position:absolute;left:0;bottom:0;width:${w}px;height:596px`, pos: '50% 50%' }) +
      `<div class="abs" style="left:0;right:0;bottom:0;height:600px;background:linear-gradient(180deg,rgb(18,18,18) 0%,rgba(18,18,18,0) 40%,rgba(18,18,18,0.8) 100%)"></div>` +
      at(`left:${m}px;top:${m}px`, mark('dark', 190)) +
      at(`left:${m}px;right:${m}px;top:190px`, T('t-display', HEADLINES.hero, 'font-size:74px')) +
      at(`left:${m}px;right:${m}px;bottom:${m}px;display:flex;justify-content:space-between`, T('t-mono', HEADLINES.locator) + T('t-mono', 'Company brochure')),
  );
  const problem = page(
    'light',
    body(
      m,
      eyebrow('The problem') + T('h1', PROBLEM.title, 'margin:20px 0 34px;max-width:620px') + cells(PROBLEM.points.map((p, i) => [['Range', 'Operators', 'Jamming'][i], p]), 3) +
        gap(46) + eyebrow('Our approach') +
        `<p class="h1" style="margin:20px 0 26px;max-width:660px" data-t>${HEADLINES.autonomy[0]} <span class="dim">${HEADLINES.autonomy[1]}</span></p>` +
        T('b', PROBLEM.answer, 'font-size:15px;max-width:560px') + gap(34) + `<div style="width:560px">${searchDiagram()}</div>`,
    ) + foot(),
  );
  const product = (p) =>
    page(
      'light',
      band(
        405,
        photo(p.studio, { style: 'position:absolute;right:0;top:0;width:540px;height:405px', hud: '' }) +
          at(`left:${m}px;top:${m}px;width:180px`, T('t-mono mut', p.kind, 'line-height:1.6')) +
          at(`left:${m}px;bottom:36px;width:196px`, T('', p.name, 'font:500 74px/0.9 Geist,sans-serif;letter-spacing:-0.055em;margin-left:-4px') + T('stat', p.stat[0], 'font-size:36px;margin-top:40px') + T('t-mono mut', p.stat[1], 'margin-top:10px')),
      ) +
        `<div class="roomy">${body(444, T('b', p.summary, 'font-size:17px;line-height:1.45') + `<div style="margin-top:26px;--lw:122px;--u:1.7px">${rows(p.specs, { end: true })}</div>` + gap(40) + T('h2', p.stepsTitle, 'margin-bottom:20px;font-size:30px') + cells(p.steps, 4) + gap(28) + T('h3', p.closing))}</div>` +
        at(`left:${m}px;right:${m}px;bottom:36px;display:flex;justify-content:space-between`, T('t-mono dim', p.name) + T('t-mono dim', CONTACT.web)),
    );
  const uses = SOFTWARE.map((s) => PLATFORMS.map((p) => p.specs.at(-1)[1].includes(s.name)));
  const software = page(
    'dark',
    body(
      m,
      eyebrow('Core technologies') + `<p class="h1" style="margin:20px 0 26px" data-t>${HEADLINES.software[0]} <span class="dim">${HEADLINES.software[1]}</span></p>` + T('b mut', HEADLINES.sias, 'font-size:15px;max-width:520px') +
        gap(34) + `<div style="width:640px">${stackMatrix(PLATFORMS.map((p) => p.name), SOFTWARE.map((s) => s.name), uses)}</div>` + gap(44) +
        `<div class="g3">${SOFTWARE.map((s) => `<div class="cell">${T('stat', s.stat[0], 'font-size:36px;margin-top:6px')}${T('t-mono mut', s.stat[1], 'margin:8px 0 18px')}${T('h2', s.name)}${T('t-mono acc', s.kind, 'margin:6px 0 10px')}${T('s mut', s.short)}</div>`).join('')}</div>`,
    ) + foot(),
  );
  const uses2 = page(
    'light',
    body(
      m,
      eyebrow('Industries') + T('h1', HEADLINES.industries, 'margin:20px 0 28px') + `<div class="g2">${INDUSTRIES.map(([t, d]) => `<div class="cell">${T('h2', t, 'font-size:20px;margin-bottom:8px')}${T('b mut', d)}</div>`).join('')}</div>` +
        gap(48) + eyebrow('Industrial applications') + T('h2', HEADLINES.applications, 'margin:16px 0 22px;font-size:32px') +
        `<div class="g2">${APPLICATIONS.map((a) => `<div>${photo(a.image, { style: 'height:184px', hud: '' })}${T('h2', a.name, 'margin:16px 0 6px')}${T('t-mono acc', a.tags, 'margin-bottom:10px')}${T('b mut', a.short)}</div>`).join('')}</div>` +
        gap(44) + eyebrow('Company') + gap(12) + cells(MILESTONES.map((x, i) => [['Headquarters', 'Incubation', 'Workshops'][i], x]), 3),
    ) + foot(),
  );
  const back = page(
    'dark',
    at(`left:${m}px;top:${m}px`, mark('dark', 190)) +
      at(`left:${m}px;right:${m}px;top:300px`, T('h1', COMPANY_COPY.work, 'font-size:58px') + T('b mut', COMPANY_COPY.what, 'margin-top:28px;font-size:15px;max-width:520px') + gap(34) + tag(HEADLINES.cta)) +
      at(`left:${m}px;right:${m}px;bottom:${m}px;--lw:130px;font-size:14px`, rows([['Email', CONTACT.email], ['Website', CONTACT.web], ['Phone', ph('Phone number')], ['Address', `${ph('Street address')} ${CONTACT.place}`]], { end: true })),
  );
  return [cover, problem, ...PLATFORMS.map(product), software, uses2, back];
}

const INDUSTRY_PHOTO = { defense: 'lawin-thermal-tracking', 'critical-infrastructure': 'lawin-solar', logistics: 'lawin-aerial-town', agriculture: 'lawin-field-low' };

function industrySheet(item) {
  const extra = item.sections.find((s) => s.steps || s.terms);
  const list = extra.steps ? extra.steps.map((s) => [s.title, s.body]) : extra.terms.map((t) => [t.term, t.body]);
  return page(
    'light',
    band(
      320,
      photo(INDUSTRY_PHOTO[item.slug], { style: 'position:absolute;right:0;top:0;width:330px;height:320px', hud: '' }) +
        at(`left:${m}px;top:44px`, mark('dark', 132)) +
        at(`left:${m}px;bottom:34px;width:366px`, eyebrow('Industry') + T('h1', item.name, 'font-size:36px;margin:14px 0 12px') + T('b mut', item.subtitle)),
    ) +
      body(
        338,
        `<div style="--lw:112px">${rows(item.facts, { end: true })}</div>` + gap(22) + `<div class="g2">${item.problem.map((p) => T('s', p, 'font-size:11.2px')).join('')}</div>` + gap(22) +
          eyebrow('Systems that apply') + gap(12) +
          cells(item.systems.map((s) => [`${s.name}<br><span class="dim">${s.kind}</span>`, s.body]), item.systems.length) +
          gap(24) + eyebrow(extra.title) + gap(12) + cells(list, list.length),
      ) + foot(),
  );
}

function applicationSheet(app) {
  const s = APPLICATION_SHEETS[app.id];
  return page(
    'light',
    band(
      462,
      photo(app.image, { style: `position:absolute;left:0;top:0;width:${w}px;height:290px`, hud: '' }) +
        at(`left:${m}px;bottom:36px;width:330px`, eyebrow(app.tags) + T('h1', app.name, 'font-size:52px;margin-top:14px')) +
        at(`left:414px;right:${m}px;bottom:36px`, T('b', s.summary, 'font-size:14px')),
    ) +
      body(492, eyebrow('Specifications') + `<div style="margin-top:12px;--lw:112px">${rows(s.specs, { end: true })}</div>` + gap(26) + eyebrow('The problem') + T('b', s.problem, 'margin:12px 0 0;font-size:13.5px') + gap(28) + T('h2', s.modesTitle, 'margin-bottom:16px') + cells(s.modes, s.modes.length) + gap(20) + T('h3', s.closing)) +
      foot(),
  );
}

function caseStudy() {
  return page(
    'light',
    band(
      400,
      at(`left:${m}px;top:44px`, mark('dark', 132)) +
        `<div class="abs" style="right:0;top:0;width:390px;height:400px">${phBox('Photo of the system on site', 'Monochrome. At least 2000 px wide.', 'height:100%;border-width:0 0 0 1px')}</div>` +
        at(`left:${m}px;bottom:36px;width:310px`, eyebrow('Case study') + T('h1', ph('What changed, in one line'), 'font-size:34px;line-height:1.1;margin-top:14px')),
    ) +
      body(
        432,
        `<div style="--lw:112px">${rows([['Client', ph('Name, or “undisclosed”')], ['Industry', ph('Industry')], ['System', ph('Product and number of drones')], ['Dates', ph('Start to end')]], { end: true })}</div>` + gap(28) +
          cells([['The problem', ph('What the client could not do before. Two or three sentences.')], ['What we supplied', ph('Systems, configuration, and training.')], ['What happened', ph('Measured result, and how it was measured.')]], 3) +
          gap(34) + `<div class="g3">${['First measured result', 'Second measured result', 'Third measured result'].map((t) => `<div class="cell">${T('stat', ph('00'), 'margin:8px 0')}${T('t-mono mut', ph(t))}</div>`).join('')}</div>` +
          gap(40) + T('h2', ph('A sentence from the client, approved in writing.')) + T('t-mono mut', ph('Name, role, organization'), 'margin-top:12px'),
      ) + foot(),
  );
}

function press() {
  const first = page(
    'light',
    band(250, at(`left:${m}px;top:44px`, mark('dark', 150)) + at(`left:${m}px;bottom:34px`, eyebrow('Press kit') + T('h1', 'Company fact sheet', 'margin-top:14px'))) +
      body(
        282,
        eyebrow('About IXEAN') + T('b', `${COMPANY_COPY.what} ${COMPANY_COPY.why}`, 'font-size:14.5px;margin:14px 0 10px') + T('b', ph('Approved one-paragraph company description, 60 to 80 words')) + gap(24) +
          `<div style="--lw:112px">${rows([['Legal name', COMPANY.legalName], ['Location', CONTACT.place], ['Founded', ph('Year')], ['Team size', ph('Number, and the date it was counted')], ['Products', 'Lawin, Uwak and Keris drones. Mata, Landas and Diwa software.'], ['Press contact', `${ph('Name and phone')} ${CONTACT.email}`]], { end: true })}</div>` + gap(26) +
          eyebrow('Milestones') + gap(12) + cells(MILESTONES.map((x, i) => [['Headquarters', 'Incubation', 'Workshops'][i], x]), 3) + gap(28) +
          eyebrow('Leadership') + gap(12) +
          `<div class="g2">${LEADERS.map(([n, r]) => `<div style="display:flex;gap:16px">${phBox('Portrait', '', 'width:110px;height:130px;flex:none')}<div>${T('h3', n)}${T('t-mono acc', r, 'margin:6px 0 8px')}${T('s mut', ph('Approved two-sentence biography'))}</div></div>`).join('')}</div>`,
      ) + foot(),
  );
  const second = page(
    'light',
    body(
      m,
      eyebrow('Photographs') + T('h2', 'Images for publication', 'margin:14px 0 6px') + T('b mut', 'These are web-size images. Ask for print resolution.', '') + gap(20) +
        `<div class="g2">${[['lawin-studio', 'Lawin'], ['uwak-studio', 'Uwak'], ['keris-studio', 'Keris'], ['team-bench', 'IXEAN engineers']].map(([img, name]) => `<div>${photo(img, { style: 'height:226px', pos: '50% 50%' })}${T('t-mono mut', name, 'margin-top:10px')}</div>`).join('')}</div>` + gap(34) +
        eyebrow('Names') + `<div style="margin-top:12px;--lw:150px">${rows([['Company', 'IXEAN, in capitals'], ['Products', 'Lawin, Uwak, Keris, Mata, Landas, Diwa'], ['SIAS', 'Swarm Integrated Autonomous Systems'], ['Usage terms', ph('Who may use the logo and photographs, and how')]], { end: true })}</div>`,
    ) + foot(),
  );
  return [first, second];
}

export async function buildSales(ctx) {
  const out = new Manifest(DIR, 'Sales and press', 'Documents for buyers, partners and journalists. The PowerPoint versions have editable text.');
  const make = (name, title, pages, extra = {}) => publish(ctx, { dir: DIR, name: `ixean-${name}`, title, pages, w, h, mm: A4.mm, css: A4_CSS, ...extra });
  out.add('Capability statement', 'One page for procurement offices and forums. Add the registration numbers and past projects.', 'template', await make('capability-statement', 'IXEAN capability statement', [capability()], { pptx: true }));
  out.add('Company brochure', 'Eight A4 pages. Add the phone number and street address on the back page.', 'template', await make('brochure', 'IXEAN brochure', brochure(), { pptx: true, scale: 1.5 }));
  for (const item of industries) out.add(`Industry sheet: ${item.short}`, 'One page with the problem, the systems that fit and how they would work.', 'ready', await make(`industry-${item.slug}`, item.name, [industrySheet(item)]));
  for (const app of APPLICATIONS) out.add(`${app.name} datasheet`, 'Completes the datasheet set.', 'ready', await make(`datasheet-${app.id}`, app.name, [applicationSheet(app)]));
  out.add('Case study template', 'Every field is a placeholder. Fill it only with a real project the client has approved.', 'template', await make('case-study-template', 'IXEAN case study', [caseStudy()], { pptx: true }));
  out.add('Press fact sheet', 'Company facts, milestones, leadership and photographs for journalists.', 'template', await make('press-fact-sheet', 'IXEAN press fact sheet', press(), { pptx: true }));
  return out.write();
}
