import { mkdirSync, writeFileSync } from 'node:fs';
import { GROUPS, PARTS } from '../src/examen/data/parts.js';
import { QUESTIONS, conceptFor, exampleOf, notionOf } from '../src/examen/engine.js';
import { LESSON_EXAMPLES } from '../src/examen/data/lesson-examples.js';

const revisedTileScenes = {
  "tile-D1-08-1": "Close-up of a student pointing at a single bold target and blank envelope on a laptop, representing the goal of delivering a digital invitation.",
  "tile-D1-08-2": "Three resources on a desk: a keyboard, a blank invitation document and an address book with icon-only entries.",
  "tile-D1-08-3": "An oversized lock shields an address list beside an outgoing envelope, representing the privacy constraint.",
  "tile-D1-08-4": "Two cards held side by side show visibly different paths to the same blank envelope."
};

const pilotScenes = {
  'group-D': 'Teacher guiding a student at a desktop, with a lesson plan and a checked student worksheet beside them.',
  'group-M': 'An open school binder on a computer workstation, showing small pictograms of a processor, spreadsheet, program branch and network plug.',
  'group-A': 'A teacher observing how a group of teenagers learn and cooperate around a school desk.',
  'part-D1': 'Overhead view of a teacher arranging three nested sets of blank calendar cards for year, unit and session.',
  'part-D2': 'A teacher circulating between two pupils at a computer and pointing at their work as they test it.',
  'part-D3': 'A spreadsheet assignment beside a checklist rubric, with a pencil checking one observable criterion.',
  'part-D4': 'A student correcting one highlighted spreadsheet cell with a targeted hint card, then trying a fresh example.',
  'part-M1': 'A desktop computer with a clearly visible input keyboard, processor inside an open tower and output screen.',
  'part-M2': 'A single computer screen with overlapping generic folder, formatted page and spreadsheet windows.',
  'part-M3': 'A student arranging instruction cards so one decision sends a robot down one of two marked paths.',
  'part-M4': 'One Ethernet switch physically linked by three cables to three desktop stations.',
  'part-A1': 'Two teenagers testing an idea with blocks while a teacher models the first step.',
  'part-A2': 'A small group making a shared decision around a classroom desk; each student contributes a piece to the same work.',
  'part-A3': 'A teacher closing a student record folder in a locked classroom cabinet to protect confidentiality.',
  'part-A4': 'A school council around a table reviewing a classroom improvement plan and its progress.',
  'part-A5': 'A teenager at a crossroads choosing one branch after looking at a small portfolio of personal interests.',
  'part-A6': 'Students using different access tools, including a large trackball, to complete the same computer task together.',
  'part-A7': 'Teacher using evidence from a student task to select a short follow-up practice activity.',
  'tile-D4-03-1': 'Close-up: a learner replaces the token stored in a computer memory box while a familiar balanced scale beside it suggests a conflicting mental model.',
  'tile-D4-03-2': 'A teacher demonstrates pouring tokens from one transparent cup to another, accidentally leaving the first cup empty; a student sees the misleading demonstration beside a computer.',
  'tile-D4-03-3': 'A pupil grasps a task while moving concrete blocks but pauses when the same pattern is shown only as abstract shapes.',
  'tile-D4-03-4': 'An anxious teenager hesitates over a keyboard, pulling their hand back from a small correction mark on the screen.',
};

const related = [
  ['tile-D4-03-1', 'tile-D4-03-2', 'tile-D4-03-3', 'tile-D4-03-4'],
  ['card-D2-03', 'card-D2-04', 'card-A1-03'],
  ['card-D3-04', 'card-D1-11'],
  ['card-D3-08', 'card-A7-03'],
  ['card-D3-01', 'card-D3-02', 'card-D1-07'],
  ['card-D3-03', 'card-D3-05'],
  ['card-M4-03', 'tile-M4-04-3'],
  ['card-A7-01', 'card-A7-04'],
];

const screens = [
  ['lesson-done', '📖', 'Leçon terminée', 'A closed lesson notebook with its last exercise checked.'],
  ['level-done', '🏁', 'Niveau terminé', 'A practice path with every checkpoint completed and a final check mark.'],
  ['review', '♻️', 'Révision', 'A learner returns to a previously corrected question card.'],
  ['blanc', '📜', 'Examen blanc', 'A practice exam packet beside a timer and pencil.'],
  ['blanc-high', '🏆', 'Examen blanc · maîtrise', 'A completed answer sheet with nearly all marks correct.'],
  ['blanc-mid', '👍', 'Examen blanc · en progrès', 'An answer sheet with checked answers and a small cluster of targeted corrections.'],
  ['blanc-low', '📚', 'Examen blanc · à consolider', 'A learner reopens their practice booklet to work through several corrections.'],
  ['diagnostic', '🧭', 'Diagnostic des compétences', 'A teacher inspects a sample of student work to identify the next learning task.'],
  ['empty-review', '♻️', 'Rien à revoir', 'An empty review tray beside a completed stack of practice cards.'],
];

