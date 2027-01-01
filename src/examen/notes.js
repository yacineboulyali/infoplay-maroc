// Fiches « leçon rapide » (notes) : l'essentiel à savoir pour l'examen, en blocs interactifs.
// Blocs : p (paragraphe), nums (chiffres à toucher), bar (barre segmentée proportionnelle, un segment par titre ou
// chapitre), acc (accordéon), tabs (onglets), list, time (chronologie), trap (pièges ✗ / ✓), flash (cartes à
// retourner), link (renvoi vers une autre fiche). Chaque fiche de partie se termine par quelques questions du parcours
// prédictif de la partie (construit sur les annales 2021-2025) et un accès direct à ce parcours (rouge brun).
import { h } from '../utils/dom.js';
import { NOTES_REF } from './data/notes-ref.js';
import { NOTES_PARTS } from './data/notes-parts.js';
import { technicalCards } from './data/tech-lessons.js';

export const NOTES_GLOBAL = { REF: NOTES_REF };
export const notesOf = (partId) => {
  const note=NOTES_PARTS[partId];
  const cards=technicalCards(partId);
  if(!note || !cards.length) return note || null;
  return {...note,blocks:[...note.blocks,
    {k:'acc',t:'Spécialité · cas pratiques',items:cards.map(c=>[c.t,c.example])},
    {k:'flash',t:'Questions rapides · retourne les cartes',items:cards.map(({check:q})=>[q.q,q.o[q.a]+' · '+q.why])}]};
};

const T = {
  ar: { tap: 'المس للتفاصيل', flip: 'المس لترى الجواب', wrong: 'خطأ شائع', right: 'الصحيح', from: 'من', to: 'إلى', open: 'افتح', seen: '🔮 مسار تنبؤي: أسئلة محتملة', answer: 'الجواب' },
  fr: { tap: 'Touche pour le détail', flip: 'Touche pour voir la réponse', wrong: 'Erreur fréquente', right: 'Correct', from: 'de', to: 'à', open: 'Ouvrir', seen: '🔮 Parcours prédictif : questions probables', answer: 'Réponse' },
};

function nums(b, L) {
  return h('div', { class: 'ex-nt-nums' }, b.items.map(([big, label, detail]) => {
    const d = h('small', { class: 'ex-nt-num-d', hidden: true }, detail);
    const btn = h('button', { type: 'button', class: 'ex-nt-num', 'aria-expanded': 'false', title: L.tap, onclick: () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open)); d.hidden = !open; btn.classList.toggle('open', open);
    } }, h('b', { dir: 'ltr' }, big), h('span', null, label), d);
    return btn;
  }));
}

function bar(b, L) {
  const total = b.items.reduce((s, it) => s + (it[3] - it[2] + 1), 0);
  const panel = h('div', { class: 'ex-nt-bar-panel', 'aria-live': 'polite' });
  const segs = h('div', { class: 'ex-nt-bar', role: 'tablist' });
  const show = (i) => {
    const [code, title, from, to, detail] = b.items[i]; const n = to - from + 1;
    [...segs.children].forEach((s, j) => { s.classList.toggle('on', j === i); s.setAttribute('aria-selected', String(j === i)); });
    panel.replaceChildren(h('p', { class: 'ex-nt-bar-h' }, h('b', null, `${code} · ${title}`), h('span', { class: 'ex-nt-chip' }, from === to ? `${from}` : `${L.from} ${from} ${L.to} ${to}`, ` · ${b.unit} : ${n}`)), h('p', null, detail));
  };
  b.items.forEach(([code, title, from, to], i) => {
    const n = to - from + 1;
    segs.append(h('button', { type: 'button', role: 'tab', class: 'ex-nt-seg', style: `flex:${n} 1 0;--k:${i}`, title: `${code} · ${title} (${n})`, onclick: () => show(i) },
      h('b', null, String(n)), h('small', null, code)));
  });
  show(0);
  return [h('p', { class: 'ex-nt-total' }, `${b.unit} : ${total}`), segs, panel];
}

function acc(b) {
  return h('div', { class: 'ex-nt-acc' }, b.items.map(([head, body], i) => h('details', i === 0 ? { open: true } : null, h('summary', null, head), h('p', null, body))));
}

