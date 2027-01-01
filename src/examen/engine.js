// Moteur du module « Examen professionnel » : banque de questions, feedbacks, progression ludique.
// Aucune dépendance au DOM : testable sous Node.
import { QCM as QCM_BASE } from './data/qcm.js';
import { QCM_PLAYLIST } from './data/qcm-playlist.js';
// Banque d'origine puis QCM issus de la playlist (série 3) : les identifiants existants ne bougent pas.
// Sciences de l'éducation (groupe A) : l'ancienne banque est remplacée par la banque par axes d'examen (série 4).
const QCM = [...QCM_BASE, ...QCM_PLAYLIST].filter(([part]) => part[0] !== 'A');
import { AXES_A } from './data/qcm-axes-a.js';
import { AXES_S } from './data/qcm-axes-s.js';
import { ANNALES } from './data/annales.js';
import { ANNALES_COACH } from './data/annales-coach.js';
import { CONCOURS_2025, CONCOURS_SERIE, CONCOURS_2025_EXTRA, PRIMAIRE_2025, APTITUDE_2025, CONCOURS_2024_OCT, CONCOURS_2024_FEB, CONCOURS_2024_APR, PRIMAIRE_2024, APTITUDE_2024 } from './data/annales-concours.js';
import { moduleQuestion } from './data/diplome-modules.js';
import { corrections } from './data/diplome-corrections.js';
import { PARTS, partById } from './data/parts.js';
import { techBank } from './data/tech-series.js';
import { revised } from './data/tech-errors.js';
import { SITUATIONS_2025, SITUATIONS_2025_A, SITUATIONS_OPEN } from './data/annales-situations.js';
import { annalsSituation } from './data/question-situations.js';
import { PRED_2026 } from './data/annales-pred-2026.js';
import { CONCEPTS_FR, DEFAULT_FR } from './data/concepts-fr.js';
import { NOTIONS_FR, CONCEPT_OF } from './data/notions-fr.js';
import { conceptTitle } from './data/concept-titles.js';
import { CONCEPTS_AR, DEFAULT_AR } from './data/concepts-ar.js';
import { DISTRACTORS_FR, DISTRACTORS_AR } from './data/distractors.js';
import { EXAMPLES_FR } from './data/examples-fr.js';
import { EXAMPLES_AR } from './data/examples-ar.js';
import { trAr } from './i18n.js';
import { FEEDBACK_QCM } from './data/feedback/index.js';

export const LEVEL_SIZE = 8;          // questions par niveau
export const HEARTS = 5;              // vies par niveau
export const DAILY_GOAL = 60;         // XP visés par jour
export const XP = { first: 10, second: 5, lessonCard: 5, lessonDone: 20, hint: 3, comboStep: 2, comboMax: 10 };

// ---------- Questions ----------
const LETTERS_FR = ['A', 'B', 'C', 'D', 'E'];
const LETTERS_AR = ['أ', 'ب', 'ج', 'د', 'هـ'];
// Série 2 = annales officielles 2021-2025 (QCM, vrai/faux, phrases à trous), voir data/annales.js.
export const ANNALES_SET = 2;
const VF = { fr: ['Vrai', 'Faux'], ar: ['صحيح', 'خطأ'] };
const annalesNum = {};
// Accompagnement propre à chaque question d'annales (indices progressifs, feedback par option) : data/annales-coach.js.
const coachOf = (q) => ANNALES_COACH.find((c) => q.startsWith(c.m)) || null;
// Langue d'une partie : celle déclarée dans parts.js (A et S en arabe, D et M en français).
const langOf = (p) => (partById(p)?.lang === 'ar' ? 'ar' : 'fr');
const ANNALES_Q = ANNALES.map(({ p, t, ex, q, o, a, j }, i) => {
  const lang = langOf(p); const num = (annalesNum[p] = (annalesNum[p] || 0) + 1);
  return { id: `${p}-${ANNALES_SET}-${num}-a${i}`, part: p, set: ANNALES_SET, num, type: t, exam: ex, year: +ex.slice(0, 4), q,
    options: t === 'vf' ? VF[lang] : o, answer: t === 'vf' ? (a ? 0 : 1) : a, just: j || '', lang, coach: coachOf(q), fbw: FEEDBACK_QCM[`${p}-${ANNALES_SET}-${num}`] || null };
});
// Sciences de l'éducation (data/annales-concours.js) : concours de recrutement 2024-2025 et tronc commun de l'examen
// d'aptitude 2025. QCM en arabe, accompagnement intégré à chaque question. Les nouveaux lots s'ajoutent à la fin :
// numérotés à la suite des annales de la partie, les identifiants existants ne bougent pas.
// Les parties de sciences de l'éducation suivent les axes des examens d'aptitude 2022-2025 (data/lesson-axes.js) :
// psychanalyse, conditionnement, apprentissage social, neurosciences et adolescence passent de A1 à A5, et les
// références (loi-cadre, vision stratégique, curriculum) de l'ancienne A5 à A3.
const AFFECT_RE = /فرويد|باندورا|سكينر|بافلوف|الإشراط|التعزيز|اللوزة|الدماغ|غولمان|العاطف|الدفاع|الكبت|اللاواعي|المراهق|إريكسون|س. هول/;
const axisPart = (p, q) => (p === 'A5' ? 'A3' : p === 'A1' && AFFECT_RE.test(q) ? 'A5' : p);
const EDU = [
  ...[...CONCOURS_2025, ...CONCOURS_SERIE, ...CONCOURS_2025_EXTRA, ...PRIMAIRE_2025].map((x) => ({ ...x, contest: true })),
  ...APTITUDE_2025.map((x) => ({ ...x, contest: false })),
  // Annales 2024 tirées des sujets : ajoutées en fin de liste pour garder stables les identifiants existants.
  ...[...CONCOURS_2024_OCT, ...CONCOURS_2024_FEB, ...CONCOURS_2024_APR, ...PRIMAIRE_2024].map((x) => ({ ...x, contest: true })),
  ...APTITUDE_2024.map((x) => ({ ...x, contest: false })),
  // 2e test « دراسة وضعية أو وضعيات مهنية » (qualifiant) : 2025 Q1-Q60, puis 2022-2024 (data/annales-situations.js).
  ...[...SITUATIONS_2025, ...SITUATIONS_2025_A, ...SITUATIONS_OPEN].map((x) => ({ ...x, contest: false, situation: annalsSituation(+x.ex.slice(0, 4)) })),
].map((x) => ({ ...x, p: axisPart(x.p, x.q) }));
ANNALES_Q.push(...EDU.map(({ p, ex, v, q, o, a, j, h, w, k, fix, contest, situation }, i) => {
  const num = (annalesNum[p] = (annalesNum[p] || 0) + 1);
  return { id: `${p}-${ANNALES_SET}-${num}-c${i}`, part: p, set: ANNALES_SET, num, type: 'qcm', exam: ex, year: +ex.slice(0, 4),
    contest, situation, video: v || '', fixed: fix || '', q, options: o, answer: a, just: j, lang: 'ar', coach: { h, w, k } };
}));
// Dans le parcours prédictif, la dernière proposition (« aucune n'est juste ») reçoit un message générique quand elle
// n'est pas la bonne réponse.
const NONE_MSG = { fr: 'Une des propositions A à D est juste : relis-les en cherchant celle qui correspond le plus précisément à la situation.',
  ar: 'أحد الاقتراحات الأربعة الأولى صحيح: أعد قراءتها وابحث عن الأدق انطباقا على الوضعية.' };
