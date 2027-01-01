// Module « Examen professionnel » : interface mobile first, sobre (seules des barres de progression,
// sans XP, cœurs, combos, séries, rangs ni badges), feedback en feuille glissant du bas. Routes : #/examen/…
import { h } from '../utils/dom.js';
import { workshop } from './ateliers.js';
import { unitLinks, unitLesson, unitSimulation, correctionSimulation } from './specialite.js';
import { laboratory } from './labs/player.js';
import { technicalCards } from './data/tech-lessons.js';
import { enrichCard } from './data/tech-errors.js';
import { technicalSeries } from './data/tech-series.js';
import { workshops, sets } from './data/ateliers.js';
import { examCardImg, examIcon } from './icon.js';
import { simPlayer } from './sim.js';
import { PART_LARGE } from './data/examen-parts-lg.js';
import { SIMS } from './data/sims/index.js';

// Explication pas à pas de la carte : l'illustration ouvre la simulation (étape d'accroche), puis les étapes animées.
// Sans simulation, la carte garde son illustration seule. Une carte sans illustration propre reprend la grande
// illustration de sa partie (512 px), pour que chaque leçon s'ouvre sur une image.
function lessonSim(p, i, card) {
  if (p.extra || card.technical) return unitSimulation(card, p.color);
  const own = examIcon(examCardImg(p, i), null, { size: 512, scene: true });
  const big = PART_LARGE[`part-${p.id}`];
  const img = own && typeof own !== 'string' ? own
    : big ? h('img', { class: 'ex-illustration ex-illustration-scene', src: big, loading: 'lazy', decoding: 'async', width: 512, height: 512, alt: '' }) : own;
  const sim = SIMS[`${p.id}:${card.t}`];
  if (!sim) return img;
  // La couverture n'a pas de légende : le paragraphe de la carte, juste en dessous, dit déjà la même chose.
  const cover = img && typeof img !== 'string' ? { node: img, c: '' } : null;
  return simPlayer(sim, { color: p.color, lang: p.lang, cover, title: card.t });
}
import { audio } from '../audio/audio.js';
import { GROUPS, PARTS, partById } from './data/parts.js';
import {
  QUESTIONS, levelsOf, annalesStart, levelYear, isYearStart, levelName, letters, hintFor, correctFeedback, wrongFeedback, createExamStore,
  blancSet, byId, conceptFor, predStart, isPredLevel, PRED_FROM, forecastOf, forecastFor, generatedExam, generateFrom, GEN_SIZE, isPred,
  positionSet, analyzePosition, shuffleArr, shuffled, bandOf, levelOfScore, MASTERY_BANDS, POSITION_PLAN, exampleFor,
  EXAM_2026, isEliminated, T1_SIZE, T2_PLAN, T2_SIZE, t1Weight, test1QcmSet, test2Set, scoreQcm, scoreSituation,
} from './engine.js';
import { seriesOf } from './data/diplome-series.js';
import { SITUATIONS_INFO, SITUATIONS_TRAINING, situationById } from './data/situations-info.js';
import { questionSituation } from './data/question-situations.js';
import { PROJECT_CONTEXT, PROJECT_QUESTIONS } from './data/project-quick.js';
import { SPEC, SPEC_SOURCE, SPEC_PLAN, SPEC_SIZE, subById, domainById, specOf, specQuestions, specExamSet, specCoverage, ficheOf, conceptsOf } from './spec.js';
import { conceptTitle } from './data/concept-titles.js';
import { LESSON_EXAMPLES } from './data/lesson-examples.js';
import { trBtn, trLine, trBlock, trOpt } from './tr-ui.js';
import { trAr } from './i18n.js';
import { sfx, sfxOn, setSfx } from './sfx.js';
import { renderNotes, NOTES_GLOBAL, notesOf } from './notes.js';
import { roueView, miniWheel } from './roue.js';
import { PIONEERS as ROUAD } from './data/rouad.js';

// Encadré « Exemple » : un cas concret qui accompagne chaque explication.
function exampleBox(text, lang, label, ar) {
  if (!text) return null;
  return h('div', { class: 'ex-example' }, h('b', null, label || (lang === 'ar' ? '🧪 مثال' : '🧪 Exemple')), h('p', null, text), trLine(text, lang, ar));
}
import { visual } from './visuals.js';
import { themeButton, themePicker } from '../utils/theme.js';
import { textSizeControl, textSizeMini } from '../utils/textsize.js';

const BASE = '#/examen';
const go = (p) => { location.hash = p; };
const L = {
  fr: { check: 'Vérifier', next: 'Continuer', retry: 'Réessayer', hint: 'Indice', got: 'J’ai compris', src: 'Source', elim: 'Élimination',
    step: (n) => `Indice ${n}`, more: 'Indice suivant', confirm: 'Confirmer', stay: 'Fermer', close: 'Fermer et rester sur la question', answer: 'Voir la correction', review: 'Revoir l’explication', show: 'Voir la réponse', tryFirst: 'Essaie de répondre avec cet indice, ou demande le suivant.' },
  ar: { check: 'تحقق', next: 'متابعة', retry: 'أعد المحاولة', hint: 'تلميح', got: 'فهمت', src: 'المرجع', elim: 'استبعاد',
    step: (n) => `التلميح ${n}`, more: 'التلميح التالي', confirm: 'تأكيد', stay: 'إغلاق', close: 'إغلاق والبقاء في السؤال', answer: 'عرض التصحيح', review: 'إعادة قراءة الشرح', show: 'عرض الجواب', tryFirst: 'حاول الإجابة بهذا التلميح، أو اطلب التلميح التالي.' },
};
const vibrate = (p) => { try { navigator.vibrate?.(p); } catch {} };
const langAttrs = (lang) => (lang === 'ar' ? { dir: 'rtl', lang: 'ar' } : { dir: 'ltr', lang: 'fr' });

// ---------- Stockage ----------
// Le moteur calcule encore XP, séries et badges, mais l'interface ne les montre plus :
// pas de notification, pas de récompense, seulement la progression.
const stores = new Map();
function storeFor(pid) {
  if (stores.has(pid)) return stores.get(pid);
  let ls = null; try { ls = window.localStorage; } catch {}
  const st = createExamStore(ls, pid);
  stores.set(pid, st);
  return st;
}
// Progression globale : niveaux terminés sur l'ensemble des parties.
function overall(st) {
  let done = 0; let total = 0;
  for (const p of PARTS) { const pr = st.partProgress(p.id); done += pr.count; total += pr.levels; }
  return { done, total, ratio: total ? done / total : 0 };
}
function progBar(ratio, label) {
  const pct = Math.round(Math.min(1, ratio) * 100);
  return h('span', { class: 'ex-prog', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct), 'aria-label': label || null }, h('i', { style: `--w:${pct}%` }));
}

// ---------- Feuille glissant du bas ----------
function openSheet(content, { tone = 'info', lang = 'fr', label = '' } = {}) {
  const sheet = h('div', { class: 'ex-sheet ex-sheet-' + tone, role: 'dialog', 'aria-modal': 'true', 'aria-label': label, ...langAttrs(lang) }, h('span', { class: 'ex-grab', 'aria-hidden': 'true' }), content);
  const bg = h('div', { class: 'ex-sheet-bg ex-layer' }, sheet);
  document.body.append(bg);
  requestAnimationFrame(() => bg.classList.add('open'));
  const close = () => { window.removeEventListener('hashchange',close); bg.classList.remove('open'); setTimeout(() => bg.remove(), 320); };
  window.addEventListener('hashchange',close,{once:true});
  bg.addEventListener('click', (e) => { if (e.target === bg && tone === 'info') close(); });
  setTimeout(() => sheet.querySelector('button')?.focus(), 60);
  return { close, sheet };
}

