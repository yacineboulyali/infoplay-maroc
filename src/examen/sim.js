// Simulations pas à pas des leçons : chaque notion est jouée en courtes étapes « flat design » animées en HTML/CSS.
// Principes (explorable explanations, N. Case ; skill « talk-to-me-in-html ») : une idée par étape, légende collée
// à la scène, progression visible, chaque étape rejouable, animation seulement pour montrer un changement ou une
// cause, état final statique si l'utilisateur réduit les animations.
//
// Format d'une simulation : { steps: [{ c: 'légende', s: [acteurs], reset?: true }] }
// Une étape garde les acteurs des étapes précédentes (immobiles) et anime les siens : on construit la scène peu à peu.
// `reset: true` repart d'une scène vide. Coordonnées en % de la scène (16:10), x/y = centre de l'acteur.
// Acteurs (k) :
//   char  { x, y, who: 'student'|'teacher', c, mood: 'happy'|'think'|'sad'|'neutral', l }  personnage plat
//   box   { x, y, w, t, sub, c }                carte arrondie
//   icon  { x, y, e, c, l }                     pastille ronde (emoji ou texte court)
//   bub   { x, y, w, t, think }                 bulle de parole / de pensée
//   arrow { x1, y1, x2, y2, c, l, dash }        flèche tracée
//   bar   { x, y, w, v, c, l }                  jauge 0–100
//   chip  { x, y, t, c }                        étiquette
// Options communes : in ('pop' | 'fade' | 'up' | 'down' | 'left' | 'right' | 'draw' | 'grow'), d (délai ms),
// fx ('pulse' | 'shake' | 'float' | 'glow' | 'spin' | 'dim'), o (opacité finale 0–1).
import { h } from '../utils/dom.js';
import { sfx } from './sfx.js';

const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); kids.forEach((c) => c && e.append(c)); return e; };
const SKIN = ['#f2c9a0', '#d9a477', '#b07a4f'];

/** Personnage plat : tête, cheveux, corps ; l'humeur change la bouche et les sourcils. */
function person({ who = 'student', c = '#2b3fc4', mood = 'neutral', skin = 0 }) {
  const svg = sv('svg', { viewBox: '0 0 40 56', class: 'ex-a-person', 'aria-hidden': 'true' });
  const teacher = who === 'teacher';
  svg.append(
    sv('rect', { x: 8, y: 26, width: 24, height: 28, rx: 10, fill: c }),
    teacher ? sv('rect', { x: 17, y: 27, width: 6, height: 14, rx: 2, fill: '#fff', opacity: '.85' }) : null,
    sv('circle', { cx: 20, cy: 15, r: 10, fill: SKIN[skin % 3] }),
    sv('path', { d: teacher ? 'M10 13 Q12 3 20 4 Q28 3 30 13 Q26 8 20 8 Q14 8 10 13Z' : 'M10 14 Q10 4 20 4 Q30 4 30 14 Q27 9 20 9 Q13 9 10 14Z', fill: teacher ? '#4a3b2f' : '#2d2a26' }),
    sv('circle', { cx: 16.5, cy: 15, r: 1.3, fill: '#2d2a26' }),
    sv('circle', { cx: 23.5, cy: 15, r: 1.3, fill: '#2d2a26' }),
    sv('path', { d: { happy: 'M16 19 Q20 23 24 19', sad: 'M16 21 Q20 18 24 21', think: 'M17 20 L23 19.5', neutral: 'M17 20 L23 20' }[mood] || 'M17 20 L23 20', stroke: '#2d2a26', 'stroke-width': 1.4, fill: 'none', 'stroke-linecap': 'round' }),
    mood === 'think' ? sv('path', { d: 'M14 11 L19 12 M21 12 L26 11', stroke: '#2d2a26', 'stroke-width': 1, 'stroke-linecap': 'round' }) : null);
  return svg;
}

function actor(a, { color, isNew, idx }) {
  const c = a.c || color;
  const cls = ['ex-a', 'ex-a-' + a.k, isNew ? 'ex-a-new ex-in-' + (a.in || (a.k === 'arrow' ? 'draw' : 'pop')) : 'ex-a-old'];
  if (a.fx) cls.push('ex-fx-' + a.fx);
  const style = `--c:${c};--d:${(a.d ?? idx * 260)}ms;` + (a.o != null ? `--o:${a.o};` : '');
  if (a.k === 'arrow') return null; // tracées dans le calque SVG
  const pos = `left:${a.x}%;top:${a.y}%;` + (a.w ? `width:${a.w}%;` : '');
  let inner;
  switch (a.k) {
    case 'char': inner = [person(a), a.l ? h('span', { class: 'ex-a-lab' }, a.l) : null]; break;
    case 'box': inner = [h('b', null, a.t), a.sub ? h('small', null, a.sub) : null]; break;
    case 'icon': inner = [h('span', { class: 'ex-a-disc' }, a.e), a.l ? h('span', { class: 'ex-a-lab' }, a.l) : null]; break;
    case 'bub': inner = [h('span', null, a.t)]; if (a.think) cls.push('ex-a-think'); break;
    case 'bar': inner = [a.l ? h('span', { class: 'ex-a-lab' }, a.l) : null, h('span', { class: 'ex-a-track' }, h('i', { style: `--v:${a.v}%` }))]; break;
    case 'chip': inner = [a.t]; break;
    default: inner = [a.t || ''];
  }
  return h('div', { class: cls.join(' '), style: style + pos }, ...inner);
}