const withNone = (w, o, a, lang) => { const out = { ...w }; o.forEach((x, i) => { if (i !== a && !out[i]) out[i] = NONE_MSG[lang]; }); return out; };
// « Parcours prédictif » (série 5, data/annales-pred-2026.js) : questions rédigées à partir des axes qui reviennent
// dans les annales 2021-2025, rangées en bas de chaque partie, après les annales, avec leur couleur propre (rouge brun).
export const PRED_SET = 5;
export const PRED_YEAR = 2026;
/** Annales sur lesquelles le parcours prédictif est construit. */
export const PRED_FROM = '2021-2025';
const predNum = {};
const PRED_Q = PRED_2026.map(({ p, n, c, q, o, a, j, h, w, k }, i) => {
  const num = (predNum[p] = (predNum[p] || 0) + 1); const lang = langOf(p); const ww = withNone(w, o, a, lang);
  return { id: `${p}-${PRED_SET}-${num}-p${i}`, part: p, set: PRED_SET, num, type: 'qcm', pred: true, ctx: c || '', notion: n || '', q, options: o, answer: a, just: j,
    lang, coach: { h, w: ww, k }, fbw: o.map((_, m) => (m === a ? j : ww[m])) };
});
// Banque d'entraînement par axes d'examen (série 4) : sciences de l'éducation et situations professionnelles.
// Chaque question porte l'axe de sa question d'origine (`axis`), ses indices, un feedback par option et un point à retenir.
export const AXES_SET = 4;
const axesNum = {};
const AXES_Q = [...AXES_A, ...AXES_S].map(({ p, r, q, o, a, j, h, w, k }, i) => {
  const num = (axesNum[p] = (axesNum[p] || 0) + 1);
  return { id: `${p}-${AXES_SET}-${num}-x${i}`, part: p, set: AXES_SET, num, type: 'qcm', axis: r, q, options: o, answer: a, just: j, lang: 'ar',
    coach: { h, w, k }, fbw: o.map((_, n) => (n === a ? j : w[n])) };
});
// Feedback rédigé pour chaque question de la banque (data/feedback/) : [message par option], la case de la bonne
// réponse contient sa justification, les autres expliquent pourquoi l'option est fausse sans donner la réponse.
export const QUESTIONS = [...QCM.map(([part, set, num, q, options, answer, just], i) => {
  const fbw = FEEDBACK_QCM[`${part}-${set}-${num}`] || null;
  return { id: `${part}-${set}-${num}-${i}`, part, set, num, type: 'qcm', q, options, answer, just: just || fbw?.[answer] || '', lang: langOf(part), fbw };
}), ...AXES_Q, ...ANNALES_Q, ...PRED_Q];
export const isAnnales = (q) => q.set === ANNALES_SET;
export const isPred = (q) => q.set === PRED_SET;
export const letters = (lang) => (lang === 'ar' ? LETTERS_AR : LETTERS_FR);
export const questionsOf = (partId) => QUESTIONS.filter((x) => x.part === partId);
const chunk = (qs) => {
  const out = [];
  for (let i = 0; i < qs.length; i += LEVEL_SIZE) out.push(qs.slice(i, i + LEVEL_SIZE));
  // Un dernier niveau trop court est fusionné avec le précédent.
  if (out.length > 1 && out[out.length - 1].length < 4) out[out.length - 2].push(...out.pop());
  return out;
};
// ---------- Difficulté : les niveaux vont du plus facile au plus difficile ----------
// « Aucune de ces réponses » et ses formes arabes (« لا شيء مما سبق », « جميع الاختيارات المقترحة … خاطئة » des sujets).
const NONE_RE = /^aucune de ces|^لا شيء مما سبق|^جميع (الاختيارات|الأجوبة)( السابقة)? المقترحة/i;
const words = (q, s) => new Set((q.lang === 'ar' ? normAr(s) : normFr(s)).replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter((w) => w.length > 2));
const jaccard = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); };
const diffCache = new Map();
/**
 * Indice de difficulté d'une question (plus il est grand, plus elle est difficile) :
 * propositions proches de la bonne réponse (vocabulaire commun), bonne réponse qui ne se repère pas à sa longueur,
 * série « niveau examen 2025 », énoncé long (situation professionnelle à analyser).
 */
export function difficultyOf(q) {
  if (diffCache.has(q.id)) return diffCache.get(q.id);
  const good = q.options[q.answer] || '';
  const others = q.options.filter((o, i) => i !== q.answer && !NONE_RE.test(o));
  let d = 0;
  if (q.type === 'vf') d = 0.6;
  else if (others.length) {
    const gw = words(q, good);
    const overlap = others.reduce((a, o) => a + jaccard(gw, words(q, o)), 0) / others.length;
    const avg = others.reduce((a, o) => a + o.length, 0) / others.length;
    const gap = Math.min(2, Math.max(0, good.length / (avg || 1) - 1)); // 0 = longueurs comparables
    d = 2 * overlap - gap + (NONE_RE.test(good) ? 0.4 : 0);
  }
  d += (q.set === 1 ? 0.5 : 0) + Math.min(0.6, q.q.length / 250);
  diffCache.set(q.id, d);
  return d;
}
const byDifficulty = (qs) => qs.map((q, i) => [q, i]).sort((a, b) => difficultyOf(a[0]) - difficultyOf(b[0]) || a[1] - b[1]).map(([q]) => q);

const levelCache = new Map();
/** Niveaux d'une partie : banque d'entraînement d'abord, du plus facile au plus difficile, puis niveaux « Annales »
 *  regroupés par année, de la plus récente à la plus ancienne, et du plus facile au plus difficile dans chaque année
 *  (un niveau ne mélange jamais deux années). */