// ---------- Éléments communs ----------
function topbar(st, { title = 'Examen pro', back = null } = {}) {
  return h('header', { class: 'ex-top' },
    back ? h('a', { class: 'ex-back', href: back, 'aria-label': 'Retour' }, '←') : h('a', { class: 'ex-back ex-home', href: '#/profils', 'aria-label': 'Accueil InfoPlay' }, '🏠'),
    h('h1', { tabindex: '-1' }, title),
    topMenu(),
    h('div', { class: 'ex-chips' }, roueLink(), themeButton()),
    h('a', { class: 'ex-avatar' + (activeTab() === 'profil' ? ' on' : ''), href: BASE + '/profil', title: 'Profil', 'aria-label': 'Mon profil' }, navIcon('profil')));
}
// Icône de l'en-tête : accès libre (sans mot de passe) à la roue des pionniers.
export function roueLink(cls = 'ex-roue-btn') {
  return h('a', { class: cls, href: BASE + '/roue', title: 'عجلة الرواد · مجانا', 'aria-label': 'عجلة الرواد (مجانا)' }, miniWheel('rw-ico'));
}
// Onglet actif, déduit de l'adresse.
function activeTab() {
  const hs = location.hash;
  if (hs.includes('/spec')) return 'spec';
  if (hs.includes('/revision')) return 'rev';
  if (hs.includes('/blanc')) return 'blanc';
  if (hs.includes('/situations')) return 'sit';
  if (hs.includes('/profil')) return 'profil';
  if (hs.includes('/diagnostic') || hs.includes('/positionnement')) return 'diag';
  return 'hub';
}
// Menu horizontal de l'en-tête (ordinateur) : remplace la barre latérale.
function topMenu() {
  const on = activeTab();
  const it = (id, icon, label, href) => h('a', { class: 'ex-tnav-i' + (on === id ? ' on' : ''), href, title: label, 'aria-current': on === id ? 'page' : null }, navIcon(icon), h('span', null, label));
  return h('nav', { class: 'ex-tnav', 'aria-label': 'Menu du module' },
    it('hub', 'hub', 'Parcours', BASE), it('diag', 'diag', 'Diagnostic', BASE + '/diagnostic'),
    it('sit', 'sit', 'Test 1 · Situations', BASE + '/situations'),
    it('spec', 'spec', 'Test 2 · Spécification', BASE + '/spec'),
    it('rev', 'rev', 'Révision', BASE + '/revision'), it('blanc', 'blanc', 'Examen blanc', BASE + '/blanc'));
}
// Icônes plates monochromes (trait = couleur du texte), dessinées dans le code.
const NAV_ICONS = {
  hub: '<path d="M3 6.5 9 3.5l6 3 6-3v14l-6 3-6-3-6 3z"/><path d="M9 3.5v14M15 6.5v14"/>',
  rev: '<path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.5"/><path d="M20 3.5v5h-5"/>',
  blanc: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h4.5"/>',
  diag: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  spec: '<path d="M9 4h6v3H9z"/><path d="M15 5.5h2.5A1.5 1.5 0 0 1 19 7v12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5V7a1.5 1.5 0 0 1 1.5-1.5H9"/><path d="m8.5 13 2 2 4-4.5"/>',
  sit: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M7 8.5h6M7 12h10"/>',
  profil: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
};
function navIcon(id) {
  const span = h('span', { class: 'ex-nav-ico', 'aria-hidden': 'true' });
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${NAV_ICONS[id]}</svg>`;
  return span;
}
function bottomNav(active) {
  const it = (id, label, href) => h('a', { class: 'ex-nav-i' + (active === id ? ' on' : ''), href, 'aria-current': active === id ? 'page' : null }, navIcon(id), h('small', null, label));
  return h('nav', { class: 'ex-nav', 'aria-label': 'Navigation du module' },
    it('hub', 'Parcours', BASE), it('spec', 'Test 2', BASE + '/spec'), it('rev', 'Révision', BASE + '/revision'), it('blanc', 'Examen blanc', BASE + '/blanc'), it('profil', 'Profil', BASE + '/profil'));
}
function ring(ratio, size = 64, stroke = 7, label = '') {
  const r = (size - stroke) / 2; const c = 2 * Math.PI * r;
  const wrap = h('span', { class: 'ex-ring-g', style: `width:${size}px;height:${size}px` });
  wrap.innerHTML = `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="bg" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="fg" stroke-width="${stroke}" stroke-dasharray="${c}" stroke-dashoffset="${c}" style="--to:${c * (1 - Math.min(1, ratio))}"/></svg>`;
  wrap.append(h('span', { class: 'ex-ring-l' }, label));
  return wrap;
}

// ---------- Accueil du module ----------
function nextStep(st) {
  const pos = st.lastPosition;
  if (!pos) return { href: BASE + '/diagnostic', label: 'Diagnostic des compétences', part: null };
  // Le parcours conseillé par le test passe en premier, puis l'ordre normal des parties.
  const ordered = [...pos.path.map(partById).filter(Boolean), ...PARTS.filter((p) => !pos.path.includes(p.id))];
  for (const p of ordered) {
    const pr = st.partProgress(p.id);
    if (!pr.lesson) return { href: `${BASE}/p/${p.id}/lecon`, label: `Leçon · ${p.short}`, part: p };
    if (!pr.done) return { href: `${BASE}/p/${p.id}/n/${pr.count}`, label: `${p.short} · niveau ${pr.count + 1}`, part: p };
  }
  return { href: BASE + '/blanc', label: 'Examen blanc', part: null };
}
function hub(st) {
  const s = st.state; const all = overall(st);
  const nx = nextStep(st);
  const hero = h('section', { class: 'ex-hero' },
    h('div', { class: 'ex-rank ex-overall' },
      h('div', null, h('small', null, 'Ma progression'), h('b', null, `${Math.round(all.ratio * 100)} %`),
        progBar(all.ratio, 'Progression globale'),
        h('small', null, `${all.done}/${all.total} niveaux terminés`))));
  const cta = h('a', { class: 'ex-cta', href: nx.href }, h('span', { 'aria-hidden': 'true' }, '▶'), h('span', null, h('small', null, 'Continuer'), h('b', null, nx.label)));
  const quick = h('div', { class: 'ex-quick' },
    h('a', { class: 'ex-qk', href: BASE + '/revision' }, h('span', { 'aria-hidden': 'true' }, examIcon('screen-review', '♻️', { size: 28 })), h('b', null, String(s.review.length)), h('small', null, 'à revoir')),
    h('a', { class: 'ex-qk', href: BASE + '/blanc' }, h('span', { 'aria-hidden': 'true' }, examIcon('screen-blanc', '📜', { size: 28 })), h('b', null, s.blanc[0] ? `${s.blanc[0].score}/20` : '—'), h('small', null, 'examen blanc')));
  const renderGroup = (g) => h('section', { class: 'ex-group', ...langAttrs(g.lang) },
    h('header', null, h('span', { class: 'ex-gico', 'aria-hidden': 'true' }, examIcon(`group-${g.id}`, g.icon, { size: 40 })), h('div', null, h('h2', null, g.title), h('p', null, g.sub, trLine(g.sub, g.lang))), trBtn(g.lang)),
    // Grille de grandes cartes : l'illustration domine, puis le nom, l'avancement et le statut du diagnostic.
    g.id === 'S' ? situationsTile(st) : null,
    h('ol', { class: 'ex-pgrid' }, PARTS.filter((p) => p.group === g.id).map((p, i) => {
      const pr = st.partProgress(p.id); const ar = p.lang === 'ar';
      const src = PART_LARGE[`part-${p.id}`];
      return h('li', { style: `--i:${i}` }, h('a', { class: 'ex-pcard' + (pr.done ? ' done' : ''), href: `${BASE}/p/${p.id}`, style: `--c:${p.color}`, ...langAttrs(p.lang) },
        h('span', { class: 'ex-pcard-img' },
          src ? h('img', { src, alt: '', loading: 'lazy', decoding: 'async', width: 512, height: 512 }) : h('span', { class: 'ex-pcard-emo', 'aria-hidden': 'true' }, p.icon),
          pr.done ? h('span', { class: 'ex-pcard-done', 'aria-label': ar ? 'منجز' : 'Terminé' }, '✓') : null),
        h('span', { class: 'ex-pcard-body' },
          h('b', { class: 'ex-title' }, workshops[p.id] ? p.id+' · '+workshops[p.id][0] : p.title),
          h('small', null, `${pr.lesson ? '📖 ✓ · ' : ''}${pr.count}/${pr.levels} ${ar ? 'مستويات' : 'niveaux'}`),
          progBar(pr.ratio, p.short),
          bandChip(st, p.id))));
    }), g.id === 'S' ? roueTile() : null));
  const groups = GROUPS.map((g) => {
    if (g.id !== 'S') return renderGroup(g);
    const fold = h('details', { class: 'ex-sit-fold', ...langAttrs(g.lang) },
      h('summary', null, h('span', { class: 'ex-fold-title' }, g.title),
        h('span', { class: 'ex-fold-close' }, 'إخفاء القسم')));
    fold.addEventListener('toggle', () => {
      if (fold.open && !fold.querySelector('.ex-group')) fold.append(renderGroup(g));
    });
    return fold;
  });
  // Mobile : une seule colonne. Ordinateur et grande tablette : tableau de bord à gauche, parcours à droite.
  // Mobile : une colonne. Ordinateur : bandeau « candidat » + diagnostic en haut, leçons en grille dessous.
  return [topbar(st, { title: 'Examen professionnel' }), h('div', { class: 'ex-body ex-dash' },
    h('div', { class: 'ex-hubtop' },
      h('section', { class: 'ex-cand', 'aria-label': 'Candidat' },
        h('p', { class: 'ex-intro' }, 'Prépare l’examen d’aptitude professionnelle d’informatique (secondaire qualifiant) : une leçon animée, puis des niveaux de QCM corrigés et expliqués.'),
        hero, h('div', { class: 'ex-cand-row' }, cta, quick)),
      h('section', { class: 'ex-diag', 'aria-label': 'Diagnostic' }, positionCard(st))),
    h('div', { class: 'ex-lessons' }, specTile(st), notesHub(), ...groups)), bottomNav('hub')];
}
// Tuile ronde « عجلة الرواد », sous la dernière partie (المهننة والقيادة التربوية ودور المدرس).
function roueTile() {
  return h('li', { class: 'ex-roue-li' }, h('a', { class: 'ex-roue-card', href: BASE + '/roue', ...langAttrs('ar') },
    miniWheel('rw-tile-wheel'),
    h('span', { class: 'ex-roue-txt' }, h('b', null, 'عجلة الرواد'), h('small', null, `${ROUAD.length} رائدا · أدر، افهم، احفظ`))));
}
// Accès aux situations longues du test 1 (rédaction + auto-évaluation), en tête du groupe S.
function situationsTile(st) {
  const done = SITUATIONS_TRAINING.filter((x) => st.state.sit[x.id]).length;
  return h('a', { class: 'ex-sit-tile', href: BASE + '/situations', ...langAttrs('ar') },
    h('span', { class: 'ex-sit-tile-i', 'aria-hidden': 'true' }, '📝'),
    h('span', null, h('b', null, 'وضعيات مهنية طويلة في المعلوميات · تحرير وتقويم ذاتي'),
      h('small', null, `القسم، العتاد، المتعلمون، المشكل · أسئلة متدرجة مع عناصر الإجابة وشبكة التصحيح · ${done}/${SITUATIONS_TRAINING.length} منجزة`)),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, '‹'));
}
// Fiches transversales : références de la réforme (couleur rouge brun du parcours prédictif).
function notesHub() {
  return h('section', { class: 'ex-group ex-notes-hub', ...langAttrs('ar') },
    h('header', null, h('span', { class: 'ex-gico', 'aria-hidden': 'true' }, '📒'), h('div', null, h('h2', null, 'نوطات المراجعة والمسار التنبؤي'),
      h('p', null, 'القانون الإطار والرؤية والقانون 59.21 في بطاقات تفاعلية. وفي أسفل كل جزء: «مسار تنبؤي وامتحانات مولدة» مبني على حوليات 2021-2025.'))),
    h('div', { class: 'ex-notes-cards' }, Object.values(NOTES_GLOBAL).map((n) => h('a', { class: 'ex-notes-card', href: `${BASE}/notes/${n.id}` },
      h('span', { class: 'ex-notes-card-i', 'aria-hidden': 'true' }, n.icon), h('span', null, h('b', null, n.title), h('small', null, n.sub))))));
}

// ---------- Page d'une partie ----------
const techPaths = new Map();
function techPath(id) {
  if (!workshops[id]) return [];
  if (!techPaths.has(id)) {
    const related=sets(id).flatMap(([,qs])=>qs.filter(q=>q.part?.startsWith('D') && q.year<=2025));
    techPaths.set(id,technicalSeries(id,related));
  }
  return techPaths.get(id);
}
function partPage(st, p) {
  const pr = st.partProgress(p.id); const lv = levelsOf(p.id); const T = L[p.lang];
  const lesson = h('a', { class: 'ex-lesson-tile' + (pr.lesson ? ' done' : ''), href: `${BASE}/p/${p.id}/lecon` },
    h('span', { class: 'ex-lt-ico', 'aria-hidden': 'true' }, pr.lesson ? '✅' : '📖'),
    h('span', null, h('b', null, p.lang === 'ar' ? 'الدرس المختصر' : p.lesson.some((c) => c.keys) ? 'Leçon ciblée' : 'Leçon express'), h('small', null, `${p.lesson.length} ${p.lang === 'ar' ? 'بطاقات متحركة' : 'cartes animées'}`)),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, p.lang === 'ar' ? '‹' : '›'));
  const a0 = annalesStart(p.id); const ar = p.lang === 'ar'; const p0 = predStart(p.id);
  // Leçon rapide en notes : l'essentiel des annales en blocs interactifs (avant la leçon animée).
  const nt = notesOf(p.id);
  const notesTile = nt ? h('a', { class: 'ex-lesson-tile ex-notes-tile', href: `${BASE}/p/${p.id}/notes` },
    h('span', { class: 'ex-lt-ico', 'aria-hidden': 'true' }, '⚡'),
    h('span', null, h('b', null, ar ? 'الدرس السريع · نوطات' : 'Leçon rapide · notes'),
      h('small', null, ar ? `${nt.blocks.length} بطاقات تفاعلية` : `${nt.blocks.length} blocs interactifs`)),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, ar ? '‹' : '›')) : null;
  const node = (qs, k) => {
    const done = st.state.levels[p.id + ':' + k]; const next = st.isLevelNext(p.id, k);
    const ann = a0 >= 0 && k >= a0; const pred = isPredLevel(p.id, k);
    const name = levelName(p.id, k, ar);
    const inner = [h('span', { class: 'ex-node-c', 'aria-hidden': 'true' }, done ? '✓' : pred ? '🔮' : ann ? '📝' : String(k + 1)), h('span', { class: 'ex-node-t' }, h('b', { class: 'ex-title' }, name), h('small', null, ar ? `${qs.length} ${qs.length > 10 ? 'سؤالا' : 'أسئلة'}` : `${qs.length} questions`)), h('span', { class: 'ex-node-go', 'aria-hidden': 'true' }, ar ? '‹' : '›')];
    // Tous les niveaux s'ouvrent ; ceux qui ne sont ni faits ni conseillés restent pâles.
    const state = done ? 'done' : next ? 'open' : 'pending';
    const tip = done ? null : next ? (ar ? 'المستوى الموصى به' : 'Niveau conseillé') : (ar ? 'لم يحن دوره بعد، لكنه متاح' : 'Pas encore à ton programme, mais accessible');
    return h('li', { style: `--i:${k}`, class: (k % 2 ? 'r' : 'l') + (ann ? ' ann' : '') + (pred ? ' pred' : '') },
      h('a', { class: 'ex-lnode ' + state, href: `${BASE}/p/${p.id}/n/${k}`, title: tip }, ...inner));
  };
  const last = p0 >= 0 ? p0 : lv.length;
  const path = h('ol', { class: 'ex-path' }, p.group==='M' ? [] : lv.slice(0, last).flatMap((qs, k) => {
    const nd = node(qs, k);
    if (!isYearStart(p.id, k)) return [nd];
    // Une étiquette par année d'annales : nombre de questions et provenance (examen professionnel, concours d'enseignement).
    const y = levelYear(p.id, k); const yq = lv.filter((_, i) => levelYear(p.id, i) === y).flat();
    const nC = yq.filter((q) => q.contest).length; const nE = yq.length - nC;
    const from = ar
      ? [nE ? 'امتحان الكفاءة المهنية' : '', nC ? 'مباراة التعليم (تصحيح مع التعليل)' : ''].filter(Boolean).join(' و')
      : [nE ? 'examen d’aptitude professionnelle' : '', nC ? 'concours de recrutement (corrigé commenté)' : ''].filter(Boolean).join(' et ');
    const sep = h('li', { class: 'ex-path-sep' }, h('b', null, ar ? `📝 حوليات ${y}` : `📝 Annales ${y}`, h('span', { class: 'ex-sep-n' }, ar ? `${yq.length} سؤالا` : `${yq.length} questions`)),
      h('small', null, ar ? `من مواضيع ${y}: ${from}. مفتوحة مباشرة.` : `Sujets ${y} : ${from}. Accessibles tout de suite.`));
    return [sep, nd];
  }));
  // Même chemin et mêmes cartes. Les clés de série ne décalent aucun niveau existant.
  if(p.group==='M') {
    const items=techPath(p.id);
    const addGroup=(title,series,levels=[])=>{
      const count=series.reduce((sum,s)=>sum+s.questions.length,0)+levels.reduce((sum,i)=>sum+lv[i].length,0);
      if(!count) return;
      path.append(h('li',{class:'ex-path-sep'},h('b',null,title,h('span',{class:'ex-sep-n'},count+' questions'))));
      for(const k of levels) path.append(node(lv[k],k));
      series.forEach((s,i)=>{
        const result=st.state.sit[s.id], draft=st.getSituationDraft(s.id);
        const status=draft?'Reprendre':result?fmtPts(result.best)+'/20':'';
        const done=result&&!draft;
        path.append(h('li',{class:(i%2?'r':'l')+(s.year?' ann':''),style:'--i:'+i},
          h('a',{class:'ex-lnode '+(done?'done':'open'),href:BASE+'/p/'+p.id+'/n/'+s.id},
            h('span',{class:'ex-node-c','aria-hidden':'true'},done?'✓':s.year?'📝':'⚡'),
            h('span',{class:'ex-node-t'},h('b',{class:'ex-title'},s.title),
              h('small',null,[s.questions.length+' question'+(s.questions.length===1?'':'s'),status].filter(Boolean).join(' · '))),
            h('span',{class:'ex-node-go','aria-hidden':'true'},'›'))));
      });
    };
    addGroup('Questions rapides · entraînement',items.filter(s=>!s.year));
    const indices=lv.slice(0,last).map((_,i)=>i);
    addGroup('Niveaux du tronc commun',[],indices.filter(i=>!levelYear(p.id,i)));
    const years=new Set([...items.map(s=>s.year),...indices.map(i=>levelYear(p.id,i))].filter(Boolean));
    for(const year of [...years].sort((a,b)=>b-a)){
      addGroup('📝 Annales '+year,items.filter(s=>s.year===year),indices.filter(i=>levelYear(p.id,i)===year));
    }
  }
  const series = seriesOf(p.id);
  if (series.length) {
    const count = series.reduce((sum, s) => sum + s.questions.length, 0);
    path.append(h('li', { class: 'ex-path-sep' },
      h('b', null, ar ? 'الترقية بالشهادة' : 'Promotion sur diplôme',
        h('span', { class: 'ex-sep-n' }, count + (ar ? ' سؤالا' : ' questions')))));
    series.forEach((s, i) => {
      const result = st.state.sit[s.id];
      const draft = st.getSituationDraft(s.id);
      const status = draft ? (ar ? 'متابعة' : 'Reprendre') : result ? fmtPts(result.best) + '/20' : '';
      const label = s.questions.length + (ar ? ' سؤالا' : ' questions');
      const n = last + i;
      path.append(h('li', { class: n % 2 ? 'r' : 'l', style: '--i:' + i },
        h('a', { class: 'ex-lnode ' + (result && !draft ? 'done' : 'open'), href: BASE + '/p/' + p.id + '/n/' + s.id },
          h('span', { class: 'ex-node-c', 'aria-hidden': 'true' }, result && !draft ? '✓' : String(i + 1)),
          h('span', { class: 'ex-node-t' }, h('b', { class: 'ex-title' }, s.title),
            h('small', null, [label, status].filter(Boolean).join(' · '))),
          h('span', { class: 'ex-node-go', 'aria-hidden': 'true' }, ar ? '‹' : '›'))));
    });
  }
  // En bas de chaque partie : parcours prédictif (axes probables, questions rédigées) et examens générés.
  const predLv = p0 >= 0 ? lv.slice(p0).map((qs, i) => node(qs, p0 + i)) : [];
  return [topbar(st, { title: p.short, back: BASE }), h('div', { class: 'ex-body ex-split', style: `--c:${p.color}`, ...langAttrs(p.lang) },
    h('aside', { class: 'ex-side' },
      // Sur téléphone, la grande illustration de la partie ouvre la page (bandeau masqué au-delà de 700 px).
      PART_LARGE[`part-${p.id}`] ? h('div', { class: 'ex-phead-hero', 'aria-hidden': 'true' }, h('img', { src: PART_LARGE[`part-${p.id}`], alt: '', width: 512, height: 512, decoding: 'async' })) : null,
      h('section', { class: 'ex-phead' }, h('span', { class: 'ex-phead-ico', 'aria-hidden': 'true' }, examIcon(`part-${p.id}`, p.icon, { size: 36 })), h('div', null, h('h2', null, p.title), h('p', null, p.weight, trLine(p.weight, p.lang))),
        h('div', { class: 'ex-phead-stats' }, trBtn(p.lang), h('span', null, `${pr.count}/${pr.levels} ${ar ? 'مستويات' : 'niveaux'}`), bandChip(st, p.id, true)),
        progBar(pr.ratio, ar ? 'التقدم' : 'Progression de la partie')),
      notesTile,
      p.id === 'S2' ? h('a', { class: 'ex-lesson-tile', href: BASE + '/p/S2/quick' },
        h('span', { class: 'ex-lt-ico', 'aria-hidden': 'true' }, '📝'),
        h('span', null, h('b', null, 'أسئلة سريعة · نموذج مشروع المؤسسة المندمج'), h('small', null, PROJECT_QUESTIONS.length + ' أسئلة مع التصحيح')),
        h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, '‹')) : null,
      lesson,
      workshop(p.id),
      unitLinks(p, BASE, st),
      !pr.lesson ? h('p', { class: 'ex-tip' }, p.lang === 'ar' ? '💡 ابدأ بالدرس: يهيئك للأسئلة.' : '💡 Commence par la leçon : elle prépare aux questions.') : null),
    h('div', { class: 'ex-main' }, path, predictBlock({ lang: p.lang, forecast: forecastOf(p.id), levels: predLv, predCount: lv.flat().filter(isPred).length, genHref: `${BASE}/p/${p.id}/gen` }))), bottomNav('hub')];
}

// ---------- Parcours prédictif et examens générés (bas de chaque partie, rouge brun) ----------
const PRED_LEVEL = { ar: { high: 'مرجح جدا', mid: 'مرجح', low: 'ممكن' }, fr: { high: 'très probable', mid: 'probable', low: 'possible' } };
/** Bloc placé en bas de chaque partie : axes probables d'après les annales, niveaux de questions rédigées, examen généré. */
function predictBlock(o) {
  const ar = o.lang === 'ar'; const lg = ar ? 'ar' : 'fr'; const fc = o.forecast || []; const top = fc[0]?.score || 1;
  const nPred = o.predCount || 0;
  return h('section', { class: 'ex-predict', ...langAttrs(o.lang) },
    h('header', { class: 'ex-predict-head' },
      h('h2', null, ar ? '🔮 مسار تنبؤي وامتحانات مولدة' : '🔮 Parcours prédictif et examens générés'),
      h('p', null, ar
        ? `مبني على التجارب السابقة: حوليات ${PRED_FROM} (الامتحان المهني ومباريات التعليم). المحور الذي سقط في عدة دورات، وبكثرة، وحديثا، هو الأرجح أن يعود.`
        : `Construit sur les sessions passées : annales ${PRED_FROM} (examen d’aptitude et concours). Un axe tombé à plusieurs sessions, souvent et récemment, a le plus de chances de revenir.`)),
    fc.length ? h('div', { class: 'ex-predict-fc' }, h('h3', null, ar ? 'المحاور المرجحة في هذا الجزء' : 'Axes les plus probables de cette partie'),
      h('ol', null, fc.map((f) => h('li', { class: 'ex-fc-' + f.level },
        h('span', { class: 'ex-fc-t' }, h('b', null, f.title), h('em', null, PRED_LEVEL[lg][f.level])),
        h('span', { class: 'ex-fc-bar', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round((f.score / top) * 100)}%` })),
        h('small', null, ar ? `سقط في ${f.years.join('، ')} · ${f.n} ${f.n > 10 ? 'سؤالا' : f.n > 2 ? 'أسئلة' : 'سؤال'}` : `Tombé en ${f.years.join(', ')} · ${f.n} question${f.n > 1 ? 's' : ''}`))))) : null,
    o.levels?.length ? h('div', { class: 'ex-predict-lv' }, h('h3', null, ar ? `أسئلة مقترحة على هذه المحاور (${nPred})` : `Questions proposées sur ces axes (${nPred})`),
      h('ol', { class: 'ex-path' }, o.levels)) : null,
    h('div', { class: 'ex-predict-gen' },
      h('span', { class: 'ex-predict-gen-i', 'aria-hidden': 'true' }, '🎲'),
      h('span', null, h('b', null, ar ? `امتحان مولد · ${GEN_SIZE} أسئلة` : `Examen généré · ${GEN_SIZE} questions`),
        h('small', null, ar ? 'أسئلة مقترحة وأسئلة من الحوليات والبنك على المحاور المرجحة، بترتيب الاحتمال. يتغير الامتحان في كل مرة.' : 'Questions proposées, puis annales et banque sur les axes probables, par ordre de probabilité. Un nouvel examen à chaque fois.')),
      h('a', { class: 'ex-btn ex-pred-btn', href: o.genHref }, ar ? 'ولّد امتحانا' : 'Générer un examen')));
}

