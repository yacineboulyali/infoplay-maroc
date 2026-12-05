// Sous-plateforme « Spécification 2026 » : le test 2 (علوم التربية وديداكتيك المعلوميات, qualifiant) organisé exactement
// selon la grille du CNEE, session de décembre 2026. Chaque question de la banque est rangée dans un sous-domaine de la
// spécification (classement par mots-clés, puis par notion, puis par partie), et les sous-domaines peu couverts sont
// complétés par des questions et des fiches rédigées pour eux (data/spec-2026.js).
import { QUESTIONS, conceptFor, normFr, normAr } from './engine.js';
import { SPEC_EXTRA_Q, SPEC_FICHES } from './data/spec-2026.js';
import { SPEC_CONCEPTS } from './data/spec-concepts.js';

export const SPEC_SOURCE = 'CNEE · توصيفات الاختبارات الكتابية لامتحانات الكفاءة المهنية, دورة دجنبر 2026 · المعلوميات';

// Taxonomie officielle : 2 composantes, 7 domaines principaux, 26 sous-domaines.
export const SPEC = [
  { id: 'C1', lang: 'ar', weight: 20, title: 'المكون الأول: علوم التربية', note: 'باللغة العربية · أسئلة الاختيار من متعدد', domains: [
    { id: 'PSY', weight: 40, title: 'سيكولوجيا التربية', color: '#7c3aed', subs: [
      { id: 'P1', title: 'نظريات التعلم والمقاربات البيداغوجية' },
      { id: 'P2', title: 'النمو واستراتيجيات اكتساب المعارف' },
      { id: 'P3', title: 'تقاطع علم النفس التربوي مع علم النفس العصبي والمعرفي' },
      { id: 'P4', title: 'صعوبات التعلم وعوائقه' }] },
    { id: 'SOC', weight: 40, title: 'سوسيولوجيا التربية وسيكوسوسيولوجيا التربية', color: '#0891b2', subs: [
      { id: 'S1', title: 'الثقافة المدرسية ووظائف المدرسة' },
      { id: 'S2', title: 'المحددات الاجتماعية للفشل الدراسي' },
      { id: 'S3', title: 'دينامية الجماعة وأشكال التواصل' },
      { id: 'S4', title: 'القيادة وتقنيات التنشيط' }] },
    { id: 'EVA', weight: 20, title: 'التقويم والدعم التربويان', color: '#d97706', subs: [
      { id: 'E1', title: 'القياس والتقويم' },
      { id: 'E2', title: 'الدعم التربوي' }] }] },
  { id: 'C2', lang: 'fr', weight: 80, title: 'Composante 2 : didactique de l’informatique', note: 'En français · QCM', domains: [
    { id: 'AX1', weight: 25, title: 'Axe 1 · Planification des apprentissages', color: '#2563eb', subs: [
      { id: '1.1', title: 'Maîtrise du curriculum : fondements, concepts et orientations' },
      { id: '1.2', title: 'Intégration pertinente des TIC' },
      { id: '1.3', title: 'Conception de scénarios pédagogiques' },
      { id: '1.4', title: 'Analyse et évaluation de scénarios pédagogiques' }] },
    { id: 'AX2', weight: 25, title: 'Axe 2 · Gestion des apprentissages', color: '#059669', subs: [
      { id: '2.1', title: 'Gestion de l’espace, du temps, du groupe classe, du matériel et des logiciels' },
      { id: '2.2', title: 'Gestion de l’hétérogénéité' },
      { id: '2.3', title: 'Mise en œuvre en situation normale' },
      { id: '2.4', title: 'Adaptation aux contraintes et aux imprévus' },
      { id: '2.5', title: 'Analyse et évaluation d’une mise en œuvre' }] },
    { id: 'AX3', weight: 25, title: 'Axe 3 · Évaluation des apprentissages', color: '#dc2626', subs: [
      { id: '3.1', title: 'Types d’évaluation' },
      { id: '3.2', title: 'Conception de situations d’évaluation pratiques ou théoriques' },
      { id: '3.3', title: 'Techniques de correction' },
      { id: '3.4', title: 'Analyse des épreuves et des copies' }] },
    { id: 'AX4', weight: 25, title: 'Axe 4 · Remédiation', color: '#9333ea', subs: [
      { id: '4.1', title: 'Collecte et analyse des erreurs significatives' },
      { id: '4.2', title: 'Conception de dispositifs de remédiation' },
      { id: '4.3', title: 'Analyse et évaluation des dispositifs de remédiation' }] }] }];

export const SPEC_SUBS = SPEC.flatMap((c) => c.domains.flatMap((d) => d.subs.map((s) => ({ ...s, comp: c.id, domain: d.id, lang: c.lang, color: d.color, domainTitle: d.title }))));
export const subById = (id) => SPEC_SUBS.find((s) => s.id === id);
export const domainById = (id) => SPEC.flatMap((c) => c.domains).find((d) => d.id === id);