const evidence = new Map();
for (const question of QUESTIONS) {
  const concept = conceptFor(question);
  const key = question.part + ':' + concept.id;
  const definition = notionOf(concept.id, question)?.def ?? concept.why;
  if (!evidence.has(key) || (question.just && !evidence.get(key).correction)) {
    evidence.set(key, { question: question.id, definition, correction: question.just });
  }
}
const inventory = [];
function add(entry, color, direction) {
  const { id, meaning, classroomExample } = entry;
  const subject = pilotScenes[id] ?? revisedTileScenes[id] ?? direction;
  inventory.push({
    ...entry,
    confusableWith: [...new Set(related.filter((pair) => pair.includes(id)).flat())].filter((other) => other !== id),
    file: `public/images/examen-icons/${id}.webp`,
    prompt: `Hand-drawn school-textbook illustration, thick navy-blue outlines, flat pastel fills using ${color} as the main accent with soft teal and cream. Plain cream #fffaf0 background, square, centered subject with generous margins. One bold silhouette readable at 48 pixels. Moroccan secondary-school context when people appear, diverse characters, no stereotypes. No text, letters, digits, formulas, logos, flags or watermark. Avoid photorealism, 3D, gradients and schematic diagrams. ${subject} Source concept: ${meaning} Classroom context: ${classroomExample}`,
  });
}
for (const group of GROUPS) {
  const part = PARTS.find(({ group: id }) => id === group.id);
  add({ id: `group-${group.id}`, kind: 'group', lang: group.lang, label: group.title, meaning: group.sub, classroomExample: LESSON_EXAMPLES[part.id][0], currentEmoji: group.icon, pilot: true }, part.color);
}
for (const part of PARTS) {
  const base = { part: part.id, lang: part.lang };
  const first = part.lesson[0];
  add({ ...base, id: `part-${part.id}`, kind: 'part', label: part.title, meaning: first.keys?.[0] ?? first.p, classroomExample: LESSON_EXAMPLES[part.id][0], currentEmoji: part.icon, pilot: true }, part.color);
  for (const [index, card] of part.lesson.entries()) {
    const number = index + 1;
    const suffix = `${part.id}-${String(number).padStart(2, '0')}`;
    const classroomExample = LESSON_EXAMPLES[part.id][index];
    const sources = (card.ids ?? []).map((concept) => evidence.get(part.id + ':' + concept)).filter(Boolean);
    const example = classroomExample ?? (card.ids ?? []).map((id) => exampleOf(id, part.lang)).find(Boolean);
    const details = Object.values(card.v).flat(Infinity).filter((value) => typeof value === 'string' && value !== card.v.type);
    add({ ...base, id: `card-${suffix}`, kind: 'card', card: number, label: card.t, meaning: `${card.keys?.[0] ?? card.p} ${card.check.why}`, classroomExample: example, currentEmoji: '', sources }, part.color, `Show the central classroom action behind “${card.t}”. Lesson details: ${details.join(' · ')}.`);
    if (card.v.type !== 'grid') continue;
    for (const [tile, [currentEmoji, label, meaning]] of card.v.items.entries()) {
      add({ ...base, id: `tile-${suffix}-${tile + 1}`, kind: 'tile', card: number, tile: tile + 1, label, meaning, classroomExample, currentEmoji, pilot: suffix === 'D4-03' }, part.color, `Show one concrete gesture or school object embodying “${label}”.`);
    }
  }
}
for (const [id, currentEmoji, label, meaning] of screens) {
  add({ id: `screen-${id}`, kind: 'screen', lang: 'fr', label, meaning, classroomExample: meaning, currentEmoji }, '#2b3fc4', meaning);
}
const directory = new URL('../output/examen-icons/', import.meta.url);
mkdirSync(directory, { recursive: true });
writeFileSync(new URL('inventory.json', directory), JSON.stringify(inventory, null, 2) + '\n');
console.log(`${inventory.length} illustrations, dont ${inventory.filter(({ pilot }) => pilot).length} pour le lot pilote.`);