// ---------- Leçon rapide en notes ----------
function notesPage(st, p) {
  const ar = p.lang === 'ar'; const k0 = predStart(p.id);
  const seen = levelsOf(p.id).flat().filter(isPred).slice(0, 4);
  const note = { ...notesOf(p.id), title: p.title, sub: ar ? 'الدرس السريع: كل ما سقط أو يُحتمل أن يسقط في الامتحان' : 'Leçon rapide : ce qui est tombé et ce qui peut tomber', lang: p.lang, color: p.color, icon: '⚡' };
  return [topbar(st, { title: ar ? 'الدرس السريع' : 'Leçon rapide', back: `${BASE}/p/${p.id}` }),
    h('div', { class: 'ex-body', ...langAttrs(p.lang) }, renderNotes(note, { base: BASE, seen, letters: letters(p.lang),
      predHref: k0 >= 0 ? `${BASE}/p/${p.id}/n/${k0}` : null, predLabel: ar ? 'مسار تنبؤي' : 'Parcours prédictif',
      lessonHref: `${BASE}/p/${p.id}/lecon`, lessonLabel: ar ? 'الدرس المختصر (بطاقات متحركة)' : 'Leçon animée' }),
      p.id === 'S2' ? projectQuickQuestions() : null), bottomNav('hub')];
}
function projectQuickQuestions() {
  const root = h('section', { class: 'ex-card ex-lcard', ...langAttrs('ar'), 'aria-label': 'أسئلة سريعة حول نموذج مشروع المؤسسة' });
  const body = h('div', { class: 'ex-sit-blocks' });
  let index = 0;
  let score = 0;

  function renderQuestion() {
    const question = PROJECT_QUESTIONS[index];
    const heading = h('h3', { tabindex: '-1' }, (index + 1) + '/' + PROJECT_QUESTIONS.length + ' · ' + question.prompt);
    const feedback = h('p', { role: 'status' });
    const next = h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: true, onclick: () => {
      index++;
      if (index < PROJECT_QUESTIONS.length) { renderQuestion(); return; }
      const result = h('h3', { tabindex: '-1' }, 'النتيجة: ' + score + '/' + PROJECT_QUESTIONS.length);
      body.replaceChildren(result, h('button', { type: 'button', class: 'ex-btn', onclick: reset }, 'أعد التمرين'));
      result.focus();
    } }, index + 1 < PROJECT_QUESTIONS.length ? 'السؤال التالي' : 'عرض النتيجة');
    const options = h('div', { class: 'ex-opts' }, question.options.map((option, choice) =>
      h('button', { type: 'button', class: 'ex-opt', onclick: () => {
        const correct = choice === question.answer;
        if (correct) score++;
        [...options.children].forEach((button, i) => {
          button.disabled = true;
          if (i === question.answer) button.classList.add('ok');
          else if (i === choice) button.classList.add('ko');
        });
        feedback.className = 'ex-sit-fb ' + (correct ? 'ok' : 'ko');
        feedback.textContent = (correct ? 'إجابة صحيحة. ' : 'الجواب الصحيح: ' + question.options[question.answer] + '. ') + question.explanation;
        next.disabled = false;
        next.focus({ preventScroll: true });
      } }, h('span', { class: 'ex-letter' }, letters('ar')[choice]), h('span', null, option))));
    body.replaceChildren(heading, options, feedback, next);
    heading.focus();
  }

  function reset() {
    index = 0;
    score = 0;
    body.replaceChildren(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: renderQuestion }, 'انتقل إلى الأسئلة'));
    body.querySelector('button')?.focus({ preventScroll: true });
  }

  root.append(
    h('h2', null, 'أسئلة سريعة · نموذج مشروع المؤسسة المندمج'),
    h('section', { class: 'ex-sit-block' }, h('h3', null, 'الوضعية المهنية'), h('p', null, PROJECT_CONTEXT),
      h('small', null, 'المصدر: رهان إصلاح المدرسة المغربية، ص. 332–347')),
    body);
  reset();
  return root;
}

function globalNotesPage(st, note) {
  return [topbar(st, { title: note.lang === 'ar' ? 'نوطات المراجعة' : 'Fiches', back: BASE }),
    h('div', { class: 'ex-body', ...langAttrs(note.lang) }, renderNotes(note, { base: BASE })), bottomNav('hub')];
}

// ---------- Lecteur de leçon ----------
function lessonPlayer(st, p) {
  const T = L[p.lang]; let i = 0;
  const lab = p.extra ? laboratory(p.lesson[0].key, st) : null;
  const root = h('div', { class: 'ex-player', style: `--c:${p.color}`, ...langAttrs(p.lang) });
  const render = () => {
    const card = p.lesson[i]; let answered = false;
    const nextBtn = h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: true }, i < p.lesson.length - 1 ? T.next : (p.lang === 'ar' ? 'إنهاء الدرس' : 'Terminer la leçon'));
    // Choix du mini-défi dans un ordre aléatoire à chaque passage.
    const ord = shuffleArr(card.check.o.map((_, k) => k)); const ansPos = ord.indexOf(card.check.a);
    const choices = h('div', { class: 'ex-choices' }, ord.map((k, pos) => [k, card.check.o[k], pos]).map(([k, o, pos]) => h('button', { type: 'button', class: 'ex-choice', onclick: (e) => {
      if (answered) return; answered = true;
      const ok = k === card.check.a; const btn = e.currentTarget;
      btn.classList.add(ok ? 'ok' : 'ko');
      choices.children[ansPos].classList.add('ok');
      [...choices.children].forEach((c) => c.setAttribute('aria-disabled', 'true'));
      if (!p.extra && card.check.feedback && !ok) why.prepend(h('b',null,'Réponse attendue · '+card.check.o[card.check.a]+' · '));
      if (card.check.feedback) {
        if (!ok) why.prepend(h('p',null,'Ton choix · ',card.check.feedback[k]));
        for (const j of ord) {
          if (j === k || j === card.check.a) continue;
          why.append(h('details',null,h('summary',null,'Pourquoi pas « '+card.check.o[j]+' » ?'),
            h('p',null,card.check.feedback[j])));
        }
      }
      why.hidden = false; why.className = 'ex-why ' + (ok ? 'ok' : 'ko');
      if (ok) { sfx('correct'); vibrate(25); if (!p.extra) st.lessonCard(p.id); } else { sfx('wrong'); vibrate([50, 30, 50]); }
      nextBtn.disabled = false; nextBtn.focus();
    } }, h('span', { class: 'ex-letter' }, letters(p.lang)[pos]), h('span', null, o, trOpt(o, p.lang)))));
    const why = h(card.check.feedback ? 'div' : 'p', { class: 'ex-why', hidden: true }, p.extra ? h('b', null, card.check.o[card.check.a] + ' · ') : null, card.check.why);
    nextBtn.addEventListener('click', () => { if (i < p.lesson.length - 1) { i++; render(); window.scrollTo(0, 0); } else done(); });
    root.replaceChildren(
      playerTop(`${BASE}/p/${p.id}`, (i + 1) / p.lesson.length, null),
      h('article', { class: 'ex-card ex-lcard', key: i },
        h('div', { class: 'ex-eyebrow-row' }, h('small', { class: 'ex-eyebrow' }, examIcon(`part-${p.id}`, p.icon, { size: 20 }), ` ${p.short} · ${i + 1}/${p.lesson.length}`), trBtn(p.lang)),
        h('h2', { tabindex: '-1' }, card.t),
        lessonSim(p, i, card),
        lab,
        h('p', { class: 'ex-lead' }, card.p, trLine(card.p, p.lang)),
        keysBox(card.keys, p.lang),
        visual(card.v, { color: p.color, lang: p.lang, cardId: examCardImg(p, i) || null }),
        exampleBox(card.example || (!p.extra && LESSON_EXAMPLES[p.id]?.[i]), p.lang, p.lang === 'ar' ? '🧪 مثال من القسم' : '🧪 Exemple en classe'),
        h('aside', { class: 'ex-fact' }, h('span', { 'aria-hidden': 'true' }, '📚'), h('div', null, h('p', null, card.fact.t, trLine(card.fact.t, p.lang)), h('small', null, p.extra ? h('a', {href:card.check.url,target:'_blank',rel:'noopener'},card.fact.src) : card.fact.src))),
        h('section', { class: 'ex-check' }, h('h3', null, p.lang === 'ar' ? '⚡ تحدٍّ سريع' : '⚡ Mini-défi'), h('p', null, card.check.q, qPill(card.check.q, ord.map((k) => card.check.o[k]), p.lang)), choices, why)),
      h('footer', { class: 'ex-foot' }, nextBtn));
    root.querySelector('h2')?.focus({ preventScroll: true });
  };
  const done = () => {
    if (p.extra) { location.hash = BASE + '/p/' + p.id; return; }
    st.lessonDone(p.id); audio.play('complete');
    root.replaceChildren(h('section', { class: 'ex-end' },
      h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-lesson-done', '📖', { size: 72 })),
      h('h2', { tabindex: '-1' }, p.lang === 'ar' ? 'انتهى الدرس!' : 'Leçon terminée !'),
      h('p', null, p.lang === 'ar' ? 'المستوى 1 في انتظارك.' : 'Le niveau 1 t’attend.'),
      h('div', { class: 'ex-actions col' },
        h('a', { class: 'ex-btn ex-primary', href: `${BASE}/p/${p.id}/n/0` }, p.lang === 'ar' ? 'ابدأ المستوى 1' : 'Commencer le niveau 1'),
        h('a', { class: 'ex-btn', href: `${BASE}/p/${p.id}` }, p.lang === 'ar' ? 'العودة' : 'Retour à la partie'))));
  };
  render();
  return root;
}

function playerTop(closeHref, ratio, extra) {
  return h('div', { class: 'ex-ptop' },
    h('a', { class: 'ex-x', href: closeHref, 'aria-label': 'Quitter' }, '✕'),
    h('span', { class: 'ex-prog big', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(ratio * 100)) }, h('i', { style: `--w:${ratio * 100}%` })),
    extra, textSizeMini());
}

// Énoncé long (situation professionnelle, cas de classe) : taille plus calme pour qu'il ne mange pas l'écran du téléphone.
const qClass = (q) => 'ex-q' + (q.q.length > 140 ? ' ex-q-long' : '');

// La situation reste consultable pendant la réponse.
function readSituation(context, controls, heading, onRead) {
  controls.forEach((el) => el?.setAttribute('data-awaiting-situation', ''));
  const start = h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => {
    controls.forEach((el) => el?.removeAttribute('data-awaiting-situation'));
    onRead?.();
    start.remove();
    heading?.focus();
  } }, 'انتقل إلى الأسئلة');
  context.append(start);
  return context;
}

function questionContext(q, seen, controls, heading) {
  const sit = questionSituation(q);
  if (!sit) return null;
  const context = h('section', { class: 'ex-sit-block', ...langAttrs('ar') },
    h('h3', null, `الوضعية المهنية · ${sit.title}`), sit.paragraphs.map((p) => h('p', null, p)));
  if (seen.has(sit)) return context;
  return readSituation(context, controls, heading, () => seen.add(sit));
}

// ---------- Types de questions des annales : QCM, vrai/faux, phrase à trous ----------
const GAP = '____';
/** Repère d'option : lettre pour un QCM ou une phrase à trous, ✓ / ✗ pour un vrai/faux. */
const optMark = (q, i) => (q.type === 'vf' ? (i === 0 ? '✓' : '✗') : letters(q.lang)[i]);
/** Énoncé ; pour une phrase à trous, le trou devient une case remplie par le mot choisi. */
/** Pastille de l'énoncé : la question traduite, puis chaque proposition (dans l'ordre affiché).
 *  Les boutons de réponse n'ont pas de pastille : la traduction reste sur le contenu. */
function qPill(text, options, lang, mark = (i) => letters(lang)[i], noOpts = false) {
  if (lang === 'ar') return null;
  const head = trAr(text); if (!head) return null;
  if (noOpts) return trLine(text, lang, head);
  return trLine(text, lang, head + '\n\n' + options.map((o, i) => `${mark(i)}. ${trAr(o) || o}`).join('\n'));
}
function questionText(q, gap) {
  if (!gap || !q.q.includes(GAP)) return [q.q];
  const [a, b] = q.q.split(GAP);
  return [a, gap, b];
}
// Source courte d'une question tirée des annales : examen et année (« Examen pro 2025 »), placée à côté de l'indice.
const examYear = (q) => String(q.exam || '').match(/\b(20\d\d)\b/)?.[1] || '';
// Questions du concours de recrutement : « مباراة التعليم 2025 » au lieu de l'examen professionnel.
export const examSource = (q) => (!examYear(q) ? '' : q.contest ? (q.lang === 'ar' ? `مباراة التعليم ${examYear(q)}` : `Concours ${examYear(q)}`) : (q.lang === 'ar' ? `امتحان مهني ${examYear(q)}` : `Examen pro ${examYear(q)}`));
// Banque par axes : la pastille donne la question du sujet dont l'exercice reprend l'axe.
const axisChip = (q) => h('span', { class: 'ex-exam-chip', title: 'تمرين على محور سؤال من موضوع الامتحان : ' + q.axis }, `📝 محور ${q.axis.replace(/ · notion /, ' · ')}`);
// Parcours prédictif : pastille rouge brun, avec le contexte de la question (IA générative, loi-cadre…).
const predChip = (q) => h('span', { class: 'ex-exam-chip ex-pred-chip', title: q.lang === 'ar' ? `سؤال مقترح، مبني على حوليات ${PRED_FROM}` : `Question proposée, construite sur les annales ${PRED_FROM}` },
  `🔮 ${q.lang === 'ar' ? 'مسار تنبؤي' : 'Prédictif'}${q.ctx ? ' · ' + q.ctx : ''}`);
const examChip = (q) => (q.pred ? predChip(q) : q.axis && !q.exam ? axisChip(q) : examSource(q) ? h('span', { class: 'ex-exam-chip', title: (q.contest ? (q.lang === 'ar' ? 'مستخرج من موضوع مباراة التعليم : ' : 'Tiré du sujet du concours de recrutement : ') : q.lang === 'ar' ? 'مستخرج من موضوع الامتحان المهني : ' : 'Tiré du sujet de l’examen d’aptitude professionnelle : ') + q.exam }, `📝 ${examSource(q)}`) : null);
/** Source d'une question d'annales, en petit et en gris sous la question : « • Examen 2025 · Q21 ».
 *  Les questions « notion de Qn » sont construites sur la notion d'une question du sujet : on le dit. */