export const levelsOf = (partId) => {
  if (!levelCache.has(partId)) {
    const qs = questionsOf(partId); const ann = qs.filter(isAnnales);
    const years = [...new Set(ann.map((q) => q.year))].sort((a, b) => b - a);
    levelCache.set(partId, [...chunk(byDifficulty(qs.filter((q) => !isAnnales(q) && !isPred(q)))),
      ...years.flatMap((y) => chunk(byDifficulty(ann.filter((q) => q.year === y)))), ...chunk(byDifficulty(qs.filter(isPred)))]);
  }
  return levelCache.get(partId);
};
/** Indice du premier niveau du parcours prédictif d'une partie, en bas du parcours (-1 s'il n'y en a pas). */
export const predStart = (partId) => levelsOf(partId).findIndex((lv) => lv.length && isPred(lv[0]));
/** Vrai si le niveau k est un niveau du parcours prédictif. */
export const isPredLevel = (partId, k) => { const q = levelsOf(partId)[k]?.[0]; return !!q && isPred(q); };
/** Indice du premier niveau « Annales » d'une partie (-1 s'il n'y en a pas). */
export const annalesStart = (partId) => levelsOf(partId).findIndex((lv) => lv.length && isAnnales(lv[0]));
/** Année d'un niveau d'annales (null pour la banque d'entraînement). */
export const levelYear = (partId, k) => { const q = levelsOf(partId)[k]?.[0]; return q && isAnnales(q) ? q.year : null; };
/** Vrai si le niveau k ouvre une année d'annales. */
export const isYearStart = (partId, k) => levelYear(partId, k) != null && levelYear(partId, k - 1) !== levelYear(partId, k);
/** Nom d'un niveau : « Niveau 3 » ou, pour les annales, « Annales 2025 · 2 » (rang du niveau dans son année). */
export function levelName(partId, k, ar) {
  if (isPredLevel(partId, k)) return `${ar ? 'مسار تنبؤي' : 'Parcours prédictif'} · ${k - predStart(partId) + 1}`;
  const y = levelYear(partId, k);
  if (y == null) return `${ar ? 'المستوى' : 'Niveau'} ${k + 1}`;
  let i = k; while (i > 0 && levelYear(partId, i - 1) === y) i--;
  return `${ar ? 'حوليات' : 'Annales'} ${y} · ${k - i + 1}`;
}
const indexed = new Map(QUESTIONS.map(q => [q.id, q]));
for (const [id,feedback] of Object.entries(revised)) indexed.get(id).fbw=feedback;
for (const q of techBank) indexed.set(q.id,q);
// Ne pas ajouter les variantes à QUESTIONS : le tri des niveaux et les blancs
// doivent garder leur contenu. La révision retrouve la formulation jouée.
for (const [topic, rows] of Object.entries(corrections)) {
  for (const row of rows) {
    const base = indexed.get(row[0]);
    const q = moduleQuestion(topic, row, base);
    if(q.part.startsWith('M')) {
      q.coach.w=q.options.map((_,i)=>i===q.answer?null:
        q.type==='vf'?q.just:base.coach?.w?.[i]||base.fbw?.[i]);
    }
    indexed.set(q.id, q);
  }
}
export const byId = id => indexed.get(id);

// ---------- Parcours prédictif : prévision par axe et examens générés ----------
// Construit sur les annales de la partie (examens d'aptitude 2021-2025, concours 2024-2025) : chaque question est
// rattachée à sa notion (conceptFor) ; une notion revient d'autant plus probablement qu'elle est tombée sur
// plusieurs sessions, souvent, et récemment.
const forecastCache = new Map();
/** Axes les plus probables d'une partie : [{ id, title, years, n, score, level: 'high' | 'mid' | 'low' }]. */
export const forecastOf = (partId, max = 5) => forecastFor(partId, questionsOf(partId), max);
/** Même prévision pour une liste de questions quelconque (sous-domaine de la spécification), mise en cache sous `key`. */
export function forecastFor(key, qs, max = 5) {
  if (!forecastCache.has(key)) {
    const ann = qs.filter(isAnnales); const all = new Set(ann.map((q) => q.year)); const last = all.size ? Math.max(...all) : 0;
    const by = new Map();
    for (const q of ann) {
      const c = conceptFor(q); const e = by.get(c.id) || { id: c.id, lang: q.lang, years: new Set(), n: 0 };
      e.years.add(q.year); e.n++; by.set(c.id, e);
    }
    const out = [...by.values()].map((e) => {
      const ys = [...e.years].sort((a, b) => a - b); const recent = ys[ys.length - 1];
      const score = ys.length * 2 + Math.min(e.n, 8) * 0.5 + (recent === last ? 1.5 : recent === last - 1 ? 0.8 : 0);
      return { id: e.id, title: conceptTitle(e.id, e.lang), years: ys, n: e.n, score, cover: ys.length / (all.size || 1) };
    }).sort((a, b) => b.score - a.score || b.n - a.n);
    const top = out[0]?.score || 1;
    out.forEach((e) => { e.level = e.score >= top * 0.75 ? 'high' : e.score >= top * 0.45 ? 'mid' : 'low'; });
    forecastCache.set(key, out);
  }
  return forecastCache.get(key).slice(0, max);
}
export const GEN_SIZE = 10;
/**
 * Examen généré pour une partie, différent à chaque appel : questions du parcours prédictif, puis questions
 * (annales et banque) sur les axes les plus probables, une notion après l'autre, complétées au hasard dans la partie.
 */
export const generatedExam = (partId, opts) => generateFrom(partId, questionsOf(partId), opts);
/** Examen généré à partir d'une liste de questions (clé de cache de la prévision : `key`). */
export function generateFrom(key, qs, { size = GEN_SIZE, rng = Math.random } = {}) {
  const axes = forecastFor(key, qs, 6).map((f) => f.id);
  const picked = new Set(); const out = [];
  const take = (q) => { if (q && !picked.has(q.id) && out.length < size) { picked.add(q.id); out.push(q); } };
  shuffleArr(qs.filter(isPred), rng).slice(0, Math.ceil(size * 0.4)).forEach(take);
  const byAxis = axes.map((id) => shuffleArr(qs.filter((q) => !isPred(q) && conceptFor(q).id === id), rng));
  for (let round = 0; out.length < size && byAxis.some((l) => l.length); round++) byAxis.forEach((l) => take(l.shift()));
  shuffleArr(qs, rng).forEach(take);
  return shuffleArr(out, rng);
}

// ---------- Normalisation ----------
export const normFr = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'");
export const normAr = (s) => String(s || '').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').toLowerCase();
const norm = (lang, s) => (lang === 'ar' ? normAr(s) : normFr(s));

// ---------- Notion, indice, feedbacks ----------
const conceptCache = new Map();
/** Exemple concret de la notion d'une question (dans la langue de la question). */
// Situations professionnelles (groupe S) : chaque question porte sa propre justification tirée des sujets et des
// éléments de réponse officiels ; l'exemple et la référence génériques de la notion n'y ajouteraient qu'un hors-sujet.
// La banque par axes (série 4) suit la même règle : sa référence est l'axe de la question d'origine.
const ownOnly = (q) => q.id.startsWith('q792:') || partById(q.part)?.group === 'S' || q.set === AXES_SET || q.set === PRED_SET;
// Leur référence est le sujet lui-même : « امتحان الكفاءة المهنية 2025 · الثانوي التأهيلي · Q24 ».
const examRef = (q) => {
  if (q.pred) return q.lang === 'ar' ? `مسار تنبؤي · مبني على حوليات ${PRED_FROM} · ${q.ctx}` : `Parcours prédictif · construit sur les annales ${PRED_FROM} · ${q.ctx}`;
  if (q.axis) return `تمرين على محور: ${/^مباراة/.test(q.axis) ? q.axis : `امتحان الكفاءة المهنية ${q.axis}`}`;
  const [y, w = ''] = String(q.exam || '').split(' · ');
  const n = (w.match(/Q\d+/) || [''])[0];
  return `امتحان الكفاءة المهنية ${y} · الثانوي التأهيلي · ${/^notion de/.test(w) ? `مستوحى من ${n} وعناصر الإجابة الرسمية` : n}`;
};
const srcOf = (q, c) => q.src || (ownOnly(q) ? examRef(q) : c.src);
export const exampleFor = (q) => q.example || (q.technical || ownOnly(q) ? '' : (q.lang === 'ar' ? EXAMPLES_AR : EXAMPLES_FR)[conceptFor(q).id] || '');
export const exampleOf = (id, lang) => (lang === 'ar' ? EXAMPLES_AR : EXAMPLES_FR)[id] || '';

