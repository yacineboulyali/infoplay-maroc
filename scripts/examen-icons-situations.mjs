// Illustrations provisoires du groupe S (دراسة وضعيات مهنية) : dessins « flat » en SVG rendus en WebP 256 px
// (icône) et 512 px (grande carte), dans la palette des illustrations Codex (fond crème, contours bleu marine).
// Les prompts Codex correspondants sont dans output/examen-icons/inventory.json : une image Codex déposée plus tard
// sous le même nom remplace simplement celle-ci.
// Lance : node scripts/examen-icons-situations.mjs   (puis node scripts/sync-examen-icons.mjs)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url);
const NAVY = '#1e2a5a'; const CREAM = '#fffaf0'; const KO = '#e05a47';
const S = (c) => `stroke="${NAVY}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="${c}"`;
const person = (x, y, body, skin = '#f2c9a0', hair = '#2d2a26', scarf = null) => `
  <rect x="${x - 34}" y="${y + 30}" width="68" height="80" rx="30" ${S(body)}/>
  <circle cx="${x}" cy="${y}" r="30" ${S(skin)}/>
  ${scarf ? `<path d="M${x - 33} ${y + 4} Q${x - 36} ${y - 40} ${x} ${y - 38} Q${x + 36} ${y - 40} ${x + 33} ${y + 4} L${x + 30} ${y + 30} L${x - 30} ${y + 30} Z" ${S(scarf)}/><circle cx="${x}" cy="${y + 2}" r="22" fill="${skin}"/>`
    : `<path d="M${x - 30} ${y - 4} Q${x - 30} ${y - 34} ${x} ${y - 34} Q${x + 30} ${y - 34} ${x + 30} ${y - 4} Q${x + 18} ${y - 20} ${x} ${y - 20} Q${x - 18} ${y - 20} ${x - 30} ${y - 4}Z" ${S(hair)}/>`}
  <circle cx="${x - 10}" cy="${y + 2}" r="3.5" fill="${NAVY}"/><circle cx="${x + 10}" cy="${y + 2}" r="3.5" fill="${NAVY}"/>
  <path d="M${x - 10} ${y + 14} Q${x} ${y + 22} ${x + 10} ${y + 14}" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const doc = (x, y, w, h, c = '#ffffff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" ${S(c)}/>`
  + [0.25, 0.42, 0.59, 0.76].map((f) => `<line x1="${x + 22}" y1="${y + h * f}" x2="${x + w - 22}" y2="${y + h * f}" stroke="${NAVY}" stroke-width="6" stroke-linecap="round" opacity=".55"/>`).join('');
const lens = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" ${S('#e8f4ff')} fill-opacity=".85"/><circle cx="${x}" cy="${y}" r="${r - 12}" fill="none" stroke="${c}" stroke-width="6" opacity=".5"/><line x1="${x + r * 0.7}" y1="${y + r * 0.7}" x2="${x + r * 1.45}" y2="${y + r * 1.45}" stroke="${NAVY}" stroke-width="20" stroke-linecap="round"/><line x1="${x + r * 0.7}" y1="${y + r * 0.7}" x2="${x + r * 1.45}" y2="${y + r * 1.45}" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`;
const check = (x, y, c) => `<circle cx="${x}" cy="${y}" r="26" ${S(c)}/><path d="M${x - 12} ${y} L${x - 3} ${y + 10} L${x + 13} ${y - 10}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

const ART = {
  'group-S': (c) => `${doc(140, 110, 220, 290)}${person(110, 330, '#7fb3d5')}${person(400, 330, '#f3c26b', '#d9a477', null, '#9fd3c7')}${lens(300, 220, 70, c)}`,
  'part-S1': (c) => `${doc(110, 90, 230, 320)}<rect x="132" y="120" width="70" height="34" rx="10" fill="${c}" opacity=".35"/>${lens(320, 250, 80, c)}${check(150, 380, '#1f8a4c')}`,
  'part-S2': (c) => `<path d="M110 170 L210 170 L240 200 L400 200 L400 390 L110 390 Z" ${S('#ffe3a3')}/><path d="M110 210 L400 210" stroke="${NAVY}" stroke-width="7"/>
    <g fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"><path d="M200 300 A55 55 0 0 1 310 300"/><path d="M310 320 A55 55 0 0 1 200 320"/></g>
    <path d="M300 280 L318 304 L292 310 Z" fill="${c}"/><path d="M210 340 L192 316 L218 310 Z" fill="${c}"/>${check(395, 150, '#1f8a4c')}`,
  'part-S3': (c) => `<rect x="90" y="110" width="330" height="290" rx="22" ${S('#ffffff')}/>
    ${[[130, 300, 90], [200, 270, 120], [270, 230, 160], [340, 180, 210]].map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="50" height="${390 - y}" rx="8" ${S(i === 3 ? c : '#9fd3c7')}/>`).join('')}
    <path d="M140 250 L215 225 L290 190 L370 130" stroke="${NAVY}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M372 128 L345 132 L362 152 Z" fill="${NAVY}"/>${lens(150, 160, 48, c)}`,
  'part-S4': (c) => `<path d="M80 150 L180 90 L280 150 L280 300 L80 300 Z" ${S('#ffe3a3')}/><rect x="155" y="220" width="50" height="80" rx="6" ${S('#ffffff')}/>
    ${person(345, 200, '#9fd3c7', '#d9a477', null, c)}${person(430, 230, '#f3c26b')}
    <path d="M110 380 L400 380" stroke="${c}" stroke-width="14" stroke-linecap="round"/>
    <path d="M96 380 L130 356 L130 404 Z" fill="${c}" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round"/><path d="M414 380 L380 356 L380 404 Z" fill="${c}" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="255" cy="380" r="30" ${S('#ffffff')}/><path d="M255 396 Q228 376 240 364 Q250 356 255 368 Q260 356 270 364 Q282 376 255 396Z" fill="${KO}"/>`,
  'part-S5': (c) => `${person(180, 200, c)}${person(330, 230, '#9fd3c7', '#d9a477', null, '#f3c26b')}
    <rect x="300" y="300" width="70" height="44" rx="8" ${S('#ffffff')}/><circle cx="335" cy="322" r="10" fill="${c}"/>
    <path d="M220 260 Q255 240 290 260" stroke="${NAVY}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M286 250 L296 264 L280 266 Z" fill="${NAVY}"/>
    <path d="M140 110 l12 24 26 4 -19 18 5 26 -24 -13 -24 13 5 -26 -19 -18 26 -4z" ${S('#ffd34d')}/>`,
};
const COLORS = { 'group-S': '#6d3aa8', 'part-S1': '#6d3aa8', 'part-S2': '#005ca9', 'part-S3': '#c8431a', 'part-S4': '#0a7467', 'part-S5': '#2b3fc4' };
const svgOf = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${CREAM}"/>${ART[id](COLORS[id])}</svg>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const id of Object.keys(ART)) {
    for (const [size, suffix] of [[256, ''], [512, '-lg']]) {
      if (suffix && id.startsWith('group')) continue;
      const target = new URL(`public/images/examen-icons/${id}${suffix}.webp`, root);
      const webp = await page.evaluate(async ({ svg, size }) => {
        const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
        const c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').drawImage(img, 0, 0, size, size);
        return c.toDataURL('image/webp', 0.9).split(',')[1];
      }, { svg: svgOf(id), size });
      writeFileSync(target, Buffer.from(webp, 'base64'));
    }
  }
} finally { await browser.close(); }