function examNote(q) {
  if(q.technical && q.url) return h('a',{class:'ex-src-exam',href:q.url,target:'_blank',rel:'noopener'},q.src+' ↗');
  if(q.technical) return h('p',{class:'ex-src-exam'},q.src);
  // Banque par axes : la question n'est pas tirée du sujet, elle s'entraîne sur l'axe d'une de ses questions.
  if (!q.exam && q.axis) return h('p', { class: 'ex-src-exam', title: 'محور السؤال' }, h('span', { class: 'ex-src-dot', 'aria-hidden': 'true' }),
    `تمرين على محور ${/^مباراة/.test(q.axis) ? q.axis : `امتحان ${q.axis}`}`);
  if (!q.exam) return null;
  const ar = q.lang === 'ar';
  const [year, ...rest] = q.exam.split(' · '); const where = rest.join(' · ');
  const derived = /^notion de /.test(where);
  const txt = q.contest
    ? (ar ? `مباراة التعليم ${year}${where ? ' · ' + where : ''}` : `Concours ${year}${where ? ' · ' + where : ''}`)
    : ar
    ? (derived ?`مستوحى من امتحان ${year} (${where.replace('notion de ', 'مفهوم ')})` : `امتحان ${year}${where ? ' · ' + where : ''}`)
    : (derived ? `Inspiré de l’examen ${year} (${where})` : `Examen ${year}${where ? ' · ' + where : ''}`);
  return h('p', { class: 'ex-src-exam', title: ar ? 'مصدر السؤال' : 'Source de la question' }, h('span', { class: 'ex-src-dot', 'aria-hidden': 'true' }), txt);
}
/** Fiche de notion dans l'indice : définition, caractéristiques, renvoi à la carte de leçon. */
/** Bonne réponse dans l'indice : option attendue et pourquoi elle est juste. */
function answerBox(a, lang) {
  if (!a) return null;
  const ar = lang === 'ar';
  return h('section', { class: 'ex-hans' },
    h('p', { class: 'ex-hans-k' }, ar ? '✅ الجواب الصحيح' : '✅ Bonne réponse'),
    h('p', { class: 'ex-hans-a' }, a.mark ? h('span', { class: 'ex-letter' }, a.mark) : null, h('b', null, a.text)),
    a.why ? h('p', { class: 'ex-hans-why' }, h('b', null, ar ? 'لماذا؟ ' : 'Pourquoi ? '), a.why) : null,
    ar ? null : trBlock([(a.mark ? a.mark + '. ' : '') + a.textAr, a.whyAr ? 'لماذا؟ ' + a.whyAr : ''], lang, 'الجواب الصحيح'));
}
function notionBox(n, lang) {
  return h('section', { class: 'ex-notion' },
    h('h3', null, '📘 ', n.title),
    h('p', { class: 'ex-notion-def' }, h('b', null, 'Définition. '), n.def, trLine(n.def, lang)),
    h('p', { class: 'ex-notion-k' }, 'Caractéristiques'),
    h('ul', null, n.traits.map((t) => h('li', null, t, trLine(t, lang)))),
    n.card ? h('p', { class: 'ex-notion-card' }, `📖 Leçon, carte ${n.card.n} : « ${n.card.t} »`) : null);
}

/** Bloc « À retenir » d'une carte de leçon. */
function keysBox(keys, lang) {
  if (!keys?.length) return null;
  return h('section', { class: 'ex-keys' },
    h('h3', null, lang === 'ar' ? '🎯 أحفظ' : '🎯 À retenir'),
    h('ul', null, keys.map((k) => h('li', null, k, trLine(k, lang)))));
}

function typeHint(q) {
  if (q.type !== 'vf' && q.type !== 'fill') return null;
  const ar = q.lang === 'ar';
  const t = q.type === 'vf' ? (ar ? 'صحيح أم خطأ؟' : 'Vrai ou faux ?') : (ar ? 'املأ الفراغ بالكلمة المناسبة' : 'Complète la phrase avec le mot qui convient');
  return h('p', { class: 'ex-qtype' }, q.type === 'vf' ? '⚖️ ' : '✍️ ', t);
}

// ---------- Lecteur de QCM (niveaux et révision) ----------
function quizPlayer(st, { mode, part, k, sub, series }) {
  let list; let closeHref;
  const draft = series && (st.getSituationDraft(series.id) || { answers: series.questions.map(() => ({})), upTo: 0 });
  if (series) {
    list = series.questions.map(q => byId(q.ref || 'q792:' + q.sourceId));
    closeHref = BASE + '/p/' + part.id;
  } else if (mode === 'gen') {
    // Examen généré : nouveau tirage à chaque ouverture (partie ou sous-domaine de la spécification).
    list = part ? generatedExam(part.id) : generateFrom('spec:' + sub, specQuestions(sub));
    closeHref = part ? `${BASE}/p/${part.id}` : `${BASE}/spec/${encodeURIComponent(sub)}`;
  } else if (mode === 'spec') {
    // Sous-domaine de la spécification : 10 questions, d'abord celles jamais réussies au premier essai.
    const all = specQuestions(sub); const sp = st.state.spec || {};
    list = [...shuffleArr(all.filter((q) => sp[q.id] !== 1)), ...shuffleArr(all.filter((q) => sp[q.id] === 1))].slice(0, 10);
    closeHref = `${BASE}/spec/${encodeURIComponent(sub)}`;
  } else if (mode === 'level') {
    const lv = levelsOf(part.id);
    if (!lv[k] || !st.isLevelOpen(part.id, k)) { go(`${BASE}/p/${part.id}`); return h('div'); }
    list = lv[k]; closeHref = `${BASE}/p/${part.id}`;
  } else {
    list = st.state.review.map(byId).filter(Boolean).slice(0, 10); closeHref = BASE;
    if (!list.length) return [topbar(st, { title: 'Révision', back: BASE }), h('div', { class: 'ex-body' }, h('section', { class: 'ex-empty' },
      h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-empty-review', '♻️', { size: 72 })), h('h2', null, 'Rien à revoir'),
      h('p', null, 'Les questions ratées au premier essai arrivent ici. Les revoir plus tard (révision espacée) les fixe durablement en mémoire.'),
      h('a', { class: 'ex-btn ex-primary', href: BASE }, 'Retour au parcours'))), bottomNav('rev')];
  }
  // Questions et propositions dans un ordre aléatoire à chaque tentative. Dans un niveau, les questions pas encore
  // affichées passent d'abord : quitter puis revenir reprend par celles qui manquent.
  const order = () => (mode === 'level' ? st.levelOrder(part.id, k, levelsOf(part.id)[k]) : shuffleArr(list)).map((q) => shuffled(q));
  // L'ordre des questions reste celui des brouillons publiés. Seules les options changent.
  list = series ? list.map(q => shuffled(q)) : order();
  const R = { idx: 0, firstTry: 0, hints: 0, mistakes: 0 };
  if (series) {
    R.idx = Math.min(draft.upTo, list.length - 1);
    const current = draft.answers[R.idx];
    if ((current.submitted || current.done) && current.choice === series.questions[R.idx].a) R.idx++;
    R.firstTry = draft.answers.slice(0, R.idx).filter((a, i) => a.choice === series.questions[i].a).length;
  }
  const seenSituations = new Set();
  const root = h('div', { class: 'ex-player' + (mode === 'review' ? ' review' : '') });

  const render = () => {
    const q = list[R.idx]; const T = L[q.lang]; const p = series?.technical ? part : partById(q.part);
    if (mode === 'level') st.markShown(part.id, k, q.id, list.length);
    let selected = null; let attempt = 1; let hinted = false; let hintStep = 0; const off = new Set();
    root.style.setProperty('--c', p.color);
    const checkBtn = h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: true }, T.check);
    const gap = q.type === 'fill' ? h('span', { class: 'ex-gap', 'aria-live': 'polite' }, '   ') : null;
    const opts = h('div', { class: 'ex-opts' + (q.type === 'vf' ? ' ex-vf' : q.type === 'fill' ? ' ex-fill' : ''), role: 'radiogroup', 'aria-label': 'Réponses' }, q.options.map((o, i) => {
      const b = h('button', { type: 'button', class: 'ex-opt', role: 'radio', 'aria-checked': 'false', style: `--i:${i}` }, h('span', { class: 'ex-letter' }, optMark(q, i)), h('span', null, o, trOpt(o, q.lang)));
      b.addEventListener('click', () => {
        if (off.has(i) || off.has(-1)) return; selected = i;
        [...opts.children].forEach((c, j) => { c.classList.toggle('sel', j === i); c.setAttribute('aria-checked', String(j === i)); });
        if (series && !draft.answers[R.idx].submitted) {
          draft.answers[R.idx].choice = q.order?.[i] ?? i;
          st.situationDraft(series.id, draft);
        }
        if (gap) { gap.textContent = o; gap.classList.add('on'); }
        checkBtn.disabled = false;
      });
      return b;
    }));
    if (series) {
      const saved = draft.answers[R.idx];
      const pos = q.order ? q.order.indexOf(saved.choice) : saved.choice;
      if (saved.submitted) attempt = 2;
      else if (pos >= 0) opts.children[pos]?.click();
    }
    const hintBtn = h('button', { type: 'button', class: 'ex-hint-btn' }, '💡 ', T.hint);
    const showHint = () => {
      const hi = hintFor(q);
      if (!hinted) { hinted = true; R.hints++; }
      hintBtn.classList.add('used');
      // Indice en paliers : chaque palier rapproche de la réponse, la bonne réponse n'arrive qu'à la fin.
      // On reprend là où l'élève s'était arrêté s'il rouvre l'indice sur la même question.
      const steps = hi.steps; const total = steps.length + 1;
      const box = h('div', { class: 'ex-hsteps', 'aria-live': 'polite' });
      const moreBtn = h('button', { type: 'button', class: 'ex-btn ex-ghost' });
      const gotBtn = h('button', { type: 'button', class: 'ex-btn ex-primary' }, T.got);
      const paint = () => {
        const shown = steps.slice(0, Math.min(hintStep + 1, steps.length));
        box.replaceChildren(...[
          ...shown.map((t, i) => h('div', { class: 'ex-hstep' + (i === hintStep ? ' new' : '') },
            h('p', { class: 'ex-hstep-k' }, h('span', { class: 'ex-hstep-n' }, String(i + 1)), T.step(i + 1)),
            h('p', { class: 'ex-sheet-lead' }, t),
            trLine(t, q.lang, hi.stepsAr[i] || null))),
          // Questions non accompagnées : la fiche de notion complète le premier palier.
          !hi.coached && hi.notion ? notionBox(hi.notion, q.lang) : null,
          hintStep >= steps.length ? answerBox(hi.answer, q.lang) : null,
          hintStep >= steps.length && hi.key ? keysBox([hi.key], q.lang) : null,
          hintStep < steps.length ? h('p', { class: 'ex-hstep-try' }, T.tryFirst) : null].filter(Boolean));
        const next = hintStep < steps.length - 1 ? T.more : hintStep === steps.length - 1 ? T.show : null;
        moreBtn.hidden = !next; moreBtn.textContent = next ? (next === T.show ? '👁 ' : '💡 ') + next : '';
        prog.style.setProperty('--w', `${((Math.min(hintStep, steps.length) + 1) / total) * 100}%`);
      };
      const prog = h('span', { class: 'ex-prog ex-hprog', 'aria-hidden': 'true' }, h('i'));
      moreBtn.addEventListener('click', () => { hintStep++; paint(); });
      const { close } = openSheet(h('div', null,
        h('div', { class: 'ex-sheet-head' }, h('h2', null, '💡 ', T.hint), trBtn(q.lang)),
        prog, box,
        hi.coached ? null : h('p', { class: 'ex-src' }, '📚 ', hi.src),
        h('div', { class: 'ex-actions' }, moreBtn, gotBtn)), { tone: 'info', lang: q.lang, label: T.hint });
      gotBtn.addEventListener('click', () => close());
      paint();
    };
    hintBtn.addEventListener('click', showHint);

    // Feuille de feedback : on ne passe à la question suivante qu'après « Confirmer ».
    // « Fermer » (ou ✕, Échap) referme la feuille et laisse l'élève sur la même question.
    const foot = h('footer', { class: 'ex-foot' }, checkBtn);
    let lastFb = null;
    const feedbackSheet = (fb, after) => {
      lastFb = [fb, after];
      const tone = fb.ok ? 'ok' : 'ko';
      const btns = [h('button', { type: 'button', class: 'ex-btn ex-ghost', 'data-act': 'close' }, T.stay)];
      if (fb.ok || fb.reveal) btns.push(h('button', { type: 'button', class: 'ex-btn ex-primary', 'data-act': 'next' }, T.confirm));
      else {
        btns.push(h('button', { type: 'button', class: 'ex-btn ex-ghost', 'data-act': 'retry' }, '↺ ', T.retry));
        btns.push(h('button', { type: 'button', class: 'ex-btn ex-primary', 'data-act': 'skip' }, T.answer));
      }
      const hintLink = !fb.ok && !fb.reveal ? h('button', { type: 'button', class: 'ex-hint-btn in-sheet', 'data-act': 'hint' }, '💡 ', T.hint) : null;
      const { close, sheet } = openSheet(h('div', null,
        h('button', { type: 'button', class: 'ex-sheet-x', 'data-act': 'close', 'aria-label': T.close, title: T.close }, '✕'),
        h('div', { class: 'ex-fb-head' }, h('span', { class: 'ex-fb-ico', 'aria-hidden': 'true' }, fb.ok ? '✓' : '✗'), h('h2', null, fb.title)),
        h('div', { class: 'ex-fb-body' }, fb.body.map((t, i) => h('p', { class: i === 0 && fb.reveal ? 'ex-reveal' : '' }, t))),
        fb.key ? keysBox([fb.key], q.lang) : null,
        // Feedback sans traduction arabe (ni bloc, ni exemple).
        exampleBox(fb.ex, q.lang, null, ''),
        fb.ok || fb.reveal ? correctionSimulation(q,p.color) : null,
        fb.src ? h('p', { class: 'ex-src' }, '📚 ', fb.src) : null,
        hintLink,
        h('div', { class: 'ex-actions' }, ...btns)), { tone, lang: q.lang, label: fb.title });
      const onKey = (e) => { if (e.key === 'Escape' && sheet.isConnected) { e.preventDefault(); done('close'); } };
      const done = (act) => { document.removeEventListener('keydown', onKey); close(); after(act); };
      document.addEventListener('keydown', onKey);
      sheet.addEventListener('click', (e) => {
        const act = e.target.closest('[data-act]')?.dataset.act; if (!act) return;
        if (act === 'hint') { showHint(); return; }
        done(act);
      });
    };
    const reviewBtn = () => h('button', { type: 'button', class: 'ex-btn ex-ghost', onclick: () => lastFb && feedbackSheet(...lastFb) }, T.review);
    // Question répondue (juste, ou réponse affichée) : l'élève relit à son rythme, puis confirme pour avancer.
    const park = () => {
      [...opts.children].forEach((c) => c.setAttribute('aria-disabled', 'true')); off.add(-1);
      foot.replaceChildren(reviewBtn(), h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: next }, T.confirm));
    };
    // Mauvaise réponse sans correction : l'option est écartée et l'élève peut rechoisir.
    const retry = (chosen) => {
      if (!off.has(chosen)) {
        off.add(chosen); const el = opts.children[chosen]; el.classList.add('off'); el.setAttribute('aria-disabled', 'true');
        el.classList.remove('sel', 'ko'); attempt++;
      }
      if (selected === chosen) selected = null;
      foot.replaceChildren(reviewBtn(), checkBtn); checkBtn.disabled = selected == null;
    };

    const check = () => {
      if (selected == null) return;
      const ok = selected === q.answer;
      if (series && attempt === 1) {
        draft.answers[R.idx].submitted = true;
        st.situationDraft(series.id, draft);
      }
      checkBtn.disabled = true;
      if (ok) {
        if (attempt === 1) R.firstTry++;
        if (attempt === 1 && mode === 'spec') st.specMark(q.id, true);
        st.answer(q, { ok: true, attempt, combo: 0, hinted, review: mode === 'review' });
        opts.children[selected].classList.add('ok');
        sfx('correct'); vibrate(30);
        feedbackSheet(correctFeedback(q, attempt), (act) => (act === 'close' ? park() : next()));
        return;
      }
      R.mistakes++;
      if (attempt === 1 && mode === 'spec') st.specMark(q.id, false);
      if (attempt === 1) st.answer(q, { ok: false, attempt: 1, combo: 0, hinted, review: mode === 'review' });
      opts.children[selected].classList.add('ko');
      sfx('wrong'); vibrate([60, 40, 60]);
      const chosen = selected;
      const fb = wrongFeedback(q, chosen, attempt);
      const revealAll = () => { opts.children[q.answer].classList.add('ok', 'reveal'); };
      const revealed = (act) => (act === 'close' ? park() : next());
      if (fb.reveal) revealAll();
      feedbackSheet(fb, (act) => {
        if (fb.reveal) { revealed(act); return; }
        if (act === 'retry' || act === 'close') { retry(chosen); return; }
        if (act === 'skip') { revealAll(); feedbackSheet(wrongFeedback(q, chosen, 2), revealed); return; }
        next();
      });
    };
    checkBtn.addEventListener('click', check);
    const heading = h('h2', { class: qClass(q), tabindex: '-1' }, ...questionText(q, gap), qPill(q.q, q.options, q.lang, (i) => optMark(q, i), q.type === 'vf'));
    const hintRow = h('div', { class: 'ex-hint-row' }, hintBtn, examChip(q));
    const hint = typeHint(q);
    const context = questionContext(q, seenSituations, [heading, opts, hint, hintRow, foot], heading);

    root.replaceChildren(
      playerTop(closeHref, R.idx / list.length, mode === 'review' ? h('span', { class: 'ex-ptop-r' }, h('span', { class: 'ex-chip' }, '♻️')) : null),
      h('article', { class: 'ex-card ex-qcard' + (q.pred ? ' ex-qcard-pred' : ''), ...langAttrs(q.lang) },
        h('div', { class: 'ex-qmeta' }, h('span', { class: 'ex-tagp' }, examIcon(`part-${p.id}`, p.icon, { size: 20 }), ` ${p.short}`), h('small', null, `${R.idx + 1}/${list.length}`), trBtn(q.lang)),
        context, series?.technical ? examNote(q) : null, hint, heading, opts, hintRow),
      foot);
    root.querySelector('.ex-q')?.focus({ preventScroll: true });
  };

  const next = () => {
    if (series) {
      draft.answers[R.idx].done = true;
      draft.upTo = R.idx + 1;
      st.situationDraft(series.id, draft);
    }
    R.idx++;
    if (R.idx >= list.length) end();
    else { render(); window.scrollTo(0, 0); }
  };
  const end = () => {
    const ratio = R.firstTry / list.length;
    if (series) {
      st.situationDone(series.id, scoreSituation(series, draft.answers));
      st.situationDraft(series.id, null);
    }
    if (mode === 'level') st.levelDone(part.id, k, { firstTry: R.firstTry, total: list.length, hints: R.hints, mistakes: R.mistakes });
    audio.play(ratio >= 0.7 ? 'complete' : 'success');
    const lv = mode === 'level' ? levelsOf(part.id) : [];
    const extra = series?.technical ? techPath(part.id) : series ? seriesOf(part.id) : [];
    const following = series && extra[extra.indexOf(series) + 1];
    const pr = mode === 'level' ? st.partProgress(part.id) : null;
    root.replaceChildren(h('section', { class: 'ex-end' },
      h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, mode === 'review' ? examIcon('screen-review', '♻️', { size: 72 }) : examIcon('screen-level-done', '🏁', { size: 72 })),
      h('h2', { tabindex: '-1' }, series ? series.title + ' · ' + fmtPts(st.state.sit[series.id].score) + '/20' : mode === 'gen' ? 'Examen généré terminé !' : mode === 'level' ? `${levelName(part.id, k, false)} terminé !` : mode === 'spec' ? `${sub} · série terminée !` : 'Révision terminée !'),
      h('div', { class: 'ex-end-stats' },
        h('span', null, h('b', null, `${R.firstTry}/${list.length}`), h('small', null, 'réussies du 1er coup')),
        h('span', null, h('b', null, `${Math.round(ratio * 100)} %`), h('small', null, 'taux de réussite'))),
      pr ? h('div', { class: 'ex-end-prog' }, h('small', null, `${part.short} · ${pr.count}/${pr.levels} niveaux terminés`), progBar(pr.ratio, 'Progression de la partie')) : null,
      h('div', { class: 'ex-actions col' },
        following ? h('a', { class: 'ex-btn ex-primary', href: closeHref + '/n/' + following.id }, following.title + ' →') : null,
        mode === 'level' && k + 1 < lv.length ? h('a', { class: 'ex-btn ex-primary', href: `${BASE}/p/${part.id}/n/${k + 1}` }, `${levelName(part.id, k + 1, false)} →`) : null,
        mode === 'review' && st.state.review.length ? h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => { const v = quizPlayer(st, { mode: 'review' }); root.replaceWith(...[].concat(v)); } }, `Encore ${Math.min(10, st.state.review.length)} questions`) : null,
        mode === 'spec' ? h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => { const v = quizPlayer(st, { mode: 'spec', sub }); root.replaceWith(...[].concat(v)); window.scrollTo(0, 0); } }, 'Encore 10 questions') : null,
        mode === 'gen' ? h('button', { type: 'button', class: 'ex-btn ex-pred-btn', onclick: () => { const v = quizPlayer(st, { mode: 'gen', part, sub }); root.replaceWith(...[].concat(v)); window.scrollTo(0, 0); } }, '🎲 Générer un autre examen') : null,
        h('a', { class: 'ex-btn', href: mode === 'level' ? `${BASE}/p/${part.id}` : series || mode === 'spec' || mode === 'gen' ? closeHref : BASE }, 'Retour'))));
    root.querySelector('h2')?.focus();
  };
  if (R.idx === list.length) end(); else render();
  return root;
}