function tabs(b) {
  const panel = h('div', { class: 'ex-nt-tabpanel', role: 'tabpanel' });
  const bar = h('div', { class: 'ex-nt-tabs', role: 'tablist' });
  const show = (i) => {
    [...bar.children].forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', String(j === i)); });
    panel.replaceChildren(h('ul', null, b.tabs[i][1].map((x) => h('li', null, x))));
  };
  b.tabs.forEach(([label], i) => bar.append(h('button', { type: 'button', role: 'tab', class: 'ex-nt-tab', onclick: () => show(i) }, label)));
  show(0);
  return [bar, panel];
}

function flash(b, L) {
  return h('div', { class: 'ex-nt-flash' }, b.items.map(([q, a]) => {
    const btn = h('button', { type: 'button', class: 'ex-nt-card', 'aria-pressed': 'false', title: L.flip, onclick: () => {
      const on = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('flip', on);
    } }, h('span', { class: 'ex-nt-card-q' }, q), h('span', { class: 'ex-nt-card-a' }, '✓ ', a));
    return btn;
  }));
}

function trap(b, L) {
  return h('ul', { class: 'ex-nt-trap' }, b.items.map(([wrong, right]) => h('li', null,
    h('p', { class: 'ko' }, h('span', { 'aria-label': L.wrong }, '✗'), wrong), h('p', { class: 'ok' }, h('span', { 'aria-label': L.right }, '✓'), right))));
}

function block(b, L, base) {
  const body = b.k === 'p' ? h('p', { class: 'ex-nt-p' }, b.x)
    : b.k === 'nums' ? nums(b, L)
    : b.k === 'bar' ? bar(b, L)
    : b.k === 'acc' ? acc(b)
    : b.k === 'tabs' ? tabs(b)
    : b.k === 'list' ? h('ul', { class: 'ex-nt-list' }, b.items.map((x) => h('li', null, x)))
    : b.k === 'time' ? h('ol', { class: 'ex-nt-time' }, b.items.map(([d, x]) => h('li', null, h('b', null, d), h('span', null, x))))
    : b.k === 'trap' ? trap(b, L)
    : b.k === 'flash' ? flash(b, L)
    : b.k === 'link' ? h('a', { class: 'ex-nt-link', href: `${base}/notes/${b.to}` }, h('span', { 'aria-hidden': 'true' }, NOTES_GLOBAL[b.to]?.icon || '📒'), h('span', null, h('b', null, NOTES_GLOBAL[b.to]?.title || b.to), h('small', null, b.x)))
    : null;
  return h('section', { class: 'ex-nt-block ex-nt-b-' + b.k }, b.t ? h('h3', null, b.t) : null, body);
}

/** Questions du parcours prédictif de la partie : énoncé, puis réponse à découvrir. */
function seenBlock(qs, L, letters) {
  if (!qs.length) return null;
  return h('section', { class: 'ex-nt-block ex-nt-seen' }, h('h3', null, L.seen),
    h('div', { class: 'ex-nt-flash' }, qs.map((q) => {
      const btn = h('button', { type: 'button', class: 'ex-nt-card', 'aria-pressed': 'false', title: L.flip, onclick: () => {
        const on = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('flip', on);
      } }, h('span', { class: 'ex-nt-card-q' }, q.ctx ? h('small', null, q.ctx) : null, ' ', q.q),
        h('span', { class: 'ex-nt-card-a' }, `✓ ${letters[q.answer]}. ${q.options[q.answer]}`, h('small', null, q.coach?.k || '')));
      return btn;
    })));
}

/**
 * Corps d'une fiche.
 * @param note  { title, sub, lang, color, blocks }
 * @param opts  { base, seen: questions du parcours prédictif, letters, predHref, predLabel, lessonHref, lessonLabel }
 */
export function renderNotes(note, opts) {
  const L = T[note.lang === 'ar' ? 'ar' : 'fr'];
  return h('article', { class: 'ex-notes', style: `--c:${note.color || 'var(--ex-pri)'}` },
    h('header', { class: 'ex-nt-head' }, h('span', { class: 'ex-nt-ico', 'aria-hidden': 'true' }, note.icon || '⚡'),
      h('div', null, h('h2', { tabindex: '-1' }, note.title), note.sub ? h('p', null, note.sub) : null)),
    note.blocks.map((b) => block(b, L, opts.base)),
    seenBlock(opts.seen || [], L, opts.letters || []),
    opts.predHref || opts.lessonHref ? h('div', { class: 'ex-nt-cta' },
      opts.predHref ? h('a', { class: 'ex-btn ex-pred-btn', href: opts.predHref }, '🔮 ', opts.predLabel) : null,
      opts.lessonHref ? h('a', { class: 'ex-btn', href: opts.lessonHref }, opts.lessonLabel) : null) : null);
}