export function conceptFor(q) {
  if (conceptCache.has(q.id)) return conceptCache.get(q.id);
  const list = q.lang === 'ar' ? CONCEPTS_AR : CONCEPTS_FR;
  const text = norm(q.lang, q.q + ' ' + q.options[q.answer]);
  const forced = q.lang === 'fr' && (q.notion || CONCEPT_OF[q.id.split('-').slice(0, 3).join('-')]);
  let c = forced ? list.find((k) => k.id === forced) : list.find((k) => k.re.test(text));
  if (!c) { const def = (q.lang === 'ar' ? DEFAULT_AR : DEFAULT_FR)[q.part]; c = list.find((k) => k.id === def) || list[list.length - 1]; }
  conceptCache.set(q.id, c);
  return c;
}
export function distractorOf(q, index) {
  const list = q.lang === 'ar' ? DISTRACTORS_AR : DISTRACTORS_FR;
  const t = norm(q.lang, q.options[index]).trim();
  return list.find((d) => d.re.test(t)) || null;
}
const isNone = (q, i) => NONE_RE.test(q.options[i] || '');

// ---------- Ordre aléatoire à chaque tentative ----------
/** Copie mélangée d'une liste (Fisher-Yates). */
export function shuffleArr(a, rng = Math.random) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
/** Copie de la question avec ses propositions dans un ordre aléatoire, bonne réponse recalculée.
 *  « Aucune de ces réponses » reste en dernier et l'ordre Vrai / Faux ne change pas. */
export function shuffled(q, rng = Math.random) {
  if (q.type === 'vf') return q;
  const idx = q.options.map((_, i) => i);
  const order = [...shuffleArr(idx.filter((i) => !isNone(q, i)), rng), ...idx.filter((i) => isNone(q, i))];
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer), order };
}

const T = {
  fr: {
    praise: ['Excellent !', 'Bien joué !', 'Parfait !', 'Exact !', 'Bravo !', 'Juste !'],
    praiseLate: ['C’est ça, au deuxième essai !', 'Bien rattrapé !'],
    wrong: ['Pas tout à fait…', 'Presque…', 'Ce n’est pas ça.'],
    reveal: 'La bonne réponse',
    retry: 'Relis l’énoncé et compare les options restantes. Tu peux demander un indice.',
    off: 'Cette option ne répond pas au cœur de la question : repère d’abord la notion en jeu dans l’énoncé.',
    none: 'Aucune proposition ne convient : la bonne réponse n’est pas parmi les options A à D.',
    elim: (l, o, lab) => `Élimine d’abord ${l} « ${o} » : ${lab}.`,
  },
  ar: {
    praise: ['ممتاز!', 'أحسنت!', 'جواب صحيح!', 'رائع!', 'بالضبط!'],
    praiseLate: ['صحيح في المحاولة الثانية!', 'استدراك موفق!'],
    wrong: ['ليس تماما…', 'قريب…', 'ليس هذا هو الجواب.'],
    reveal: 'الجواب الصحيح',
    retry: 'أعد قراءة السؤال وقارن الاقتراحات المتبقية. يمكنك طلب تلميح.',
    off: 'هذا الاقتراح لا يجيب عن جوهر السؤال: حدد أولا المفهوم المقصود في نص السؤال.',
    none: 'لا يوجد اقتراح صحيح بين أ و د، لذلك الجواب هو الاختيار الأخير (هـ).',
    elim: (l, o, lab) => `استبعد أولا ${l}) «${o}»: ${lab}.`,
  },
};
const pick = (arr, seed = 0) => arr[Math.abs(seed) % arr.length];
const cut = (s, n = 70) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

/** Fiche de notion de l'indice : intitulé, définition, caractéristiques et carte de leçon qui la traite. */
export function notionOf(id, q) {
  const n = q.lang === 'fr' ? NOTIONS_FR[id] : null;
  if (!n) return null;
  const lesson = partById(q.part)?.lesson || [];
  const i = lesson.findIndex((c) => c.ids?.includes(id));
  return { title: conceptTitle(id, q.lang), def: n.def, traits: n.traits, card: i < 0 ? null : { n: i + 1, t: lesson[i].t } };
}

/** Indice : principe à mobiliser (notion) + une élimination argumentée quand c'est possible. */
export function hintFor(q) {
  const c = conceptFor(q); const t = T[q.lang];
  let elim = null; let elimAr = '';
  for (let i = 0; i < q.options.length; i++) {
    if (i === q.answer || isNone(q, i)) continue;
    const d = distractorOf(q, i);
    if (d && d.id !== 'aucune') {
      elim = t.elim(letters(q.lang)[i], cut(q.options[i], 60), d.label);
      if (q.lang === 'fr') elimAr = T.ar.elim(letters('fr')[i], cut(trAr(q.options[i]) || q.options[i], 60), trAr(d.label) || d.label);
      break;
    }
  }
  // Réponse attendue et sa justification : l'indice explique la notion puis montre la bonne réponse.
  const mark = q.type === 'vf' ? '' : letters(q.lang)[q.answer];
  const opt = q.options[q.answer];
  const why = [isNone(q, q.answer) ? t.none : null, q.just || c.why].filter(Boolean).join(' ');
  const answer = { mark, text: opt, why };
  if (q.lang === 'fr') {
    answer.textAr = trAr(opt) || (q.type === 'vf' ? (q.answer === 0 ? 'صحيح' : 'خطأ') : opt.replace(/(d) ?h/g, '$1 س'));
    answer.whyAr = [isNone(q, q.answer) ? T.ar.none : null, trAr(q.just) || trAr(c.why)].filter(Boolean).join(' ');
  }
  // Étapes de l'indice, de la plus large à la plus proche de la réponse ; la bonne réponse vient en dernier.
  // Questions d'annales : indices rédigés pour la question. Autres questions : piste de la notion, puis élimination.
  const steps = q.coach ? q.coach.h.slice() : [c.hint, elim].filter(Boolean);
  const stepsAr = q.lang === 'fr' ? (q.coach ? steps.map(trAr) : [trAr(c.hint), elimAr]) : [];
  return { text: c.hint, elim, src: srcOf(q, c), textAr: q.lang === 'fr' ? trAr(c.hint) : '', elimAr, notion: notionOf(c.id, q), answer,
    steps, stepsAr, coached: !!q.coach, key: q.coach?.k || '' };
}
/** Indice de l'option affichée dans l'ordre d'origine (les propositions sont mélangées à chaque tentative). */
const origIndex = (q, i) => (q.order ? q.order[i] : i);
/** Feedback rédigé pour l'option fausse choisie (questions d'annales), sinon null. */
export const coachWrong = (q, chosen) => {
  const o = origIndex(q, chosen); if (chosen === q.answer) return null;
  return q.coach?.w?.[o] || q.fbw?.[o] || null;
};
/** Vrai si la question a un feedback rédigé pour elle : on n'ajoute pas alors l'explication générale de la notion. */
const ownFb = (q) => !!(q.coach || q.fbw);