// ---------- Examen blanc : format officiel 2026 (note 115x26) ----------
// Deux tests de 3 h notés sur 20, note éliminatoire < 5 : test 1 (situations professionnelles) en QCM au format
// 2025 ou rédigé avec auto-évaluation, test 2 (sciences de l'éducation + didactique) en 70 QCM. L'entraînement
// rapide de 20 QCM reste proposé.
const BLANC_KIND = { express: 'Entraînement rapide', t1q: 'Test 1 · QCM', t1r: 'Test 1 · rédaction', t2: 'Test 2 · QCM' };
const fmtClock = (sec) => {
  const h0 = Math.floor(sec / 3600); const m = Math.floor((sec % 3600) / 60); const s0 = sec % 60;
  const mm = String(m).padStart(2, '0'); const ss = String(s0).padStart(2, '0');
  return h0 ? `${h0}:${mm}:${ss}` : `${mm}:${ss}`;
};
const fmtPts = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
/** Compte à rebours ; appelle onEnd à zéro. Arrêté dès que l'horloge quitte la page. */
function countdown(seconds, onEnd) {
  let left = Math.max(0, Math.round(seconds));
  const clock = h('span', { class: 'ex-clock', role: 'timer', 'aria-label': 'Temps restant' }, fmtClock(left));
  const tick = setInterval(() => {
    if (!clock.isConnected) { clearInterval(tick); return; }
    left--; clock.textContent = fmtClock(Math.max(0, left));
    clock.classList.toggle('warn', left <= 600);
    if (left <= 0) { clearInterval(tick); onEnd(); }
  }, 1000);
  return { clock, stop: () => clearInterval(tick) };
}
function eliminatedNote(score) {
  return isEliminated(score) ? h('p', { class: 'ex-elim', role: 'alert' }, `⚠️ Note éliminatoire : toute note inférieure à ${EXAM_2026.eliminatory}/20 à l’un des deux tests élimine le candidat.`) : null;
}
function testHead(t) {
  return h('header', { class: 'ex-test-h' }, h('span', { class: 'ex-test-n' }, `Test ${t.n}`),
    h('div', null, h('b', { lang: 'ar', dir: 'rtl' }, t.ar), h('small', null, `${t.fr} · ${t.time} · 3 h · coefficient 1`)));
}

/**
 * Passation d'un examen en QCM, comme le jour J : chronomètre, pas de correction avant la remise, retour possible
 * aux questions précédentes, puis note, correction détaillée et questions ratées ajoutées à la révision.
 * o = { set, minutes, weight, label, closeHref, showPts, done(score, set, answers) → nœud affiché sous la note, again, other }
 */
function qcmExam(st, root, o) {
  const cfg = o;
  const set = cfg.set.map((q) => shuffled(q)); const ans = new Array(set.length).fill(null); let i = 0;
  const seenSituations = new Set();
  const timer = countdown(cfg.minutes * 60, () => finish());
  window.scrollTo(0, 0);
  const show = () => {
    const q = set[i]; const p = partById(q.part); const lastQ = i === set.length - 1;
    const nextBtn = h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: ans[i] == null, onclick: () => {
      if (!lastQ) { i++; show(); window.scrollTo(0, 0); return; }
      const blank = ans.filter((a) => a == null).length;
      if (blank && !confirm(`${blank} question(s) sans réponse. Rendre la copie quand même ?`)) return;
      finish();
    } }, lastQ ? 'Rendre ma copie' : 'Question suivante');
    const prevBtn = i > 0 ? h('button', { type: 'button', class: 'ex-btn', onclick: () => { i--; show(); window.scrollTo(0, 0); } }, 'Précédente') : null;
    const opts = h('div', { class: 'ex-opts' }, q.options.map((o, k) => h('button', { type: 'button', class: 'ex-opt' + (ans[i] === k ? ' sel' : ''), onclick: () => {
      ans[i] = k; [...opts.children].forEach((c, j) => c.classList.toggle('sel', j === k)); nextBtn.disabled = false;
    } }, h('span', { class: 'ex-letter' }, letters(q.lang)[k]), h('span', null, o, trOpt(o, q.lang)))));
    const heading = h('h2', { class: qClass(q), tabindex: '-1' }, q.q, qPill(q.q, q.options, q.lang));
    const note = examNote(q);
    const context = questionContext(q, seenSituations, [heading, opts, note, nextBtn], heading);
    const pts = o.showPts ? ` · ${fmtPts(cfg.weight(i))} pt` : '';
    root.replaceChildren(h('div', { class: 'ex-player', style: `--c:${p.color}` },
      h('div', { class: 'ex-ptop' }, h('a', { class: 'ex-x', href: o.closeHref, 'aria-label': 'Abandonner', onclick: () => timer.stop() }, '✕'),
        h('span', { class: 'ex-prog big' }, h('i', { style: `--w:${(i / set.length) * 100}%` })), textSizeMini(), timer.clock),
      h('article', { class: 'ex-card ex-qcard', ...langAttrs(q.lang) },
        h('div', { class: 'ex-qmeta' }, h('span', { class: 'ex-tagp' }, examIcon(`part-${p.id}`, p.icon, { size: 20 }), ` ${p.short}`), h('small', null, `${i + 1}/${set.length}${pts}`), trBtn(q.lang)),
        context, heading, opts, note),
      h('footer', { class: 'ex-foot ex-foot-2' }, prevBtn, nextBtn)));
  };
  const finish = () => {
    timer.stop();
    const good = set.filter((q, k) => ans[k] === q.answer).length;
    const score = scoreQcm(set, ans, cfg.weight);
    const extra = o.done(score, set, ans);
    audio.play(score >= 14 ? 'complete' : score >= 10 ? 'success' : 'error');
    root.replaceChildren(
      h('section', { class: 'ex-end' },
        h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, score >= 14 ? examIcon('screen-blanc-high', '🏆', { size: 72 }) : score >= 10 ? examIcon('screen-blanc-mid', '👍', { size: 72 }) : examIcon('screen-blanc-low', '📚', { size: 72 })),
        h('small', null, o.label),
        h('h2', { tabindex: '-1' }, `${fmtPts(score)}/20`),
        eliminatedNote(score),
        h('p', null, score >= 14 ? 'Excellent niveau : tu es prêt pour le jour J.' : score >= 10 ? 'La moyenne est là. Revois les questions ratées ci-dessous.' : 'Continue l’entraînement : les questions ratées sont ajoutées à ta révision.'),
        h('div', { class: 'ex-end-stats' }, h('span', null, h('b', null, `${good}/${set.length}`), h('small', null, 'bonnes réponses'))), extra),
      h('div', { class: 'ex-tr-row' }, trBtn('fr')),
      h('ol', { class: 'ex-correction' }, set.map((q, k) => {
        const ok = ans[k] === q.answer;
        if (!ok && !st.state.review.includes(q.id)) st.state.review.push(q.id);
        return h('li', { class: ok ? 'ok' : 'ko', ...langAttrs(q.lang) },
          h('details', null, h('summary', null, h('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '✗ '), q.q, trLine(q.q, q.lang)),
            ans[k] != null && !ok ? h('p', { class: 'ex-yours' }, `${q.lang === 'ar' ? 'جوابك' : 'Ta réponse'} : ${letters(q.lang)[ans[k]]}. ${q.options[ans[k]]}`, trOpt(q.options[ans[k]], q.lang)) : null,
            h('p', { class: 'ex-reveal' }, `${q.lang === 'ar' ? 'الجواب الصحيح' : 'Bonne réponse'} : ${letters(q.lang)[q.answer]}. ${q.options[q.answer]}`, trOpt(q.options[q.answer], q.lang)),
            h('div', { class: 'ex-fbx' },
              q.just ? h('p', null, q.just) : null,
              h('p', null, conceptFor(q).why),
              exampleBox(exampleFor(q), q.lang, null, '')),
            examNote(q),
            h('p', { class: 'ex-src' }, '📚 ', q.src || conceptFor(q).src)));
      })),
      h('div', { class: 'ex-actions col' }, h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: o.again }, 'Recommencer ce test'), h('button', { type: 'button', class: 'ex-btn', onclick: o.other }, 'Autre test'), h('a', { class: 'ex-btn ex-ghost', href: BASE }, 'Retour au parcours')));
    st.save();
    window.scrollTo(0, 0);
  };
  show();
}

function blancScreen(st) {
  const s = st.state; const T = EXAM_2026.tests;
  const root = h('div', { class: 'ex-body' });
  const last = (kind) => s.blanc.find((b) => (b.kind || 'express') === kind);
  const opt = (kind, title, desc, onclick) => h('button', { type: 'button', class: 'ex-test-opt', onclick },
    h('span', null, h('b', null, title), h('small', null, desc)),
    h('span', { class: 'ex-test-last' + (last(kind) && isEliminated(last(kind).score) ? ' ko' : '') }, last(kind) ? `${fmtPts(last(kind).score)}/20` : '—'));
  const intro = () => {
    root.replaceChildren(
      h('section', { class: 'ex-card ex-blanc-intro' },
        h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-blanc', '📜', { size: 72 })),
        h('h2', { tabindex: '-1' }, 'Examen blanc · format officiel 2026'),
        h('p', { class: 'ex-muted' }, `${EXAM_2026.label} · ${EXAM_2026.source}.`),
        h('ul', { class: 'ex-rules' },
          h('li', null, 'Deux tests écrits de 3 heures, coefficient 1 chacun, notés sur 20.'),
          h('li', null, `Toute note inférieure à ${EXAM_2026.eliminatory}/20 est éliminatoire.`),
          h('li', null, 'Pas d’indice, pas de correction avant la fin, comme le jour J. Tu peux revenir aux questions précédentes.'))),
      h('section', { class: 'ex-card ex-test' }, testHead(T.t1),
        opt('t1q', 'Format QCM (sujet 2025)', `${T1_SIZE} QCM sur des situations professionnelles · barème 1 / 1,25 / 1,5 point · 3 h`, () => runQcm('t1q')),
        opt('t1r', 'Format rédaction (sujets 2022-2024)', 'Une situation longue en informatique · réponses rédigées · corrigé et grille d’auto-évaluation · 3 h', runRedaction)),
      h('section', { class: 'ex-card ex-test' }, testHead(T.t2),
        opt('t2', 'Format QCM (spécification 2026)', `${T2_SIZE} QCM : sciences de l’éducation 20 % (${T2_PLAN.A1 + T2_PLAN.A2 + T2_PLAN.A7} questions), didactique de l’informatique 80 % (planification, gestion, évaluation, remédiation : ${T2_PLAN.D2} chacune) · 3 h`, () => runQcm('t2'))),
      h('section', { class: 'ex-card ex-test ex-test-mini' },
        opt('express', 'Entraînement rapide', '20 QCM mélangés (12 didactique, 4 TC, 4 sciences de l’éducation) · 25 minutes', () => runQcm('express'))),
      ...(s.blanc.length ? [h('div', { class: 'ex-history' }, h('h3', null, 'Tes derniers résultats'), h('ol', null, s.blanc.map((b) => h('li', { class: isEliminated(b.score) ? 'ko' : null },
        h('b', null, `${fmtPts(b.score)}/20`), ` · ${BLANC_KIND[b.kind || 'express']} · `, new Date(b.at).toLocaleDateString('fr-FR'), isEliminated(b.score) ? ' · éliminatoire' : ''))))] : []));
    root.querySelector('h2')?.focus();
  };

  // ----- Tests en QCM -----
  function runQcm(kind) {
    const cfg = {
      express: { set: blancSet(), minutes: 25, weight: () => 1 },
      t1q: { set: test1QcmSet(), minutes: T.t1.minutes, weight: t1Weight },
      t2: { set: test2Set(), minutes: T.t2.minutes, weight: () => 1 },
    }[kind];
    qcmExam(st, root, { ...cfg, label: BLANC_KIND[kind], closeHref: BASE + '/blanc', showPts: kind === 't1q',
      done: (score) => { st.blancDone(score, kind); return null; }, again: () => runQcm(kind), other: intro });
  }

  // ----- Test 1 rédigé : une situation longue, la moins récemment travaillée -----
  function runRedaction() {
    const pending = SITUATIONS_INFO.find((x) => st.getSituationDraft(x.id + ':exam'));
    const sit = pending || [...SITUATIONS_INFO].sort((a, b) => (s.sit[a.id]?.at || '').localeCompare(s.sit[b.id]?.at || ''))[0];
    root.replaceChildren(situationPlayer(st, sit, { exam: true, onDone: (score) => st.blancDone(score, 't1r'), onBack: intro }));
    window.scrollTo(0, 0);
  }
  intro();
  return [topbar(st, { title: 'Examen blanc', back: BASE }), root, bottomNav('blanc')];
}