// ---------- Classement ----------
// Arabe : règles dans l'ordre, la première qui correspond gagne (les plus spécifiques d'abord).
const AR_RULES = [
  ['P3', /الدماغ|عصب|الذاكره|ذاكره|الانتباه|معالجه المعلومات|الحمل المعرفي|علم النفس المعرفي|المعرفيه الحديثه/],
  ['P4', /صعوبات|عسر|اضطراب|فرط الحركه|عائق|عوائق|باشلار|اعاقه|التوحد|ديسلكسيا/],
  ['S4', /القياده|القائد|ديمقراطي|تسلطي|فوضوي|التنشيط|المنشط|العصف الذهني|لعب الادوار|فيليبس|الندوه/],
  ['S3', /ديناميه|مورينو|السوسيوغرام|السوسيومتري|الجماعه|التواصل|تواصل|الاتصال/],
  ['S2', /بورديو|راس المال|اعاده الانتاج|بودون|الهدر|الفشل الدراسي|تكافؤ الفرص|بيغماليون|الاصل الاجتماعي|اللامساواه/],
  ['S1', /دوركايم|وظائف المدرسه|وظيفه المدرسه|التنشئه|الثقافه المدرسيه|المنهاج الخفي|بارسونز|الحياه المدرسيه|المؤسسه الاجتماعيه/],
  ['E2', /الدعم|المعالجه|العلاج/],
  ['E1', /التقويم|تقويم|القياس|قياس|الصدق|الثبات|التنقيط|الامتحان|الاختبار/],
  ['P2', /النمو|مراحل|اريكسون|فرويد|المراهق|ما وراء المعرفه|استراتيجيات|الذكاءات|الدافعيه|برونر|بياجي/],
  ['P1', /سلوكي|بافلوف|سكينر|بنائي|فيكوتسكي|فيجوتسكي|المقاربه بالكفايات|مونتيسوري|نظريه|الجشطالت|التعلم/],
];
const AR_DEFAULT = { A1: 'P1', A2: 'S1', A7: 'E1' };