/** Feedback d'une bonne réponse. */
export function correctFeedback(q, attempt = 1) {
  const c = conceptFor(q); const t = T[q.lang]; const seed = q.num + attempt;
  const body = [];
  if (isNone(q, q.answer)) body.push(t.none);
  if (q.just) body.push(q.just);
  if (!ownFb(q)) body.push(c.why); // annales : justification et « À retenir » rédigés pour la question
  const fb = { ok: true, title: attempt > 1 ? pick(t.praiseLate, seed) : pick(t.praise, seed), body, ex: exampleFor(q), src: srcOf(q, c), key: q.coach?.k || '' };
  if (q.lang === 'fr') {
    fb.titleAr = attempt > 1 ? pick(T.ar.praiseLate, seed) : pick(T.ar.praise, seed);
    // Sans traduction du feedback rédigé, la pastille arabe garde l'explication de la notion.
    const justAr = q.just ? trAr(q.just) : '';
    fb.bodyAr = [isNone(q, q.answer) ? T.ar.none : null, justAr || null, ownFb(q) && (justAr || q.coach) ? null : trAr(c.why)].filter(Boolean);
    fb.exAr = trAr(fb.ex);
  }
  return fb;
}

/** Feedback d'une mauvaise réponse : sans révéler au premier essai, avec la réponse ensuite. */
export function wrongFeedback(q, chosen, attempt = 1) {
  const c = conceptFor(q); const t = T[q.lang]; const d = distractorOf(q, chosen);
  // Message rédigé pour cette option (annales) en priorité, sinon message générique du distracteur.
  const own = coachWrong(q, chosen);
  const msg = own || d?.msg || null;
  const msgAr = q.lang === 'fr' ? (own ? trAr(own) : d ? trAr(d.msg) : '') : '';
  const body = [];
  if (msg) body.push(msg);
  else if (attempt < 2) body.push(t.off);
  if (attempt < 2) {
    body.push(t.retry);
    const fb = { ok: false, reveal: false, title: pick(t.wrong, q.num), body, src: own ? null : d?.src || null };
    if (q.lang === 'fr') { fb.titleAr = pick(T.ar.wrong, q.num); fb.bodyAr = [msgAr || (msg ? '' : T.ar.off), T.ar.retry].filter(Boolean); }
    return fb;
  }
  // Vrai/faux : la lettre n'a pas de sens, on donne directement « Vrai » ou « Faux ».
  const L = q.type === 'vf' ? '' : letters(q.lang)[q.answer] + '. ';
  body.unshift(`${t.reveal} : ${L}${q.options[q.answer]}`);
  if (isNone(q, q.answer)) body.push(t.none);
  if (q.just && q.just!==msg) body.push(q.just);
  if (!ownFb(q)) body.push(c.why);
  const fb = { ok: false, reveal: true, title: pick(t.wrong, q.num), body, ex: exampleFor(q), src: srcOf(q, c), key: q.coach?.k || '' };
  if (q.lang === 'fr') {
    fb.titleAr = pick(T.ar.wrong, q.num);
    fb.bodyAr = [`${T.ar.reveal} : ${L}${trAr(q.options[q.answer]) || q.options[q.answer]}`, msgAr || null,
      isNone(q, q.answer) ? T.ar.none : null, q.just ? trAr(q.just) || null : null, ownFb(q) && (trAr(q.just) || q.coach) ? null : trAr(c.why)].filter(Boolean);
    fb.exAr = trAr(fb.ex);
  }
  return fb;
}

// ---------- Rangs et badges ----------
export const RANKS = [
  { xp: 0, fr: 'Candidat', icon: '🌱' }, { xp: 150, fr: 'Stagiaire', icon: '📗' }, { xp: 400, fr: 'Enseignant débutant', icon: '🧑‍🏫' },
  { xp: 900, fr: 'Enseignant confirmé', icon: '🎓' }, { xp: 1800, fr: 'Formateur', icon: '🏅' }, { xp: 3200, fr: 'Expert didacticien', icon: '🏆' },
  { xp: 5000, fr: 'Inspecteur pédagogique', icon: '👑' },
];
export const rankOf = (xp) => { let r = RANKS[0], next = null; for (let i = 0; i < RANKS.length; i++) { if (xp >= RANKS[i].xp) { r = RANKS[i]; next = RANKS[i + 1] || null; } } return { ...r, next }; };

export const BADGES = [
  { id: 'positioned', icon: '🧭', t: 'Je sais où j’en suis', d: 'Passer l’évaluation diagnostique des compétences.' },
  { id: 'first-lesson', icon: '📖', t: 'Première leçon', d: 'Terminer une leçon.' },
  { id: 'first-level', icon: '🚩', t: 'Premier niveau', d: 'Terminer un niveau.' },
  { id: 'perfect', icon: '💎', t: 'Sans faute', d: 'Terminer un niveau sans erreur ni indice.' },
  { id: 'combo10', icon: '⚡', t: 'Combo ×10', d: 'Enchaîner 10 bonnes réponses.' },
  { id: 'streak3', icon: '🔥', t: 'Trois jours de suite', d: 'Réviser trois jours consécutifs.' },
  { id: 'streak7', icon: '🌋', t: 'Une semaine de feu', d: 'Réviser sept jours consécutifs.' },
  { id: 'q100', icon: '💯', t: 'Cent questions', d: 'Répondre à 100 questions.' },
  { id: 'q400', icon: '🧠', t: 'Quatre cents questions', d: 'Répondre à 400 questions.' },
  { id: 'goal', icon: '🎯', t: 'Objectif du jour', d: `Gagner ${DAILY_GOAL} XP dans la journée.` },
  { id: 'review', icon: '♻️', t: 'Erreurs corrigées', d: 'Réussir 10 questions en révision.' },
  { id: 'group-D', icon: '🎯', t: 'Didacticien', d: 'Terminer toutes les parties de didactique.' },
  { id: 'group-M', icon: '💻', t: 'Maître du programme', d: 'Terminer les quatre modules du TC.' },
  { id: 'group-A', icon: '🧠', t: 'عالم التربية', d: 'إنهاء كل محاور علوم التربية.' },
  { id: 'group-S', icon: '🔎', t: 'محلل الوضعيات', d: 'إنهاء كل محاور دراسة الوضعيات المهنية.' },
  { id: 'blanc70', icon: '📜', t: 'Prêt pour le jour J', d: 'Obtenir au moins 14/20 à l’examen blanc.' },
];