// ---------- Test 1 : situations professionnelles longues en informatique ----------
const SIT_ICON = { class: '🏫', equip: '🖥️', learners: '👥', problem: '⚠️' };
const AR_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ'];
function situationContext(sit) {
  return h('section', { class: 'ex-card ex-sit-ctx', ...langAttrs(sit.lang || 'ar') },
    h('div', { class: 'ex-sit-blocks' }, sit.blocks.map((b) => h('div', { class: 'ex-sit-block ex-sit-' + b.k },
      h('h3', null, h('span', { 'aria-hidden': 'true' }, SIT_ICON[b.k] || '•'), ' ', b.t), h('p', null, b.p)))),
    sit.doc ? h('figure', { class: 'ex-sit-doc' }, h('figcaption', null, '📄 ', sit.doc.t),
      h('div', { class: 'ex-sit-tablewrap' }, h('table', null,
        h('thead', null, h('tr', null, sit.doc.head.map((x) => h('th', { scope: 'col' }, x)))),
        h('tbody', null, sit.doc.rows.map((r) => h('tr', null, r.map((c) => h('td', null, c)))))))) : null);
}

/**
 * Joueur d'une situation. Entraînement : questions révélées une à une, correction après chaque question.
 * Examen (exam: true) : 3 h, toutes les questions visibles, correction et auto-évaluation après la remise.
 * Les réponses sont gardées en brouillon : quitter la page ne fait rien perdre.
 */
function situationPlayer(st, sit, { exam = false, onDone = null, onBack = null } = {}) {
  const key = sit.id + (exam ? ':exam' : '');
  const draft = st.getSituationDraft(key) || { t0: Date.now(), answers: sit.questions.map(() => ({})), upTo: 0, handed: false };
  const A = draft.answers;
  let over = false; // situation terminée : plus aucun brouillon ne doit être réécrit
  const save = () => { if (!over) st.situationDraft(key, draft); };
  let saveT = 0; const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 400); };
  save();
  const root = h('div', { class: 'ex-sit', ...langAttrs(sit.lang || 'ar') });
  const qWrap = h('ol', { class: 'ex-sit-qs' });
  const blocks = [];
  const qPts = (q, a) => (q.type === 'qcm' ? (a.choice === q.a ? q.pts : 0) : q.grid.reduce((t, [, p], k) => t + (a.checked?.includes(k) ? p : 0), 0));
  const revealed = (i) => (exam ? draft.handed : !!A[i].done || !!A[i].shown);
  const totalEl = h('b', null, '');
  const updateTotal = () => { totalEl.textContent = `${fmtPts(scoreSituation(sit, A))}/20`; };
  const timer = exam && !draft.handed ? countdown(EXAM_2026.tests.t1.minutes * 60 - (Date.now() - draft.t0) / 1000, () => handIn()) : null;

  function qBlock(i) {
    const q = sit.questions[i]; const a = A[i]; const show = revealed(i);
    const head = h('header', { class: 'ex-sit-qh' }, h('span', { class: 'ex-sit-qn' }, `السؤال ${i + 1}`), h('span', { class: 'ex-sit-pts' }, show ? `${fmtPts(qPts(q, a))} / ${fmtPts(q.pts)} ن` : `${fmtPts(q.pts)} ن`));
    const body = [h('p', { class: 'ex-sit-q', tabindex: '-1' }, q.q)];
    const actions = [];
    if (q.type === 'qcm') {
      const opts = h('div', { class: 'ex-opts ex-sit-opts' }, q.o.map((o, k) => {
        const cls = 'ex-opt' + (a.choice === k ? ' sel' : '') + (show && k === q.a ? ' ok' : '') + (show && a.choice === k && k !== q.a ? ' ko' : '');
        return h('button', { type: 'button', class: cls, disabled: show, onclick: () => { a.choice = k; saveSoon(); rerender(i); } }, h('span', { class: 'ex-letter' }, AR_LETTERS[k]), h('span', null, o));
      }));
      body.push(opts);
      if (show) body.push(h('div', { class: 'ex-sit-fb ' + (a.choice === q.a ? 'ok' : 'ko') }, h('b', null, a.choice === q.a ? '✓ جواب صحيح' : a.choice == null ? '— لم تُجب' : `✗ الجواب الصحيح: ${AR_LETTERS[q.a]}`), h('p', null, q.why)));
      if (!exam && !show) actions.push(h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: a.choice == null, onclick: () => { a.done = true; save(); rerender(i); nextQ(i); } }, 'تحقق'));
    } else {
      const ta = h('textarea', { class: 'ex-sit-ta', rows: '6', ...langAttrs(sit.lang || 'ar'), placeholder: sit.lang === 'fr' ? 'Rédigez votre réponse…' : 'حرّر جوابك هنا…', 'aria-label': `جواب السؤال ${i + 1}`, readonly: exam && show ? true : null, oninput: (e) => { a.text = e.target.value; saveSoon(); } });
      ta.value = a.text || '';
      body.push(ta);
      if (show) {
        body.push(h('div', { class: 'ex-sit-model' }, h('h4', null, '📘 عناصر الإجابة النموذجية'), h('ul', null, q.model.map((m) => h('li', null, m)))));
        const sub = h('b', null, `${fmtPts(qPts(q, a))} / ${fmtPts(q.pts)}`);
        body.push(h('fieldset', { class: 'ex-sit-grid' }, h('legend', null, '✅ شبكة التقويم الذاتي: ضع علامة على ما تضمّنه جوابك فعلا'),
          q.grid.map(([c, p], k) => h('label', { class: 'ex-sit-crit' },
            h('input', { type: 'checkbox', checked: a.checked?.includes(k) || null, onchange: (e) => {
              a.checked = (a.checked || []).filter((x) => x !== k); if (e.target.checked) a.checked.push(k);
              saveSoon(); sub.textContent = `${fmtPts(qPts(q, a))} / ${fmtPts(q.pts)}`; head.lastChild.textContent = `${fmtPts(qPts(q, a))} / ${fmtPts(q.pts)} ن`; updateTotal();
            } }), h('span', null, c), h('small', null, `${fmtPts(p)} ن`))),
          h('p', { class: 'ex-sit-sub' }, 'نقطتك في هذا السؤال: ', sub)));
      }
      if (!exam && !show) actions.push(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => {
        if (!(a.text || '').trim() && !confirm('لم تحرر جوابا بعد. عرض عناصر الإجابة رغم ذلك؟')) return;
        a.shown = true; save(); rerender(i);
      } }, 'عرض عناصر الإجابة وشبكة التقويم'));
      if (!exam && show && !a.done) actions.push(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => { a.done = true; save(); rerender(i); nextQ(i); } }, i < sit.questions.length - 1 ? 'تأكيد نقطتي والانتقال إلى السؤال الموالي' : 'تأكيد نقطتي'));
    }
    return h('li', { class: 'ex-card ex-sit-qcard' + (show ? ' shown' : ''), id: `${sit.id}-q${i}` }, head, ...body, actions.length ? h('div', { class: 'ex-actions' }, ...actions) : null);
  }
  function rerender(i) { const nb = qBlock(i); blocks[i].replaceWith(nb); blocks[i] = nb; updateTotal(); }
  function nextQ(i) {
    if (i < sit.questions.length - 1) {
      if (draft.upTo <= i) { draft.upTo = i + 1; save(); const nb = qBlock(i + 1); blocks.push(nb); qWrap.append(nb); setTimeout(() => nb.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }
    } else finishBar();
  }
  function handIn() {
    timer?.stop(); draft.handed = true; save(); showScore();
    sit.questions.forEach((_, i) => rerender(i));
    foot.replaceChildren(h('p', { class: 'ex-muted' }, 'قارن كل جواب بعناصر الإجابة، ثم ضع العلامات في شبكة التقويم الذاتي. النقطة تتحدث تلقائيا.'),
      h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: finish }, 'تسجيل نقطتي النهائية'));
    blocks[0]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function finishBar() {
    foot.replaceChildren(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: finish }, 'عرض النتيجة النهائية'));
  }
  function finish() {
    const score = scoreSituation(sit, A);
    over = true; clearTimeout(saveT); timer?.stop();
    st.situationDone(sit.id, score); onDone?.(score); st.situationDraft(key, null);
    audio.play(score >= 14 ? 'complete' : score >= 10 ? 'success' : 'error');
    root.replaceChildren(
      h('section', { class: 'ex-end' },
        h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, score >= 14 ? '🏆' : score >= 10 ? '👍' : '📚'),
        h('small', null, exam ? 'الاختبار الأول · تحرير' : 'تدريب على وضعية'),
        h('h2', { tabindex: '-1' }, `${fmtPts(score)}/20`),
        eliminatedNote(score),
        h('p', null, sit.title)),
      h('ol', { class: 'ex-sit-recap' }, sit.questions.map((q, i) => h('li', null, h('span', null, `السؤال ${i + 1}`), h('b', null, `${fmtPts(qPts(q, A[i]))} / ${fmtPts(q.pts)}`)))),
      h('div', { class: 'ex-actions col' },
        h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => root.replaceWith(situationPlayer(st, sit, { exam, onDone, onBack })) }, 'إعادة هذه الوضعية'),
        h('a', { class: 'ex-btn', href: BASE + '/situations' }, 'وضعيات أخرى'),
        onBack ? h('button', { type: 'button', class: 'ex-btn ex-ghost', onclick: onBack }, 'Examen blanc') : h('a', { class: 'ex-btn ex-ghost', href: BASE }, 'Retour au parcours')));
    root.querySelector('h2')?.focus();
    window.scrollTo(0, 0);
  }

  const scoreBox = h('div', { class: 'ex-sit-score' });
  const showScore = () => scoreBox.replaceChildren(h('span', null, h('small', null, 'نقطتك'), totalEl));
  if (timer) scoreBox.append(timer.clock, h('span', null, h('small', null, 'مجموع النقط'), h('b', null, '20'))); else showScore();
  const shownCount = exam ? sit.questions.length : Math.min(draft.upTo + 1, sit.questions.length);
  for (let i = 0; i < shownCount; i++) { const b = qBlock(i); blocks.push(b); qWrap.append(b); }
  const foot = h('footer', { class: 'ex-sit-foot' });
  if (exam && !draft.handed) foot.append(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: () => { if (confirm('تسليم الورقة؟ لن تستطيع تعديل أجوبتك بعد ذلك.')) handIn(); } }, 'سلّم ورقتك'));
  else if (exam && draft.handed) handInBar();
  else if (A.every((a) => a.done)) finishBar();
  function handInBar() { foot.append(h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: finish }, 'تسجيل نقطتي النهائية')); }
  const intro = exam ? 'اقرأ الوضعية كاملة وحدد السياق والفاعلين والمشكل قبل الإجابة. التصحيح بعد التسليم.' : 'حرّر جوابك، ثم قارنه بعناصر الإجابة وقوّمه بالشبكة قبل الانتقال إلى السؤال الموالي.';
  const tip = h('p', { class: 'ex-muted ex-sit-tip' }, intro);
  const context = readSituation(situationContext(sit), [qWrap, foot, tip], qWrap.querySelector('.ex-sit-q'));
  updateTotal();
  root.append(
    h('header', { class: 'ex-sit-top', style: `--c:${sit.color}` },
      h('div', null, h('small', null, exam ? 'الاختبار الأول · دراسة وضعية مهنية · 3 ساعات' : `${sit.theme} · ${sit.level}`), h('h2', { tabindex: '-1' }, sit.title)),
      scoreBox),
    context, tip,
    qWrap, foot);
  return root;
}

function situationsScreen(st) {
  const s = st.state; const T = EXAM_2026.tests.t1;
  const cards = SITUATIONS_TRAINING.map((x) => {
    const r = s.sit[x.id]; const inProgress = !!st.getSituationDraft(x.id);
    return h('li', null, h('a', { class: 'ex-sit-card', href: `${BASE}/situations/${x.id}`, style: `--c:${x.color}`, ...langAttrs('ar') },
      h('span', { class: 'ex-sit-card-theme' }, x.theme),
      h('b', null, x.title),
      h('small', null, `${x.level} · ${x.questions.length} أسئلة · 20 نقطة`),
      h('span', { class: 'ex-sit-card-st' + (r && isEliminated(r.score) ? ' ko' : '') }, r ? `آخر نقطة ${fmtPts(r.score)}/20 · أحسن نقطة ${fmtPts(r.best)}/20` : inProgress ? 'قيد الإنجاز' : 'لم تُنجز بعد')));
  });
  return [topbar(st, { title: 'Test 1 · Situations', back: BASE }), h('div', { class: 'ex-body' },
    h('section', { class: 'ex-card ex-test' }, testHead(T),
      h('p', { class: 'ex-muted', ...langAttrs('ar') }, 'وضعيات مهنية طويلة يعيشها أستاذ المعلوميات في الثانوي التأهيلي: القسم، العتاد، المتعلمون، والمشكل، ثم أسئلة متدرجة (السياق والإشكال، التحليل، مناقشة رأي، اقتراحات عملية، الانفتاح على المؤسسة) مع عناصر الإجابة النموذجية وشبكة للتقويم الذاتي.'),
      h('div', { class: 'ex-actions' },
        h('a', { class: 'ex-btn ex-primary', href: BASE + '/blanc' }, 'Passer le test 1 en conditions réelles (3 h)'),
        h('a', { class: 'ex-btn', href: BASE + '/p/S1' }, 'QCM de situations (annales 2022-2025)'))),
    h('ol', { class: 'ex-sit-list' }, cards)), bottomNav('blanc')];
}
function situationPage(st, sit) {
  return [topbar(st, { title: 'Test 1 · Situation', back: BASE + '/situations' }), h('div', { class: 'ex-body' }, situationPlayer(st, sit)), bottomNav('blanc')];
}

// ---------- Profil ----------
function profileScreen(st) {
  const s = st.state; const all = overall(st);
  // Progression par partie : une barre par partie, regroupées par composante.
  const partsProg = h('ul', { class: 'ex-profprog' }, PARTS.map((p) => {
    const pr = st.partProgress(p.id);
    return h('li', { style: `--c:${p.color}`, ...langAttrs(p.lang) }, h('a', { href: `${BASE}/p/${p.id}` },
      h('span', { class: 'ex-pos-pi', 'aria-hidden': 'true' }, p.icon),
      h('span', { class: 'ex-pos-pt' }, h('b', { class: 'ex-title' }, p.short), progBar(pr.ratio, p.short)),
      h('small', null, `${pr.count}/${pr.levels}`)));
  }));
  let armed = false;
  const resetBtn = h('button', { type: 'button', class: 'ex-btn ex-danger', onclick: () => {
    if (!armed) { armed = true; resetBtn.textContent = 'Confirmer : tout effacer'; setTimeout(() => { armed = false; resetBtn.textContent = 'Réinitialiser ma progression'; }, 4000); return; }
    st.reset(); go(BASE);
  } }, 'Réinitialiser ma progression');
  const totalSeen = Object.keys(s.seen).length;
  return [topbar(st, { title: 'Profil', back: BASE }), h('div', { class: 'ex-body' },
    h('section', { class: 'ex-hero' }, h('div', { class: 'ex-rank ex-overall' }, h('div', null, h('small', null, 'Ma progression'), h('b', null, `${Math.round(all.ratio * 100)} %`),
      progBar(all.ratio, 'Progression globale'), h('small', null, `${all.done}/${all.total} niveaux terminés`)))),
    h('div', { class: 'ex-statgrid' },
      h('div', null, h('b', null, String(s.answered)), h('small', null, 'réponses')),
      h('div', null, h('b', null, `${totalSeen}/${QUESTIONS.length}`), h('small', null, 'questions vues'))),
    h('h2', { class: 'ex-h2' }, 'Progression par partie'),
    h('section', { class: 'ex-card' }, partsProg),
    h('h2', { class: 'ex-h2' }, 'Réglages'),
    h('section', { class: 'ex-card' }, themePicker()),
    h('section', { class: 'ex-card' }, textSizeControl()),
    h('div', { class: 'ex-actions col' }, soundBtn(), resetBtn),
    h('p', { class: 'ex-muted' }, 'Ta progression reste dans ce navigateur, liée à ton pseudo InfoPlay. Sources des questions : dossiers unifiés de préparation à l’examen d’aptitude professionnelle (informatique, secondaire qualifiant).')), bottomNav('profil')];
}

function soundBtn() {
  const label = () => (sfxOn() ? '🔊 Effets sonores activés' : '🔇 Activer les effets sonores');
  const b = h('button', { type: 'button', class: 'ex-btn' + (sfxOn() ? ' ex-on' : ''), onclick: () => { setSfx(!sfxOn()); b.textContent = label(); b.classList.toggle('ex-on', sfxOn()); sfx('correct'); } }, label());
  return b;
}