function arrows(list, color) {
  const svg = sv('svg', { class: 'ex-sim-svg', viewBox: '0 0 100 62.5', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  const defs = sv('defs');
  svg.append(defs);
  list.forEach(({ a, isNew, idx }, i) => {
    const c = a.c || color; const id = `ah${Math.random().toString(36).slice(2, 8)}${i}`;
    defs.append(sv('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, sv('path', { d: 'M0 0 L10 5 L0 10z', fill: c })));
    const y1 = a.y1 * 0.625; const y2 = a.y2 * 0.625;
    const len = Math.hypot(a.x2 - a.x1, y2 - y1) + 4;
    const line = sv('path', { d: `M${a.x1} ${y1} L${a.x2} ${y2}`, stroke: c, 'stroke-width': 2.2, fill: 'none', 'vector-effect': 'non-scaling-stroke', 'stroke-linecap': 'round', 'marker-end': `url(#${id})`,
      class: 'ex-arr' + (isNew ? ' ex-arr-new' : '') + (a.dash ? ' ex-arr-dash' : ''), style: `--len:${len};--d:${a.d ?? idx * 260}ms` });
    svg.append(line);
  });
  return svg;
}
function arrowLabels(list, color) {
  return list.filter(({ a }) => a.l).map(({ a, isNew, idx }) => h('span', { class: 'ex-a ex-a-alab' + (isNew ? ' ex-a-new ex-in-fade' : ' ex-a-old'),
    style: `--c:${a.c || color};--d:${(a.d ?? idx * 260) + 300}ms;left:${(a.x1 + a.x2) / 2}%;top:${(a.y1 + a.y2) / 2}%` }, a.l));
}

/** Lecteur : scène, légende, rail de progression, précédent / suivant / rejouer. */
export function simPlayer(sim, { color = '#6d4aff', lang = 'fr', cover = null, title = '' } = {}) {
  const ar = lang === 'ar';
  const steps = [...(cover ? [{ cover, c: cover.c || '', s: [] }] : []), ...sim.steps];
  let i = 0;
  const stage = h('div', { class: 'ex-sim-stage', role: 'img', 'aria-label': title });
  const cap = h('p', { class: 'ex-sim-cap', 'aria-live': 'polite' });
  const num = h('span', { class: 'ex-sim-num' });
  const dots = h('div', { class: 'ex-sim-dots', role: 'tablist', 'aria-label': ar ? 'خطوات الشرح' : 'Étapes de l’explication' },
    steps.map((_, k) => h('button', { type: 'button', class: 'ex-sim-dot', role: 'tab', 'aria-label': (ar ? 'الخطوة ' : 'Étape ') + (k + 1), onclick: () => show(k) })));
  const prev = h('button', { type: 'button', class: 'ex-sim-btn', 'aria-label': ar ? 'الخطوة السابقة' : 'Étape précédente', onclick: () => show(i - 1) }, ar ? '→' : '←');
  const next = h('button', { type: 'button', class: 'ex-sim-btn ex-sim-next' });
  const replay = h('button', { type: 'button', class: 'ex-sim-btn', title: ar ? 'إعادة الخطوة' : 'Rejouer l’étape', 'aria-label': ar ? 'إعادة الخطوة' : 'Rejouer l’étape', onclick: () => show(i, true) }, '↻');

  function sceneFor(k) {
    let from = 0; for (let j = k; j >= 0; j--) if (steps[j].reset || steps[j].cover) { from = j; break; }
    const acts = [];
    // En arabe la scène se lit de droite à gauche : on la retourne horizontalement (les textes restent lisibles).
    const flip = (a) => (!ar ? a : a.k === 'arrow' ? { ...a, x1: 100 - a.x1, x2: 100 - a.x2 } : { ...a, x: 100 - a.x });
    for (let j = from; j <= k; j++) (steps[j].s || []).forEach((a, idx) => acts.push({ a: flip(a), isNew: j === k, idx }));
    return acts;
  }
  function show(k, again = false) {
    if (k < 0 || k >= steps.length) return;
    if (k !== i || again) sfx('flip');
    i = k; const st = steps[k];
    stage.replaceChildren();
    if (st.cover) stage.append(h('div', { class: 'ex-sim-cover' }, st.cover.node));
    else {
      const acts = sceneFor(k);
      const arr = acts.filter(({ a }) => a.k === 'arrow');
      if (arr.length) stage.append(arrows(arr, color), ...arrowLabels(arr, color));
      acts.filter(({ a }) => a.k !== 'arrow').forEach(({ a, isNew, idx }) => stage.append(actor(a, { color, isNew, idx })));
    }
    cap.textContent = st.c;
    num.textContent = `${k + 1}/${steps.length}`;
    [...dots.children].forEach((d, j) => { d.classList.toggle('on', j === k); d.classList.toggle('seen', j < k); d.setAttribute('aria-selected', String(j === k)); });
    prev.disabled = k === 0;
    const last = k === steps.length - 1;
    next.textContent = last ? (ar ? 'من البداية ↺' : 'Recommencer ↺') : (ar ? 'التالي ←' : 'Suivant →');
    next.onclick = () => show(last ? 0 : k + 1);
  }
  const fig = h('figure', { class: 'ex-sim', style: `--c:${color}`, dir: ar ? 'rtl' : 'ltr', lang },
    h('div', { class: 'ex-sim-head' }, h('span', { class: 'ex-sim-badge' }, ar ? '▶ شرح بالخطوات' : '▶ Explication pas à pas'), num),
    stage, cap,
    h('div', { class: 'ex-sim-bar' }, prev, dots, replay, next));
  fig.addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea')) return;
    const fwd = ar ? 'ArrowLeft' : 'ArrowRight'; const bwd = ar ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === fwd) { e.preventDefault(); show(i + 1); } else if (e.key === bwd) { e.preventDefault(); show(i - 1); }
  });
  show(0);
  return fig;
}