// ---------- État du joueur ----------
const today = (d = new Date()) => d.toISOString().slice(0, 10);
const dayDiff = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
export function freshState() {
  return { v: 1, xp: 0, lessons: {}, levels: {}, levelSeen: {}, seen: {}, review: [], answered: 0, reviewWins: 0,
    bestCombo: 0, badges: {}, day: today(), dayXp: 0, streak: 0, lastDay: null, notifs: [], unread: 0, blanc: [], sysNotif: false, position: [], sit: {}, sitDraft: {}, spec: {}, specExam: [] };
}

export function createExamStore(storage, pid = 'invite') {
  const KEY = 'infoplay.examen.v1.' + pid;
  let s;
  try { s = { ...freshState(), ...JSON.parse(storage?.getItem(KEY) || 'null') }; } catch { s = freshState(); }
  // Questions retirées ou renumérotées (banque par axes) : on ne garde à revoir que celles qui existent encore.
  s.review = (s.review || []).filter(id => indexed.has(id));
  const listeners = new Set();
  const save = () => { try { if (!storage) return false; storage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } };
  const notify = (kind, title, text, icon = '🔔') => {
    const n = { id: Date.now() + Math.random(), kind, title, text, icon, at: new Date().toISOString() };
    s.notifs.unshift(n); s.notifs = s.notifs.slice(0, 40); s.unread++;
    listeners.forEach((f) => f(n));
    return n;
  };
  const award = (id) => {
    if (s.badges[id]) return;
    const b = BADGES.find((x) => x.id === id); if (!b) return;
    s.badges[id] = new Date().toISOString();
    notify('badge', 'Nouveau badge : ' + b.t, b.d, b.icon);
  };
  // Passage à un nouveau jour : série de jours et objectif quotidien.
  const rollDay = () => {
    const d = today();
    if (s.day !== d) { s.day = d; s.dayXp = 0; }
  };
  const touchStreak = () => {
    const d = today();
    if (s.lastDay === d) return;
    s.streak = s.lastDay && dayDiff(s.lastDay, d) === 1 ? s.streak + 1 : 1;
    s.lastDay = d;
    if (s.streak > 1) notify('streak', `Série de ${s.streak} jours 🔥`, 'Continue chaque jour pour garder ta flamme allumée.', '🔥');
    if (s.streak >= 3) award('streak3');
    if (s.streak >= 7) award('streak7');
  };
  const gain = (n) => {
    if (n <= 0) return;
    rollDay(); touchStreak();
    const before = rankOf(s.xp).fr;
    const hadGoal = s.dayXp >= DAILY_GOAL;
    s.xp += n; s.dayXp += n;
    if (!hadGoal && s.dayXp >= DAILY_GOAL) { notify('goal', 'Objectif du jour atteint 🎯', `${DAILY_GOAL} XP gagnés aujourd’hui. Bravo !`, '🎯'); award('goal'); }
    const r = rankOf(s.xp);
    if (r.fr !== before) notify('rank', `Nouveau rang : ${r.fr}`, `Tu as atteint ${r.xp} XP.`, r.icon);
  };
  const groupDone = (g) => PARTS.filter((p) => p.group === g).every((p) => partProgress(p.id).done);
  function partProgress(id) {
    const lv = levelsOf(id); const done = lv.filter((_, k) => s.levels[id + ':' + k]).length;
    const stars = lv.reduce((a, _, k) => a + (s.levels[id + ':' + k]?.stars || 0), 0);
    return { levels: lv.length, count: done, stars, maxStars: lv.length * 3, lesson: !!s.lessons[id], ratio: lv.length ? done / lv.length : 0, done: done === lv.length && lv.length > 0 };
  }
  const api = {
    get state() { return s; },
    subscribe(f) { listeners.add(f); return () => listeners.delete(f); },
    save,
    notify(kind, title, text, icon) { const n = notify(kind, title, text, icon); save(); return n; },
    markRead() { s.unread = 0; save(); },
    setSysNotif(v) { s.sysNotif = !!v; save(); },
    partProgress,
    // Les annales forment une piste à part : leur premier niveau est ouvert d'emblée.
    // Tous les niveaux sont accessibles ; « conseillé » marque seulement le prochain niveau du parcours.
    isLevelOpen(id, k) { return k >= 0 && k < levelsOf(id).length; },
    isLevelNext(id, k) { return !s.levels[id + ':' + k] && (k === 0 || isYearStart(id, k) || k === predStart(id) || !!s.levels[id + ':' + (k - 1)]); },
    /**
     * Ordre des questions d'un niveau : toujours tiré au hasard parmi les questions de CE niveau, mais celles
     * qui n'ont pas encore été affichées dans le cycle en cours passent d'abord. Quitter puis revenir reprend
     * donc par les questions manquantes : toutes finissent par être vues.
     */
    levelOrder(id, k, qs, rng = Math.random) {
      const key = id + ':' + k; const ids = new Set(qs.map((q) => q.id));
      let shown = (s.levelSeen[key] || []).filter((x) => ids.has(x));
      if (shown.length >= qs.length) shown = [];
      s.levelSeen[key] = shown;
      const done = new Set(shown);
      return [...shuffleArr(qs.filter((q) => !done.has(q.id)), rng), ...shuffleArr(qs.filter((q) => done.has(q.id)), rng)];
    },
    /** Note qu'une question du niveau a été affichée ; le cycle repart à zéro quand tout a été vu. */
    markShown(id, k, qid, total) {
      const key = id + ':' + k; const shown = s.levelSeen[key] || (s.levelSeen[key] = []);
      if (!shown.includes(qid)) shown.push(qid);
      if (shown.length >= total) s.levelSeen[key] = [];
      save();
    },
    levelShown(id, k) { return (s.levelSeen[id + ':' + k] || []).slice(); },
    lessonCard(id) { gain(XP.lessonCard); save(); },
    lessonDone(id) {
      const first = !s.lessons[id];
      s.lessons[id] = new Date().toISOString();
      if (first) { gain(XP.lessonDone); award('first-lesson'); notify('unlock', 'Niveau 1 conseillé', `${partById(id)?.title || id} : les questions t’attendent.`, '➡️'); }
      save();
    },
    /** Enregistre une réponse. Retourne les XP gagnés. */
    answer(q, { ok, attempt, combo, hinted, review }) {
      rollDay();
      s.answered++;
      let xp = 0;
      if (ok) {
        xp = attempt === 1 ? XP.first : XP.second;
        xp += Math.min(XP.comboMax, Math.max(0, combo - 1) * XP.comboStep);
        if (hinted) xp = Math.max(1, xp - XP.hint);
        if (review) { s.reviewWins++; s.review = s.review.filter((x) => x !== q.id); if (s.reviewWins >= 10) award('review'); }
      } else if (attempt === 1 && !s.review.includes(q.id)) {
        s.review.push(q.id);
      }
      s.seen[q.id] = (s.seen[q.id] || 0) + 1;
      if (combo > s.bestCombo) s.bestCombo = combo;
      if (combo >= 10) award('combo10');
      if (s.answered >= 100) award('q100');
      if (s.answered >= 400) award('q400');
      gain(xp); save();
      return xp;
    },
    levelDone(id, k, { firstTry, total, hints, mistakes }) {
      const ratio = total ? firstTry / total : 0;
      const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : 1;
      const prev = s.levels[id + ':' + k];
      s.levels[id + ':' + k] = { stars: Math.max(stars, prev?.stars || 0), at: new Date().toISOString() };
      award('first-level');
      if (!mistakes && !hints) award('perfect');
      const lv = levelsOf(id);
      if (!prev && k + 1 < lv.length) notify('unlock', `Niveau ${k + 2} conseillé`, partById(id)?.title || id, '➡️');
      const g = id[0];
      if (groupDone(g)) award('group-' + g);
      save();
      return stars;
    },
    /** Enregistre une évaluation diagnostique des compétences ; les questions ratées rejoignent la révision. */
    positionDone(result, missedIds = []) {
      const first = !s.position?.length;
      s.position = [result, ...(s.position || [])].slice(0, 5);
      for (const id of missedIds) if (!s.review.includes(id)) s.review.push(id);
      gain(first ? 30 : 10);
      award('positioned');
      const prio = result.priorities.length;
      notify('position', 'Bilan diagnostique prêt', prio ? `${prio} partie(s) prioritaire(s) : ton parcours est réordonné.` : 'Aucune lacune majeure : passe aux niveaux et à l’examen blanc.', '🧭');
      save();
    },
    get lastPosition() { return s.position?.[0] || null; },
    /** kind : 'express' (20 QCM), 't1q' (test 1, 60 QCM), 't1r' (test 1 rédigé), 't2' (test 2, 70 QCM). */
    blancDone(score, kind = 'express') {
      s.blanc.unshift({ score, kind, at: new Date().toISOString() }); s.blanc = s.blanc.slice(0, 20);
      gain(Math.round(score * 3));
      if (score >= 14) award('blanc70');
      save();
    },
    /** Situation du test 1 terminée (entraînement ou examen blanc) : dernière note et meilleure note. */
    situationDone(id, score) {
      const prev = s.sit[id];
      s.sit[id] = { score, best: Math.max(score, prev?.best ?? 0), at: new Date().toISOString() };
      save();
    },
    /** Brouillon d'une situation (réponses en cours) : rien n'est perdu si l'on quitte la page. */
    situationDraft(key, draft) { if (draft == null) delete s.sitDraft[key]; else s.sitDraft[key] = draft; save(); },
    getSituationDraft(key) { return s.sitDraft[key] || null; },
    /** Sous-plateforme « spécification 2026 » : résultat au premier essai de chaque question (1 juste, 0 fausse). */
    specMark(id, ok) { if (!(id in s.spec)) s.spec[id] = ok ? 1 : 0; else if (ok) s.spec[id] = 1; save(); },
    /** Examen blanc conforme à la spécification : note /20 et détail par domaine { PSY: [justes, total], … }. */
    specExamDone(score, byDomain) {
      s.specExam.unshift({ score, byDomain, at: new Date().toISOString() }); s.specExam = s.specExam.slice(0, 20);
      gain(Math.round(score * 3)); if (score >= 14) award('blanc70');
      save();
    },
    reset() { s = freshState(); save(); },
    // Rappel à l'ouverture : objectif non atteint ou erreurs à revoir.
    greet() {
      rollDay();
      const d = today();
      if (s.lastDay && s.lastDay !== d && dayDiff(s.lastDay, d) > 1 && s.streak > 1) {
        notify('streak', 'Ta série s’est arrêtée', 'Réponds à quelques questions aujourd’hui pour relancer ta flamme.', '🧯');
        s.streak = 0;
      }
      if (s.review.length >= 5 && s._greetReview !== d) { s._greetReview = d; notify('review', `${s.review.length} questions à revoir`, 'La révision espacée fixe durablement ce que tu as raté.', '♻️'); }
      save();
    },
  };
  return api;
}