// ---------- Évaluation diagnostique des compétences (test de positionnement) ----------
const BAND_LABEL = { fr: { ok: 'Maîtrisé', mid: 'À consolider', low: 'Prioritaire' }, ar: { ok: 'متمكن', mid: 'يحتاج تثبيتا', low: 'أولوية' } };
function bandChip(st, partId, big = false) {
  const pos = st.lastPosition; const r = pos?.parts?.[partId];
  if (!r) return null;
  const lang = partById(partId)?.lang || 'fr';
  return h('span', { class: `ex-band ex-band-${r.band}` + (big ? ' big' : ''), title: `Diagnostic des compétences : ${r.ok}/${r.n}` }, BAND_LABEL[lang][r.band]);
}
function positionCard(st) {
  const pos = st.lastPosition;
  if (!pos) return h('a', { class: 'ex-poscard todo', href: BASE + '/diagnostic' },
    h('span', { class: 'ex-pos-ico', 'aria-hidden': 'true' }, examIcon('screen-diagnostic', '🧭', { size: 44 })),
    h('span', null, h('small', null, 'À faire en premier'), h('b', null, 'Évaluation diagnostique des compétences'), h('small', null, '30 questions de type examen · environ 20 min · repère tes lacunes avant les leçons')),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, '›'));
  const lv = levelOfScore(pos.ratio);
  return h('a', { class: 'ex-poscard', href: BASE + '/diagnostic/bilan' },
    h('span', { class: 'ex-pos-ico', 'aria-hidden': 'true' }, lv.icon),
    h('span', null, h('small', null, 'Mon diagnostic des compétences'), h('b', null, `${pos.score}/20 · ${lv.fr}`), h('small', null, pos.priorities.length ? `${pos.priorities.length} partie(s) prioritaire(s) · voir le bilan` : 'Aucune partie prioritaire · voir le bilan')),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, '›'));
}