// Français : mots-clés prioritaires, puis notion (concept), puis partie.
const FR_KEYS = [
  ['3.4', /\bcopies?\b|analyse (d'une|de l'|des) epreuve|epreuve propose|resultats? de la classe|taux de reussite|items? (le|la)? plus|indice de (difficulte|discrimination)/],
  ['4.3', /(evaluer|efficacite|bilan|reussite) (d'un|du|de la|des) (dispositif|remediation|soutien)|remediation (a-t-elle|est-elle|efficace|reussie)/],
  ['1.2', /\btic\b|\btice\b|numerique|plateforme|\bent\b|moodle|simulateur|logiciel educatif|outil (numerique|en ligne)|video ?projecteur|tableau (blanc )?interactif/],
  ['2.2', /heterogen|niveaux differents|eleves (en difficulte|rapides|avances)|rythmes? differents?/],
  ['2.4', /imprevu|panne|coupure|ne fonctionne(nt)? (pas|plus)|reseau tombe|plus de courant|imprevisible|absence de connexion|salle indisponible/],
  ['2.1', /gestion du temps|gestion de l'espace|disposition (de la salle|des postes)|\bsalle\b|nombre de postes|binomes?|groupes? de travail|materiel|logiciels? installes?/],
  ['2.5', /analyser (la|une) (seance|mise en oeuvre)|apres la seance|retour reflexif|autoanalyse|praticien reflexif/],
  ['1.4', /analyser? (ce|le|un) (scenario|plan|fiche|deroulement)|coherence (de la|du) (fiche|scenario)|incoherence/],
];
const FR_CONCEPT = {
  '1.1': ['officiel', 'competence', 'programme', 'transposition', 'ipo', 'structures', 'internet', 'reseaux', 'peripheriques', 'logiciels', 'ram', 'texte', 'pensee', 'affectation', 'esprit'],
  '1.2': ['numerique', 'outils', 'tableur'],
  '1.3': ['objectif', 'planification', 'prerequis', 'methodes', 'strategies', 'active', 'sp', 'psr', 'variable', 'debranche', 'triangle', 'integration', 'bloom'],
  '1.4': ['alignement'],
  '2.1': ['modalites', 'cooperatif', 'discipline'],
  '2.2': ['differenciation', 'zpd'],
  '2.3': ['consigne', 'questionnement', 'contrat', 'institutionnalisation', 'etayage', 'motivation'],
  '2.4': ['panne'],
  '2.5': ['topaze', 'jourdain', 'glissement', 'devolution'],
  '3.1': ['fonctions', 'normcrit', 'autoeval'],
  '3.2': ['critere', 'validite', 'tests', 'transfert'],
  '3.3': ['grille', 'halo', 'feedback', 'regle23'],
  '4.1': ['erreur', 'obstacles', 'representations'],
  '4.2': ['remediation'],
};
const CONCEPT_SUB = Object.fromEntries(Object.entries(FR_CONCEPT).flatMap(([s, ids]) => ids.map((c) => [c, s])));
const FR_DEFAULT = { D1: '1.3', D2: '2.3', D3: '3.1', D4: '4.2', M1: '1.1', M2: '1.1', M3: '1.1', M4: '1.1' };

const cache = new Map();
// Sous-domaine de la spécification d'une question de la banque, ou null si elle sort du périmètre du test 2
// (déontologie A3, orientation A5, situations S : elles relèvent du test 1 ou d'autres axes).
export function specOf(q) {
  if (q.spec) return q.spec;
  if (cache.has(q.id)) return cache.get(q.id);
  let s = null;
  const g = q.part[0];
  if (q.lang === 'ar' && g === 'A') {
    const t = normAr(q.q + ' ' + q.options[q.answer]);
    s = (AR_RULES.find(([, re]) => re.test(t)) || [])[0] || AR_DEFAULT[q.part] || null;
    // Vie scolaire, inclusion : seulement ce qui touche la spécification ; A3/A5 n'y entrent que par un mot-clé fort.
    if (['A3', 'A4', 'A5'].includes(q.part) &&!['S1', 'S2', 'S3', 'S4', 'P4'].includes(s)) s = null;
  } else if (q.lang === 'fr' && (g === 'D' || g === 'M')) {
    const t = normFr(q.q + ' ' + q.options[q.answer]);
    s = (FR_KEYS.find(([, re]) => re.test(t)) || [])[0] || CONCEPT_SUB[conceptFor(q).id] || FR_DEFAULT[q.part] || null;
    // Une copie ou une épreuve n'a de sens en 3.4 que pour une question de l'axe évaluation.
    if (s === '3.4' && q.part !== 'D3') s = CONCEPT_SUB[conceptFor(q).id] || FR_DEFAULT[q.part];
  }
  cache.set(q.id, s);
  return s;
}

const POOL = [...QUESTIONS, ...SPEC_EXTRA_Q];
let bySub = null;
export function specIndex() {
  if (bySub) return bySub;
  bySub = Object.fromEntries(SPEC_SUBS.map((s) => [s.id, []]));
  for (const q of POOL) { const s = specOf(q); if (s && bySub[s]) bySub[s].push(q); }
  return bySub;
}
export const specQuestions = (subId) => specIndex()[subId] || [];
export const specByQid = (id) => POOL.find((q) => q.id === id);
export const ficheOf = (subId) => SPEC_FICHES[subId] || [];
/** Concepts des auteurs rattachés au sous-domaine : [{ who, items: [{ c, d, ex }] }]. */
export const conceptsOf = (subId) => SPEC_CONCEPTS[subId] || [];
export const conceptCount = (subId) => conceptsOf(subId).reduce((t, a) => t + a.items.length, 0);

// ---------- Examen blanc conforme à la spécification ----------
// 70 QCM : 14 en sciences de l'éducation (20 %) répartis 40/40/20, puis 56 en didactique (80 %), 14 par axe.
// Dans chaque domaine les sous-domaines tournent pour qu'aucun ne soit oublié.
export const SPEC_PLAN = { PSY: 6, SOC: 5, EVA: 3, AX1: 14, AX2: 14, AX3: 14, AX4: 14 };
export const SPEC_SIZE = Object.values(SPEC_PLAN).reduce((t, n) => t + n, 0);
export function specExamSet(rng = Math.random) {
  const idx = specIndex(); const out = [];
  const shuf = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  for (const [dom, n] of Object.entries(SPEC_PLAN)) {
    const subs = shuf(domainById(dom).subs.map((s) => s.id));
    const pools = Object.fromEntries(subs.map((s) => [s, shuf(idx[s].filter((q) => q.type === 'qcm' && q.options.length === 5))]));
    let k = 0; let guard = 0; const picked = [];
    while (picked.length < n && guard++ < 500) { const s = subs[k++ % subs.length]; const q = pools[s].shift(); if (q) picked.push(q); }
    out.push(...picked);
  }
  return out;
}

// Couverture : nombre de questions par sous-domaine et part déjà réussie au premier essai.
export function specCoverage(st) {
  const idx = specIndex();
  return SPEC_SUBS.map((s) => {
    const qs = idx[s.id]; const seen = qs.filter((q) => q.id in (st?.state.spec || {})).length;
    const ok = qs.filter((q) => st?.state.spec?.[q.id] === 1).length;
    return { ...s, total: qs.length, seen, ok, fiches: ficheOf(s.id).length, concepts: conceptCount(s.id) };
  });
}