// ---------- Examen blanc ----------
// 20 questions, réparties comme l'épreuve : la didactique pèse le plus lourd.
export function blancSet(rng = Math.random) {
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // Format de l'épreuve : QCM à cinq propositions uniquement (pas de vrai/faux ni de phrases à trous).
  const from = (g, n) => shuffle(QUESTIONS.filter((x) => x.part[0] === g && x.type === 'qcm')).slice(0, n);
  return shuffle([...from('D', 12), ...from('M', 4), ...from('A', 4)]);
}

// ---------- Examen 2026 : format officiel ----------
// Note ministérielle 115x26 du 27/11/2026 (secondaire qualifiant, accès au 1er grade) : samedi 19 décembre 2026,
// deux tests écrits de 3 heures, coefficient 1 chacun, notés sur 20 ; toute note inférieure à 5/20 est éliminatoire.
export const EXAM_2026 = {
  date: '2026-12-19', label: 'Samedi 19 décembre 2026', eliminatory: 5,
  source: 'Note ministérielle 115x26 du 27 novembre 2026',
  tests: {
    t1: { n: 1, ar: 'دراسة وضعية أو وضعيات مهنية', fr: 'Étude de situation(s) professionnelle(s)', time: '9 h – 12 h', minutes: 180 },
    t2: { n: 2, ar: 'علوم التربية وديداكتيك مادة التخصص', fr: 'Sciences de l’éducation et didactique de l’informatique', time: '14 h 30 – 17 h 30', minutes: 180 },
  },
};
export const isEliminated = (score) => score < EXAM_2026.eliminatory;
const shuffleWith = (a, rng) => shuffleArr(a, rng);
const qcmOf = (pred) => QUESTIONS.filter((x) => x.type === 'qcm' && x.options.length === 5 && pred(x));