function positionScreen(st, showReport) {
  const root = h('div', { class: 'ex-body ex-pos' });
  const groupName = { D: 'Didactique', M: 'Programme du TC', A: 'Sciences de l’éducation' };

  const intro = () => {
    const prev = st.lastPosition;
    root.replaceChildren(h('section', { class: 'ex-card ex-pos-intro' },
      h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-diagnostic', '🧭', { size: 72 })),
      h('h2', { tabindex: '-1' }, 'Évaluation diagnostique des compétences'),
      h('p', { class: 'ex-lead' }, 'Avant de commencer les leçons, mesure ton niveau sur l’ensemble de l’épreuve. Le bilan te montre tes lacunes, notion par notion, et réordonne ton parcours.'),
      h('ul', { class: 'ex-plan' },
        h('li', null, h('b', null, '12'), h('span', null, 'questions de didactique (3 par axe : planifier, gérer, évaluer, remédier)')),
        h('li', null, h('b', null, '8'), h('span', null, 'questions sur les 4 modules du tronc commun')),
        h('li', null, h('b', null, '10'), h('span', null, 'questions de sciences de l’éducation, en arabe')),
      ),
      h('ul', { class: 'ex-rules' },
        h('li', null, 'Questions de type examen, tirées en priorité des QCM « niveau examen 2025 » du qualifiant.'),
        h('li', null, 'Choisis une réponse puis touche « Question suivante ». Pas de correction pendant l’évaluation, pas d’indice.'),
        h('li', null, 'Si tu ne sais pas, touche « Je ne sais pas » plutôt que de deviner : le diagnostic sera plus juste.')),
      h('div', { class: 'ex-actions col' },
        h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: run }, prev ? 'Refaire l’évaluation' : 'Commencer l’évaluation'),
        prev ? h('a', { class: 'ex-btn', href: BASE + '/diagnostic/bilan' }, `Voir mon dernier bilan (${prev.score}/20)`) : null)));
  };

  function run() {
    const set = shuffleArr(positionSet()).map((q) => shuffled(q)); const ans = new Array(set.length).fill(undefined); let i = 0; const t0 = Date.now();
    const show = () => {
      const q = set[i]; const p = partById(q.part);
      const go = (val) => { ans[i] = val; if (i < set.length - 1) { i++; show(); window.scrollTo(0, 0); } else finish(); };
      const nextBtn = h('button', { type: 'button', class: 'ex-btn ex-primary', disabled: ans[i] == null, onclick: () => go(ans[i]) }, i < set.length - 1 ? (q.lang === 'ar' ? 'السؤال التالي' : 'Question suivante') : (q.lang === 'ar' ? 'عرض الحصيلة' : 'Voir mon bilan'));
      const opts = h('div', { class: 'ex-opts' }, q.options.map((o, k) => h('button', { type: 'button', class: 'ex-opt' + (ans[i] === k ? ' sel' : ''), style: `--i:${k}`, onclick: () => {
        ans[i] = k; [...opts.children].forEach((c, j) => c.classList.toggle('sel', j === k)); nextBtn.disabled = false;
      } }, h('span', { class: 'ex-letter' }, letters(q.lang)[k]), h('span', null, o, trOpt(o, q.lang)))));
      const dunno = h('button', { type: 'button', class: 'ex-hint-btn ex-dunno', onclick: () => go(null) }, q.lang === 'ar' ? '🤷 لا أعرف' : '🤷 Je ne sais pas');
      root.replaceChildren(h('div', { class: 'ex-player', style: `--c:${p.color}` },
        h('div', { class: 'ex-ptop' }, h('a', { class: 'ex-x', href: BASE, 'aria-label': 'Abandonner l’évaluation' }, '✕'),
          h('span', { class: 'ex-prog big', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(set.length), 'aria-valuenow': String(i) }, h('i', { style: `--w:${(i / set.length) * 100}%` })),
          textSizeMini(), h('span', { class: 'ex-chip' }, `${i + 1}/${set.length}`)),
        h('article', { class: 'ex-card ex-qcard', ...langAttrs(q.lang) },
          h('div', { class: 'ex-qmeta' }, h('span', { class: 'ex-tagp' }, examIcon(`part-${p.id}`, p.icon, { size: 20 }), ` ${groupName[q.part[0]]} · ${p.short}`), h('small', null, q.set === 1 ? (q.lang === 'ar' ? 'نموذج امتحان' : 'type examen 2025') : ''), trBtn(q.lang)),
          h('h2', { class: qClass(q), tabindex: '-1' }, q.q, qPill(q.q, q.options, q.lang)), opts, dunno, examNote(q)),
        h('footer', { class: 'ex-foot' }, nextBtn)));
      root.querySelector('.ex-q')?.focus({ preventScroll: true });
    };
    const finish = () => {
      const answers = ans.map((a) => (a === undefined ? null : a));
      const res = analyzePosition(set, answers);
      res.minutes = Math.max(1, Math.round((Date.now() - t0) / 60000));
      st.positionDone(res, res.missed);
      audio.play(res.ratio >= 0.6 ? 'complete' : 'success');
      report(res, set, answers);
    };
    show();
  }

  function report(res, set = null, answers = null) {
    const lv = levelOfScore(res.ratio);
    const bar = (ratio, band) => h('span', { class: 'ex-mbar ex-band-' + band }, h('i', { style: `--w:${Math.round(ratio * 100)}%` }));
    const groupsEl = h('div', { class: 'ex-pos-groups' }, ['D', 'M', 'A'].map((g) => {
      const v = res.groups[g]; if (!v) return null; const b = bandOf(v.ratio);
      return h('div', { class: 'ex-pos-g' }, h('b', { class: 'ex-title' }, groupName[g]), bar(v.ratio, b.id), h('small', null, `${v.ok}/${v.n} · ${b.fr}`));
    }));
    const partsEl = h('ol', { class: 'ex-pos-parts' }, PARTS.map((p) => {
      const r = res.parts[p.id]; if (!r) return null;
      return h('li', { style: `--c:${p.color}` }, h('a', { href: `${BASE}/p/${p.id}`, ...langAttrs(p.lang) },
        h('span', { class: 'ex-pos-pi', 'aria-hidden': 'true' }, examIcon(`part-${p.id}`, p.icon, { size: 36 })),
        h('span', { class: 'ex-pos-pt' }, h('b', { class: 'ex-title' }, p.title), bar(r.ok / r.n, r.band)),
        h('span', { class: `ex-band ex-band-${r.band}` }, `${r.ok}/${r.n} · ${BAND_LABEL[p.lang][r.band]}`)));
    }));
    const gapsEl = res.gaps.length ? h('ul', { class: 'ex-gaps' }, res.gaps.map((g) => {
      const p = partById(g.part);
      return h('li', { ...langAttrs(g.lang), style: `--c:${p.color}` }, h('details', null,
        h('summary', null, h('span', { class: 'ex-tagp' }, examIcon(`part-${p.id}`, p.icon, { size: 20 }), ` ${p.short}`), h('b', { class: 'ex-title' }, conceptTitle(g.id, g.lang)), g.unknown ? h('small', { class: 'ex-muted' }, g.lang === 'ar' ? ' · لا أعرف' : ' · « je ne sais pas »') : null),
        h('p', null, g.why, trLine(g.why, g.lang)), exampleBox(g.ex, g.lang), h('p', { class: 'ex-src' }, '📚 ', g.src),
        h('a', { class: 'ex-btn', href: `${BASE}/p/${g.part}/lecon` }, g.lang === 'ar' ? 'مراجعة الدرس' : 'Revoir la leçon')));
    })) : h('p', { class: 'ex-muted' }, 'Aucune notion ratée : bravo !');
    const pathEl = res.path.length ? h('ol', { class: 'ex-reco' }, res.path.map((id, k) => {
      const p = partById(id); const r = res.parts[id];
      return h('li', { style: `--c:${p.color};--i:${k}` }, h('span', { class: 'ex-reco-n' }, String(k + 1)),
        examIcon(`part-${p.id}`, null, { size: 24 }),
        h('span', { class: 'ex-reco-t', ...langAttrs(p.lang) }, h('b', { class: 'ex-title' }, p.title), h('small', null, BAND_LABEL[p.lang][r.band])),
        h('a', { class: 'ex-btn ex-primary', href: `${BASE}/p/${id}/lecon` }, p.lang === 'ar' ? 'ابدأ' : 'Commencer'));
    })) : h('p', { class: 'ex-muted' }, 'Toutes les parties sont maîtrisées : entraîne-toi avec les niveaux et l’examen blanc.');
    const correction = set ? h('details', { class: 'ex-card ex-pos-corr' }, h('summary', null, h('b', null, `Correction des ${set.length} questions`)), h('div', { class: 'ex-tr-row' }, trBtn('fr')),
      h('ol', { class: 'ex-correction' }, set.map((q, k) => {
        const ok = answers[k] === q.answer;
        return h('li', { class: ok ? 'ok' : 'ko', ...langAttrs(q.lang) }, h('details', null,
          h('summary', null, h('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : answers[k] == null ? '? ' : '✗ '), q.q, trLine(q.q, q.lang)),
          answers[k] != null && !ok ? h('p', { class: 'ex-yours' }, `${q.lang === 'ar' ? 'جوابك' : 'Ta réponse'} : ${letters(q.lang)[answers[k]]}. ${q.options[answers[k]]}`, trOpt(q.options[answers[k]], q.lang)) : null,
          h('p', { class: 'ex-reveal' }, `${q.lang === 'ar' ? 'الجواب الصحيح' : 'Bonne réponse'} : ${letters(q.lang)[q.answer]}. ${q.options[q.answer]}`, trOpt(q.options[q.answer], q.lang)),
          // Explication de la correction : feedback, sans traduction.
          h('div', { class: 'ex-fbx' }, h('p', null, conceptFor(q).why), exampleBox(exampleFor(q), q.lang, null, '')), examNote(q)));
      }))) : null;
    const first = res.path[0];
    root.replaceChildren(
      h('section', { class: 'ex-pos-hero' },
        h('span', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-diagnostic', lv.icon, { size: 64 })),
        h('div', null, h('small', null, 'Ton niveau'), h('h2', { tabindex: '-1' }, lv.fr),
          h('p', { class: 'ex-pos-score' }, h('b', null, `${res.score}/20`), ` · ${res.ok}/${res.total} bonnes réponses` + (res.unknown ? ` · ${res.unknown} « je ne sais pas »` : '') + (res.minutes ? ` · ${res.minutes} min` : '')),
          h('p', null, lv.text))),
      h('div', { class: 'ex-pos-grid' },
        h('section', { class: 'ex-card' }, h('h3', { class: 'ex-h2' }, 'Par composante'), groupsEl, h('h3', { class: 'ex-h2' }, 'Par partie'), partsEl,
          h('p', { class: 'ex-legend' }, MASTERY_BANDS.map((b) => h('span', { class: 'ex-band ex-band-' + b.id }, `${b.fr} ${b.id === 'ok' ? '≥ 75 %' : b.id === 'mid' ? '40–74 %' : '< 40 %'}`)))),
        h('div', { class: 'ex-pos-col' },
          h('section', { class: 'ex-card' }, h('h3', { class: 'ex-h2' }, '🗺️ Ton parcours recommandé'), h('p', { class: 'ex-muted' }, 'Commence par les parties prioritaires ; à égalité, la didactique passe d’abord (80 % de l’épreuve).'), pathEl),
          h('section', { class: 'ex-card' }, h('h3', { class: 'ex-h2' }, `🔍 Tes lacunes · ${res.gaps.length} notion(s)`), h('p', { class: 'ex-muted' }, 'Touche une notion pour lire l’essentiel et sa référence.'), h('div', { class: 'ex-tr-row' }, trBtn('fr')), gapsEl))),
      correction || '',
      h('div', { class: 'ex-actions col ex-pos-actions' },
        first ? h('a', { class: 'ex-btn ex-primary', href: `${BASE}/p/${first}/lecon` }, `Commencer le parcours : ${partById(first).short}`) : h('a', { class: 'ex-btn ex-primary', href: BASE + '/blanc' }, 'Passer l’examen blanc'),
        res.missed.length ? h('a', { class: 'ex-btn', href: BASE + '/revision' }, `Revoir les ${res.missed.length} questions ratées`) : null,
        h('button', { type: 'button', class: 'ex-btn', onclick: intro }, 'Refaire l’évaluation'),
        h('a', { class: 'ex-btn ex-ghost', href: BASE }, 'Retour au parcours')));
    root.querySelector('h2')?.focus();
  }

  if (showReport && st.lastPosition) report(st.lastPosition); else intro();
  return [topbar(st, { title: 'Diagnostic des compétences', back: BASE }), root, bottomNav('hub')];
}

// ---------- Accès par mot de passe ----------
// Simple verrou d'accès côté navigateur (pas une protection de sécurité : le code est lisible dans le source).
const ACCESS_CODE = '8888';
const ACCESS_KEY = 'infoplay.examen.access';
export const hasAccess = () => { try { return sessionStorage.getItem(ACCESS_KEY) === 'ok'; } catch { return false; } };
function lockScreen(onOpen) {
  const input = h('input', { id: 'ex-code', type: 'password', inputmode: 'numeric', autocomplete: 'off', maxlength: '12', required: true, 'aria-describedby': 'ex-code-msg', placeholder: '••••' });
  // Écran volontairement neutre : rien n'indique le contenu protégé.
  const msg = h('p', { id: 'ex-code-msg', class: 'ex-lock-msg', 'aria-live': 'polite' });
  const card = h('form', { class: 'ex-card ex-lock', onsubmit: (e) => {
    e.preventDefault();
    if (input.value.trim() === ACCESS_CODE) {
      try { sessionStorage.setItem(ACCESS_KEY, 'ok'); } catch {}
      audio.play('complete'); onOpen();
    } else {
      sfx('wrong'); vibrate([60, 40, 60]);
      msg.textContent = 'Mot de passe incorrect. Réessaie.'; msg.classList.add('ko');
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
      input.select();
    }
  } },
    h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, '🔒'),
    h('h2', { tabindex: '-1' }, 'Mot de passe'),
    h('label', { for: 'ex-code', class: 'ex-sr' }, 'Mot de passe'),
    input, msg,
    h('button', { type: 'submit', class: 'ex-btn ex-primary' }, 'Entrer'),
    h('a', { class: 'ex-btn', href: '#/profils' }, 'Retour à l’accueil'));
  setTimeout(() => input.focus(), 60);
  return h('div', { class: 'ex-body ex-lock-wrap' }, card);
}

// Clic sonore sur tout bouton ou lien du module ; les feuilles et fenêtres ajoutées au <body> ont le leur.
function moduleClick(e) { if (e.target.closest('button:not([disabled]),a,summary') && !e.target.closest('.ex-trbtn')) sfx('click'); }
if (typeof document !== 'undefined') document.addEventListener('click', (e) => { if (e.target.closest('.ex-layer') && e.target.closest('button:not(.ex-trbtn)')) sfx('click'); });

// ---------- Point d'entrée ----------

// ---------- Sous-plateforme « Spécification 2026 » : le test 2 organisé selon la grille officielle du CNEE ----------
// Composante 1 (علوم التربية, 20 %, en arabe) et composante 2 (didactique de l'informatique, 80 %, en français),
// 7 domaines et 26 sous-domaines. Chaque sous-domaine : une fiche « à retenir », des séries de 10 QCM corrigés et
// expliqués (questions de la banque rangées dans la spécification + questions rédigées pour les sous-domaines peu
// couverts), et un examen blanc de 70 QCM qui respecte les poids de chaque domaine.
const specMastery = (st) => {
  const cov = specCoverage(st); const total = cov.reduce((t, c) => t + c.total, 0); const ok = cov.reduce((t, c) => t + c.ok, 0);
  return { cov, total, ok, ratio: total ? ok / total : 0 };
};
function specTile(st) {
  const m = specMastery(st); const last = st.state.specExam?.[0];
  return h('a', { class: 'ex-spec-tile', href: BASE + '/spec' },
    h('span', { class: 'ex-spec-tile-i', 'aria-hidden': 'true' }, navIcon('spec')),
    h('span', null, h('b', null, 'Test 2 · préparation selon la spécification officielle 2026'),
      h('small', null, `علوم التربية 20 % · didactique de l’informatique 80 % · 26 sous-domaines, fiches et QCM · ${Math.round(m.ratio * 100)} % maîtrisé${last ? ` · dernier examen ${fmtPts(last.score)}/20` : ''}`)),
    h('span', { class: 'ex-chev', 'aria-hidden': 'true' }, '›'));
}
function specHub(st) {
  const m = specMastery(st); const byId = Object.fromEntries(m.cov.map((c) => [c.id, c]));
  const last = st.state.specExam?.[0];
  const head = h('section', { class: 'ex-card ex-spec-head' },
    h('h2', { tabindex: '-1' }, 'Test 2 · علوم التربية وديداكتيك المعلوميات'),
    h('p', { class: 'ex-muted' }, SPEC_SOURCE),
    h('ul', { class: 'ex-rules' },
      h('li', null, `Questions à choix multiples uniquement · 3 heures · coefficient 1 · note sur 20, éliminatoire sous ${EXAM_2026.eliminatory}/20.`),
      h('li', null, 'Composante 1 · sciences de l’éducation (20 %, en arabe) : psychologie 40, sociologie 40, évaluation et soutien 20.'),
      h('li', null, 'Composante 2 · didactique de l’informatique (80 %, en français) : planification, gestion, évaluation, remédiation, 25 % chacune.')),
    h('div', { class: 'ex-spec-meter' }, h('small', null, `Maîtrise globale : ${m.ok}/${m.total} questions réussies du premier coup`), progBar(m.ratio, 'Maîtrise de la spécification')),
    h('div', { class: 'ex-actions' },
      h('a', { class: 'ex-btn ex-primary', href: BASE + '/spec/blanc' }, `Examen blanc conforme · ${SPEC_SIZE} QCM · 3 h`),
      last ? h('span', { class: 'ex-test-last' + (isEliminated(last.score) ? ' ko' : '') }, `Dernier : ${fmtPts(last.score)}/20`) : null));
  const comps = SPEC.map((c) => h('section', { class: 'ex-group ex-spec-comp', ...langAttrs(c.lang) },
    h('header', { class: 'ex-spec-ch' }, h('span', { class: 'ex-spec-w' }, `${c.weight} %`), h('div', null, h('h2', null, c.title), h('p', null, c.note))),
    c.domains.map((d) => h('div', { class: 'ex-spec-dom', style: `--c:${d.color}` },
      h('h3', null, h('span', null, d.title), h('small', null, c.id === 'C1' ? `الوزن ${d.weight}` : `${d.weight} %`)),
      h('ol', { class: 'ex-spec-subs' }, d.subs.map((x) => {
        const cv = byId[x.id];
        return h('li', null, h('a', { class: 'ex-spec-sub', href: `${BASE}/spec/${x.id}` },
          h('span', { class: 'ex-spec-id' }, x.id),
          h('span', { class: 'ex-spec-sb' }, h('b', null, x.title),
            h('small', null, c.lang === 'ar' ? `${cv.total} سؤالا · ${cv.ok} متقنة · ${cv.concepts} مفهوما` : `${cv.total} questions · ${cv.ok} maîtrisées · ${cv.concepts} concepts`),
            progBar(cv.total ? cv.ok / cv.total : 0, x.title))));
      }))))));
  const hist = st.state.specExam?.length ? h('div', { class: 'ex-history' }, h('h3', null, 'Tes examens blancs conformes'),
    h('ol', null, st.state.specExam.map((b) => h('li', { class: isEliminated(b.score) ? 'ko' : null }, h('b', null, `${fmtPts(b.score)}/20`), ' · ', new Date(b.at).toLocaleDateString('fr-FR'))))) : null;
  return [topbar(st, { title: 'Test 2 · Spécification 2026', back: BASE }), h('div', { class: 'ex-body ex-spec' }, head, ...comps, hist), bottomNav('spec')];
}
// Termes à surligner dans la fiche : le nom de chaque concept (avant la parenthèse) et ses variantes séparées par « / ».
function conceptTerms(concepts) {
  const out = new Set();
  for (const a of concepts) for (const it of a.items) {
    const base = it.c.split(/[(:]/)[0];
    for (const t of base.split(/\s*[/،,]\s*|\s+et\s+|\s+vs\s+|\s+مقابل\s+/)) { const w = t.trim(); if (w.length >= 4) out.add(w); }
  }
  return [...out].sort((a, b) => b.length - a.length);
}
function markConcepts(text, terms) {
  if (!terms.length) return [text];
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${esc.join('|')})`, 'gi');
  return String(text).split(re).map((part, i) => (i % 2 ? h('mark', { class: 'ex-cpt-mark' }, part) : part)).filter((x) => x !== '');
}
function specSubPage(st, x) {
  const c = SPEC.find((k) => k.id === x.comp); const d = domainById(x.domain); const ar = x.lang === 'ar';
  const cv = specCoverage(st).find((k) => k.id === x.id); const fiches = ficheOf(x.id);
  const gen = specQuestions(x.id).filter((q) => q.spec).length;
  const concepts = conceptsOf(x.id); const terms = conceptTerms(concepts);
  return [topbar(st, { title: `${x.id} · ${ar ? 'علوم التربية' : 'Didactique'}`, back: BASE + '/spec' }), h('div', { class: 'ex-body ex-spec', style: `--c:${d.color}` },
    h('section', { class: 'ex-card ex-spec-head', ...langAttrs(x.lang) },
      h('small', { class: 'ex-spec-crumb' }, `${c.title} › ${d.title}`),
      h('h2', { tabindex: '-1' }, h('span', { class: 'ex-spec-id' }, x.id), ' ', x.title),
      h('div', { class: 'ex-spec-meter' }, h('small', null, ar ? `${cv.ok}/${cv.total} سؤالا متقنة من المحاولة الأولى` : `${cv.ok}/${cv.total} questions réussies du premier coup`), progBar(cv.total ? cv.ok / cv.total : 0, x.title)),
      h('p', { class: 'ex-muted' }, ar ? `${cv.total - gen} سؤالا من بنك المنصة و${gen} سؤالا محررة لهذا المجال، مع تغذية راجعة لكل اختيار وتلميحات.` : `${cv.total - gen} questions de la banque et ${gen} rédigées pour ce sous-domaine, avec feedback pour chaque option et indices.`),
      h('div', { class: 'ex-actions' }, h('a', { class: 'ex-btn ex-primary', href: `${BASE}/spec/${x.id}/quiz` }, ar ? 'تمرن · 10 أسئلة' : 'S’entraîner · 10 questions'))),
    h('h3', { class: 'ex-spec-h3', ...langAttrs(x.lang) }, ar ? 'بطاقة «ما يجب تذكره»' : 'Fiche « à retenir »'),
    ...fiches.map((f) => h('article', { class: 'ex-card ex-spec-fiche', ...langAttrs(x.lang) },
      h('h4', null, f.t), h('p', null, ...markConcepts(f.p, terms)),
      h('ul', { class: 'ex-spec-keys' }, f.keys.map((k) => h('li', null, ...markConcepts(k, terms)))),
      h('p', { class: 'ex-src' }, '📚 ', f.src))),
    concepts.length ? h('h3', { class: 'ex-spec-h3', ...langAttrs(x.lang) }, ar ? 'مفاهيم العلماء والباحثين في هذا المجال' : 'Concepts clés des auteurs de ce sous-domaine') : null,
    concepts.length ? h('p', { class: 'ex-muted', ...langAttrs(x.lang) }, ar ? 'كل مفهوم مع تعريفه ومثال من قسم المعلوميات. المفاهيم الواردة في البطاقة أعلاه مميزة باللون الأحمر الباهت.' : 'Chaque concept avec sa définition et un exemple en classe d’informatique. Les concepts cités dans la fiche ci-dessus sont surlignés en rouge pâle.') : null,
    ...concepts.map((a) => h('section', { class: 'ex-card ex-cpt-author', ...langAttrs(x.lang) },
      h('h4', { class: 'ex-cpt-who' }, '👤 ', a.who),
      h('div', { class: 'ex-cpt-list' }, a.items.map((it) => h('article', { class: 'ex-cpt' },
        h('b', { class: 'ex-cpt-c' }, it.c),
        h('p', { class: 'ex-cpt-d' }, it.d),
        h('p', { class: 'ex-cpt-ex' }, h('span', { class: 'ex-cpt-tag' }, ar ? 'مثال' : 'Exemple'), ' ', it.ex)))))),
    predictBlock({ lang: x.lang, forecast: forecastFor('spec:' + x.id, specQuestions(x.id)), genHref: `${BASE}/spec/${x.id}/gen` })), bottomNav('spec')];
}
function specExamScreen(st) {
  const root = h('div', { class: 'ex-body' });
  const intro = () => {
    root.replaceChildren(h('section', { class: 'ex-card ex-blanc-intro' },
      h('div', { class: 'ex-end-badge', 'aria-hidden': 'true' }, examIcon('screen-blanc', '📜', { size: 72 })),
      h('h2', { tabindex: '-1' }, 'Examen blanc · test 2 conforme à la spécification 2026'),
      h('p', { class: 'ex-muted' }, SPEC_SOURCE),
      h('ul', { class: 'ex-rules' },
        h('li', null, `${SPEC_SIZE} QCM en 3 heures, notés sur 20 · note éliminatoire sous ${EXAM_2026.eliminatory}/20.`),
        h('li', null, `Sciences de l’éducation (20 %, en arabe) : ${SPEC_PLAN.PSY} psychologie, ${SPEC_PLAN.SOC} sociologie, ${SPEC_PLAN.EVA} évaluation et soutien.`),
        h('li', null, `Didactique de l’informatique (80 %) : ${SPEC_PLAN.AX1} questions par axe (planification, gestion, évaluation, remédiation), tous les sous-domaines représentés.`),
        h('li', null, 'Pas d’indice ni de correction avant la remise. Le bilan par domaine indique quoi réviser.')),
      h('div', { class: 'ex-actions col' }, h('button', { type: 'button', class: 'ex-btn ex-primary', onclick: run }, 'Commencer (3 h)'), h('a', { class: 'ex-btn', href: BASE + '/spec' }, 'Retour à la spécification'))));
    root.querySelector('h2')?.focus();
  };
  const run = () => qcmExam(st, root, { set: specExamSet(), minutes: 180, weight: () => 1, label: 'Test 2 · spécification 2026', closeHref: BASE + '/spec', showPts: false,
    done: (score, set, ans) => {
      const dom = {}; const sub = {};
      set.forEach((q, k) => {
        const sid = specOf(q); const did = subById(sid).domain; const ok = ans[k] === q.answer;
        (dom[did] = dom[did] || [0, 0])[1]++; if (ok) dom[did][0]++;
        (sub[sid] = sub[sid] || [0, 0])[1]++; if (ok) sub[sid][0]++;
      });
      st.specExamDone(score, dom);
      const weak = Object.entries(sub).filter(([, [g, n]]) => g / n < 0.5).map(([id]) => subById(id));
      return h('div', { class: 'ex-spec-bilan' },
        h('h3', null, 'Bilan par domaine'),
        h('table', { class: 'ex-spec-tab' }, h('tbody', null, Object.keys(SPEC_PLAN).map((id) => {
          const [g, n] = dom[id] || [0, 0]; const dd = domainById(id);
          return h('tr', { class: n && g / n < 0.5 ? 'ko' : null }, h('th', { scope: 'row' }, dd.title), h('td', null, `${g}/${n}`), h('td', null, n ? `${Math.round((g / n) * 100)} %` : '—'));
        }))),
        weak.length ? h('div', null, h('h3', null, 'Sous-domaines à retravailler'), h('ul', { class: 'ex-spec-weak' }, weak.map((w) => h('li', null, h('a', { href: `${BASE}/spec/${w.id}` }, `${w.id} · ${w.title}`))))) : null);
    },
    again: run, other: intro });
  intro();
  return [topbar(st, { title: 'Examen blanc · spécification', back: BASE + '/spec' }), root, bottomNav('spec')];
}

export function examenScreen(q, pid) {
  // La roue des pionniers est en accès libre : pas de mot de passe.
  if (q[1] === 'roue') return h('main', { id: 'main', class: 'ex-app ex-roue', 'data-own-sound': '' }, roueView({ back: hasAccess() ? BASE : '#/profils', free: !hasAccess() }));
  if (!hasAccess()) {
    const main = h('main', { id: 'main', class: 'ex-app ex-locked', 'data-own-sound': '', onclick: moduleClick });
    main.append(lockScreen(() => main.replaceWith(examenScreen(q, pid))));
    return main;
  }
  const st = storeFor(pid || 'invite');
  const sub = q.slice(1);
  let view;
  let p = sub[0] === 'p' ? partById(sub[1]) : null;
  if(p?.group==='M') p={...p,title:p.id+' · '+workshops[p.id][0],lesson:[...p.lesson.map((card,i)=>enrichCard(card,p.id,i)),...technicalCards(p.id)]};
  if (p && sub[2] === 'lecon') view = lessonPlayer(st, unitLesson(p, sub[3]));
  else if (p && sub[2] === 'notes') view = notesPage(st, p);
  else if (p?.id === 'S2' && sub[2] === 'quick') view = [topbar(st, { title: 'أسئلة سريعة', back: BASE + '/p/S2' }),
    h('div', { class: 'ex-body' }, projectQuickQuestions()), bottomNav('hub')];
  else if (sub[0] === 'notes' && NOTES_GLOBAL[sub[1]]) view = globalNotesPage(st, NOTES_GLOBAL[sub[1]]);
  else if (p && sub[2] === 'n' && /^\d+$/.test(sub[3] || '')) view = quizPlayer(st, { mode: 'level', part: p, k: +sub[3] });
  else if (p && sub[2] === 'n' && techPath(p.id).some(s=>s.id===sub[3]))
    view = quizPlayer(st,{mode:'series',part:p,series:techPath(p.id).find(s=>s.id===sub[3])});
  else if (p && sub[2] === 'n' && situationById(sub[3])?.part === p.id)
    view = quizPlayer(st, { mode: 'series', part: p, series: situationById(sub[3]) });
  else if (p && sub[2] === 'gen') view = quizPlayer(st, { mode: 'gen', part: p });
  else if (p) view = partPage(st, p);
  else if (sub[0] === 'spec' && sub[1] === 'blanc') view = specExamScreen(st);
  else if (sub[0] === 'spec' && subById(sub[1]) && sub[2] === 'quiz') view = quizPlayer(st, { mode: 'spec', sub: sub[1] });
  else if (sub[0] === 'spec' && subById(sub[1]) && sub[2] === 'gen') view = quizPlayer(st, { mode: 'gen', sub: sub[1] });
  else if (sub[0] === 'spec' && subById(sub[1])) view = specSubPage(st, subById(sub[1]));
  else if (sub[0] === 'spec') view = specHub(st);
  else if (sub[0] === 'revision') view = quizPlayer(st, { mode: 'review' });
  else if (sub[0] === 'blanc') view = blancScreen(st);
  else if (sub[0] === 'situations' && situationById(sub[1])) {
    // Compatibilité avec les favoris enregistrés avant le rattachement aux modules.
    const sit = situationById(sub[1]);
    view = sit.part ? quizPlayer(st, { mode: 'series', part: partById(sit.part), series: sit }) : situationPage(st, sit);
  }
  else if (sub[0] === 'situations') view = situationsScreen(st);
  else if (sub[0] === 'diagnostic' || sub[0] === 'positionnement') view = positionScreen(st, sub[1] === 'bilan');
  else if (sub[0] === 'profil') view = profileScreen(st);
  else view = hub(st);
  return h('main', { id: 'main', class: 'ex-app', 'data-own-sound': '', onclick: moduleClick }, view);
}