// Inventaire : une entrée par illustration, avec le prompt Codex qui la remplacera.
const inv = new URL('output/examen-icons/inventory.json', root);
const entries = JSON.parse(readFileSync(inv, 'utf8')).filter((e) => !/^(group-S|part-S\d)$/.test(e.id));
const { PARTS, GROUPS } = await import('../src/examen/data/parts.js');
const STYLE = (c) => `Hand-drawn school-textbook illustration, thick navy-blue outlines, flat pastel fills using ${c} as the main accent with soft teal and cream. Plain cream #fffaf0 background, square, centered subject with generous margins. One bold silhouette readable at 48 pixels. Moroccan secondary-school context when people appear, diverse characters, no stereotypes. No text, letters, digits, formulas, logos, flags or watermark. Avoid photorealism, 3D, gradients and schematic diagrams.`;
const SCENE = {
  'group-S': 'A teacher reading a school situation report with a magnifying glass while colleagues discuss around a table.',
  'part-S1': 'A magnifying glass over an exam booklet with a highlighted paragraph and a green check mark.',
  'part-S2': 'A high-school steering committee around a table building a school improvement plan on a large sheet with a cycle of arrows.',
  'part-S3': 'A school team examining a rising bar chart of pupils’ results with a magnifying glass, next to an audit folder.',
  'part-S4': 'A teacher and a parent shaking hands in front of a Moroccan high school, with families and a school council in the background.',
  'part-S5': 'An experienced computer-science teacher mentoring a newly appointed colleague beside a classroom computer, a small badge on the table.',
};
const g = GROUPS.find((x) => x.id === 'S');
const add = [{ id: 'group-S', kind: 'group', lang: 'ar', label: g.title, meaning: g.sub, classroomExample: 'قراءة وضعية: السياق، الموضوع، الفاعلون ومواقفهم، المرجعيات، الإشكال.', currentEmoji: g.icon },
  ...PARTS.filter((p) => p.group === 'S').map((p) => ({ part: p.id, id: `part-${p.id}`, kind: 'part', lang: 'ar', label: p.title, meaning: p.lesson[0].p, classroomExample: p.lesson[0].ex, currentEmoji: p.icon }))]
  .map((e) => ({ ...e, pilot: false, provisional: true, confusableWith: [], file: `public/images/examen-icons/${e.id}.webp`, prompt: `${STYLE(COLORS[e.id])} ${SCENE[e.id]}` }));
writeFileSync(inv, JSON.stringify([...entries, ...add], null, 2) + '\n');
console.log('illustrations S :', add.map((e) => e.id).join(', '), existsSync(new URL('public/images/examen-icons/part-S1-lg.webp', root)) ? '(512 px ok)' : '');