// Test 1, format 2025 : 60 QCM sur des situations professionnelles, barème croissant comme le sujet de 2025
// (Q1–Q10 : 1 point, Q11–Q30 : 1,25, Q31–Q60 : 1,5 ; total 80 ramené sur 20).
export const T1_SIZE = 60;
export const t1Weight = (i) => (i < 10 ? 1 : i < 30 ? 1.25 : 1.5);
export function test1QcmSet(rng = Math.random) {
  return shuffleWith(qcmOf((x) => x.part[0] === 'S'), rng).slice(0, T1_SIZE);
}
// Test 2 : spécification officielle du CNEE (session de décembre 2026, informatique, qualifiant) : QCM, 3 h ;
// composante 1 sciences de l'éducation 20 % (psychologie 40, sociologie 40, évaluation et soutien 20),
// composante 2 didactique de l'informatique 80 % (planification, gestion, évaluation, remédiation : 25 % chacun ;
// la maîtrise du curriculum fait partie de l'axe 1). 70 QCM comme en 2025 : 14 + 56.
export const T2_SPEC = 'Spécification du test 2, CNEE, session de décembre 2026';
export const T2_PLAN = { A1: 6, A2: 5, A7: 3, D1: 8, M: 6, D2: 14, D3: 14, D4: 14 };
export const T2_SIZE = Object.values(T2_PLAN).reduce((t, n) => t + n, 0);
export function test2Set(rng = Math.random) {
  const used = new Set();
  const from = (id, n) => {
    const pick = shuffleWith(qcmOf((x) => (id === 'M' ? x.part[0] === 'M' : x.part === id) && !used.has(x.id)), rng).slice(0, n);
    pick.forEach((x) => used.add(x.id)); return pick;
  };
  const edu = ['A1', 'A2', 'A7'].flatMap((id) => from(id, T2_PLAN[id]));
  const dida = ['D1', 'M', 'D2', 'D3', 'D4'].flatMap((id) => from(id, T2_PLAN[id]));
  return [...shuffleWith(edu, rng), ...shuffleWith(dida, rng)];
}
const round = (x, step) => Math.round(x / step) * step;
/** Note sur 20 d'un test de QCM : `weight(i)` donne le barème de la question i (1 par défaut). */
export function scoreQcm(set, answers, weight = () => 1) {
  let got = 0; let max = 0;
  set.forEach((q, i) => { const w = weight(i); max += w; if (answers[i] === q.answer) got += w; });
  return max ? round((got / max) * 20, 0.25) : 0;
}
/** Note d'une situation rédigée : QCM corrigés automatiquement, questions ouvertes notées par la grille cochée. */
export function scoreSituation(sit, answers) {
  return round(sit.questions.reduce((t, q, i) => {
    const a = answers[i] || {};
    if (q.type === 'qcm') return t + (a.choice === q.a ? q.pts : 0);
    return t + q.grid.reduce((s, [, p], k) => s + (a.checked?.includes(k) ? p : 0), 0);
  }, 0), 0.25);
}

// ---------- Évaluation diagnostique des compétences (test de positionnement) ----------
// 30 questions de type examen, pondérées comme l'épreuve : 3 par axe de didactique, 2 par module du TC,
// 2 pour les axes principaux de sciences de l'éducation (A1, A2, A7) et 1 pour les axes complémentaires.
export const POSITION_PLAN = { D1: 3, D2: 3, D3: 3, D4: 3, M1: 2, M2: 2, M3: 2, M4: 2, A1: 2, A2: 2, A3: 1, A4: 1, A5: 1, A6: 1, A7: 2 };
export const MASTERY_BANDS = [
  { min: 0.75, id: 'ok', fr: 'Maîtrisé', icon: '✅' },
  { min: 0.4, id: 'mid', fr: 'À consolider', icon: '🟠' },
  { min: 0, id: 'low', fr: 'Prioritaire', icon: '🔴' },
];
export const bandOf = (ratio) => MASTERY_BANDS.find((b) => ratio >= b.min);
export const LEVELS_POS = [
  { min: 0.8, fr: 'Prêt pour l’examen', icon: '🏆', text: 'Tu maîtrises l’essentiel. Entraîne-toi surtout avec les niveaux avancés et l’examen blanc.' },
  { min: 0.6, fr: 'Avancé', icon: '🎓', text: 'Bonne base. Consolide les parties orange, puis passe à l’examen blanc.' },
  { min: 0.4, fr: 'Intermédiaire', icon: '📗', text: 'Des acquis réels mais des lacunes à combler. Suis le parcours recommandé, en commençant par les parties prioritaires.' },
  { min: 0, fr: 'Débutant', icon: '🌱', text: 'Reprends les leçons dans l’ordre recommandé : elles posent les notions que l’examen interroge.' },
];
export const levelOfScore = (ratio) => LEVELS_POS.find((l) => ratio >= l.min);

/** Tire les questions du test : série « niveau examen 2025 » d'abord, une notion différente par question. */
export function positionSet(rng = Math.random) {
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const out = [];
  for (const [part, n] of Object.entries(POSITION_PLAN)) {
    const pool = questionsOf(part);
    const ordered = [...shuffle(pool.filter((q) => q.set === 1 || q.set === AXES_SET)), ...shuffle(pool.filter((q) => q.set === 0))];
    const picked = []; const seen = new Set();
    for (const q of ordered) { const c = conceptFor(q).id; if (seen.has(c)) continue; seen.add(c); picked.push(q); if (picked.length === n) break; }
    for (const q of ordered) { if (picked.length === n) break; if (!picked.includes(q)) picked.push(q); }
    out.push(...picked);
  }
  return out;
}

/**
 * Analyse les réponses (index choisi, ou null pour « je ne sais pas »).
 * Retourne le score global, le détail par groupe et par partie, les notions à revoir et le parcours conseillé.
 */
export function analyzePosition(set, answers) {
  const parts = {}; const groups = {}; const missed = []; const concepts = new Map();
  set.forEach((q, i) => {
    const ok = answers[i] === q.answer;
    (parts[q.part] ||= { ok: 0, n: 0 }); parts[q.part].n++; if (ok) parts[q.part].ok++;
    const g = q.part[0]; (groups[g] ||= { ok: 0, n: 0 }); groups[g].n++; if (ok) groups[g].ok++;
    if (!ok) {
      missed.push(q.id);
      const c = conceptFor(q);
      const k = q.lang + ':' + c.id;
      if (!concepts.has(k)) concepts.set(k, { id: c.id, lang: q.lang, part: q.part, why: c.why, ex: exampleOf(c.id, q.lang), src: c.src, unknown: answers[i] == null });
    }
  });
  const ok = set.filter((q, i) => answers[i] === q.answer).length;
  const unknown = answers.filter((a) => a == null).length;
  const ratio = set.length ? ok / set.length : 0;
  const partList = Object.entries(parts).map(([id, v]) => ({ id, ...v, ratio: v.n ? v.ok / v.n : 0, band: bandOf(v.n ? v.ok / v.n : 0).id }));
  const order = { low: 0, mid: 1, ok: 2 };
  // Parcours conseillé : parties prioritaires, puis à consolider ; la didactique (80 % de l'épreuve) passe d'abord à égalité.
  const weight = (id) => (id[0] === 'D' ? 0 : id[0] === 'M' ? 1 : 2);
  const path = partList.filter((p) => p.band !== 'ok').sort((a, b) => order[a.band] - order[b.band] || a.ratio - b.ratio || weight(a.id) - weight(b.id)).map((p) => p.id);
  return {
    at: new Date().toISOString(), ok, total: set.length, unknown, score: Math.round(ratio * 200) / 10, ratio,
    level: levelOfScore(ratio).fr,
    groups: Object.fromEntries(Object.entries(groups).map(([g, v]) => [g, { ...v, ratio: v.ok / v.n }])),
    parts: Object.fromEntries(partList.map((p) => [p.id, { ok: p.ok, n: p.n, band: p.band }])),
    priorities: partList.filter((p) => p.band === 'low').map((p) => p.id),
    path, gaps: [...concepts.values()], missed,
  };
}
