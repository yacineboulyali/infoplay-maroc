// « عجلة الرواد » (#/examen/roue), accessible sans mot de passe : un cadran des 7 domaines, puis un cadran des pionniers
// du domaine choisi. Le cadran, façon lunette de montre, ne tourne que sous le doigt (dans les deux sens, sans élan ni
// rotation automatique) et se cale sur l'élément le plus proche ; toucher un élément l'amène en haut et l'ouvre. Aucun
// clignotement. Le pionnier s'ouvre dans une feuille glissante (افهم ← احفظ ← مثال).
import { h } from '../utils/dom.js';
import { DOMAINS, PIONEERS } from './data/rouad.js';
import { diagram } from './rouad-diagram.js';
import { sfxOn, setSfx } from './sfx.js';
import { QUESTIONS } from './engine.js';
import { PARTS } from './data/parts.js';
import { NOTES_PARTS } from './data/notes-parts.js';
import { SPEC_SUBS, specQuestions, ficheOf, conceptsOf } from './spec.js';

const DOM = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));
const DONE_KEY = 'rouad.done.v1';
const store = (fn) => { try { return fn(); } catch { return null; } };
const loadDone = () => new Set(JSON.parse(store(() => localStorage.getItem(DONE_KEY)) || '[]'));
const saveDone = (s) => store(() => localStorage.setItem(DONE_KEY, JSON.stringify([...s])));
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const vibrate = (p) => { try { navigator.vibrate?.(p); } catch {} };

// ---------- Parties de la plateforme qui citent chaque pionnier (calculé une fois, au premier tirage)
let mentions = null;
const AR = 'ء-ي';
const wordRx = (w) => (/[ء-ي]/.test(w)
  ? new RegExp('(?:^|[^' + AR + '])(?:[وبلفك]|ال)?' + w + '(?![' + AR + '])', 'g')
  : new RegExp('(?<![A-Za-zÀ-ÿ])' + w + '(?![a-zà-ÿ])', 'g'));
export function mentionsOf(p) {
  if (!mentions) {
    const corpus = PARTS.map((x) => ({ label: x.id + ' · ' + (x.short || x.title), text: JSON.stringify([x, NOTES_PARTS[x.id] || '', QUESTIONS.filter((q) => q.part === x.id).map((q) => [q.q, q.options, q.just, q.fbw, q.coach])]) }))
      .concat(SPEC_SUBS.map((s) => ({ label: 'اختبار 2 · ' + s.id + ' ' + s.title, text: JSON.stringify([s, specQuestions(s.id), ficheOf(s.id), conceptsOf(s.id)]) })));
    mentions = {};
    for (const x of PIONEERS) {
      const rx = x.al.map(wordRx);
      mentions[x.id] = corpus.map((c) => ({ label: c.label, n: rx.reduce((t, r) => t + (c.text.match(r) || []).length, 0) })).filter((m) => m.n).sort((a, b) => b.n - a.n).slice(0, 6);
    }
  }
  return mentions[p.id] || [];
}

// ---------- Sons synthétisés (respectent le réglage son du module)
let ctx = null;
function ac() {
  if (!sfxOn()) return null;
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  ctx = new C(); return ctx;
}
function blip(f, { at = 0, dur = 0.05, g = 0.12, type = 'triangle', to = f } = {}) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + at; const o = a.createOscillator(); const v = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.004); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
const SND = {
  tick: () => blip(1500, { dur: 0.022, g: 0.05, to: 900 }),
  win: () => { blip(660, { dur: 0.14, g: 0.08, type: 'sine' }); blip(880, { at: 0.1, dur: 0.18, g: 0.08, type: 'sine' }); },
  open: () => blip(520, { dur: 0.12, g: 0.1, to: 880 }),
};
const play = (k, x) => { try { SND[k]?.(x); } catch { /* sans son */ } };

// ---------- Cadran (façon lunette de montre)
// Le cadran ne tourne que sous le doigt, dans le sens voulu, sans élan ni rotation automatique ; au lâcher il se cale
// sur l'élément le plus proche. L'élément en haut (repère de midi) est l'élément courant. Toucher un élément l'amène
// en haut puis l'ouvre. Les étiquettes restent droites, comme les chiffres d'une horloge. Clavier : ← → et Entrée.
const SVGNS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); kids.forEach((c) => c && e.append(c)); return e; };
const pt = (r, deg) => { const a = (deg * Math.PI) / 180; return [r * Math.sin(a), -r * Math.cos(a)]; };
const mod = (a, n) => ((a % n) + n) % n;

/** items: [{ label, icon?, color, mark? }] · onPick(i) à l'ouverture · onChange(i) quand l'élément du haut change */
export function makeDial(items, { onPick, onChange, label = 'قرص' } = {}) {
  const n = items.length; const s = 360 / n; const R = n > 8 ? 80 : 76;
  const rot = svg('g', { class: 'rw-rot' });
  // Graduations de minutes : 60 traits, un trait long toutes les 5.
  for (let i = 0; i < 60; i++) {
    const long = i % 5 === 0; const [x1, y1] = pt(long ? 97 : 100, i * 6); const [x2, y2] = pt(106, i * 6);
    rot.append(svg('line', { x1: x1.toFixed(2), y1: y1.toFixed(2), x2: x2.toFixed(2), y2: y2.toFixed(2), class: long ? 'rw-tk rw-tk5' : 'rw-tk' }));
  }
  const chips = items.map((it, i) => {
    const [x, y] = pt(R, i * s); const txt = (it.icon ? it.icon + ' ' : '') + it.label + (it.mark ? ' ✓' : '');
    const fs = n > 8 ? 7.6 : 8.4; const w = Math.min(n > 8 ? 50 : 80, [...txt].length * fs * 0.52 + (it.icon ? fs * 0.6 : 0) + 12);
    const g = svg('g', { class: 'rw-chip', 'data-i': i, role: 'button', 'aria-label': it.label });
    g.append(svg('rect', { x: -w / 2, y: -9.5, width: w, height: 19, rx: 9.5, fill: it.color }));
    const t = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': fs, y: 0.5 }); t.textContent = txt; g.append(t);
    rot.append(g);
    return { g, x, y };
  });
  const face = svg('g', { class: 'rw-face' },
    svg('circle', { r: 113, class: 'rw-bezel' }), svg('circle', { r: 107, class: 'rw-dialbg' }), svg('circle', { r: 44, class: 'rw-hubbg' }));
  const marker = svg('path', { class: 'rw-marker', d: 'M-7 -119 L7 -119 L0 -108 Z' });
  const el = svg('svg', { viewBox: '-122 -122 244 244', class: 'rw-dial', tabindex: '0', role: 'group', 'aria-label': label }, face, rot, marker);
  const center = h('div', { class: 'rw-center' });
  const wrap = h('div', { class: 'rw-dialwrap' }, el, center);

  let theta = 0; let cur = -1; let anim = 0; let drag = null;
  const indexAt = () => mod(Math.round(-theta / s), n);
  const apply = () => {
    rot.setAttribute('transform', `rotate(${theta.toFixed(2)})`);
    chips.forEach((c) => c.g.setAttribute('transform', `translate(${c.x.toFixed(2)} ${c.y.toFixed(2)}) rotate(${(-theta).toFixed(2)})`));
    const i = indexAt();
    if (i !== cur) {
      if (cur >= 0) { chips[cur].g.classList.remove('on'); play('tick'); }
      cur = i; chips[i].g.classList.add('on'); onChange?.(i, center);
    }
  };
  // Rotation douce vers un élément (chemin le plus court), sans rebond.
  const rotateTo = (i, then) => {
    cancelAnimationFrame(anim);
    const target = theta + (mod(-i * s - theta + 180, 360) - 180); const from = theta; const dist = Math.abs(target - from);
    const dur = reduced() ? 0 : Math.min(520, 160 + dist * 2.2); const t0 = performance.now();
    const step = (t) => {
      const k = dur ? Math.min(1, (t - t0) / dur) : 1; const e = 1 - Math.pow(1 - k, 3);
      theta = from + (target - from) * e; apply();
      if (k < 1) anim = requestAnimationFrame(step); else then?.();
    };
    anim = requestAnimationFrame(step);
  };
  const angleOf = (e) => { const r = el.getBoundingClientRect(); const x = e.clientX - (r.left + r.width / 2); const y = e.clientY - (r.top + r.height / 2); return (Math.atan2(x, -y) * 180) / Math.PI; };
  el.addEventListener('pointerdown', (e) => {
    cancelAnimationFrame(anim);
    const chip = e.target.closest('.rw-chip');
    drag = { a: angleOf(e), moved: 0, chip: chip ? +chip.dataset.i : null };
    try { el.setPointerCapture?.(e.pointerId); } catch {} el.classList.add('grab');
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let d = angleOf(e) - drag.a; d = mod(d + 180, 360) - 180; drag.a += d; drag.moved += Math.abs(d);
    if (drag.moved < 3) return;
    theta += d; apply();
  });
  const release = () => {
    if (!drag) return; el.classList.remove('grab');
    const { moved, chip } = drag; drag = null;
    if (moved < 3 && chip !== null) rotateTo(chip, () => onPick?.(chip)); // toucher : amener en haut puis ouvrir
    else rotateTo(indexAt()); // glisser : se caler sur l'élément le plus proche
  };
  el.addEventListener('pointerup', release); el.addEventListener('pointercancel', release);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); rotateTo(mod(cur - 1, n)); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); rotateTo(mod(cur + 1, n)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick?.(cur); }
  });
  apply();
  return { el: wrap, rotateTo, get current() { return cur; } };
}

// ---------- Feuille glissante d'un pionnier
export function pioneerSheet(p, { done, onToggle, onOther }) {
  const d = DOM[p.dom];
  const layer = h('div', { class: 'rw-layer', dir: 'rtl', lang: 'ar' });
  const backdrop = h('div', { class: 'rw-backdrop' });
  const close = () => { sheet.style.transform = 'translateY(105%)'; backdrop.style.opacity = '0'; document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', close); setTimeout(() => layer.remove(), 260); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  const ms = mentionsOf(p);
  const okBtn = h('button', { type: 'button', class: 'rw-btn rw-ok' + (done ? ' on' : '') }, done ? 'محفوظ ✓' : 'حفظته ✓');
  okBtn.onclick = () => { const on = onToggle(); okBtn.classList.toggle('on', on); okBtn.textContent = on ? 'محفوظ ✓' : 'حفظته ✓'; if (on) { play('win'); vibrate(20); } };
  const dg = h('div', { class: 'rw-dg' }); dg.innerHTML = diagram(p, d.color);
  const body = h('div', { class: 'rw-sheet-body' },
    dg,
    h('section', { class: 'rw-step', style: `--c:${d.color}` }, h('h3', null, h('i', null, '1'), 'افهم'), h('p', null, p.u)),
    h('section', { class: 'rw-step rw-mem', style: `--c:${d.color}` }, h('h3', null, h('i', null, '2'), 'احفظ'), h('ul', null, p.m.map((x) => h('li', null, x))), h('div', { class: 'rw-key' }, '🔑 ', p.key)),
    h('section', { class: 'rw-step rw-ex', style: `--c:${d.color}` }, h('h3', null, h('i', null, '3'), 'مثال حقيقي من القسم'), h('p', null, p.ex)),
    h('p', { class: 'rw-parts' }, '📍 يُذكر في المنصة: ', ms.length ? ms.map((m, i) => [i ? ' · ' : '', m.label, ' ', h('b', null, `(${m.n})`)]) : 'لا يُذكر بالاسم في المنصة'),
    h('div', { class: 'rw-sheet-acts' }, okBtn,
      h('button', { type: 'button', class: 'rw-btn', onclick: () => close() }, 'رائد آخر من المجال'),
      h('button', { type: 'button', class: 'rw-btn', onclick: () => { close(); onOther(); } }, 'مجال آخر')));
  const head = h('div', { class: 'rw-sheet-head', style: `background:${d.color}` },
    h('span', { class: 'rw-grip', 'aria-hidden': 'true' }),
    h('div', { class: 'rw-sheet-t' }, h('h2', { tabindex: '-1' }, p.ar), h('small', { dir: 'ltr' }, `${p.fr} · ${p.d}`),
      h('span', { class: 'rw-tags' }, h('span', null, d.icon + ' ' + d.ar), h('span', null, p.school))),
    h('button', { type: 'button', class: 'rw-x', 'aria-label': 'إغلاق', onclick: close }, '✕'));
  const sheet = h('div', { class: 'rw-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': p.ar }, head, body);
  layer.append(backdrop, sheet);
  backdrop.onclick = close;
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', close); // changer de page ferme la feuille
  // Positions : plein écran (0), mi-hauteur (peek) ; on ferme en tirant plus bas.
  const peek = () => Math.round(sheet.offsetHeight * 0.32);
  let y = 0; let start = null;
  const setY = (v, anim) => { y = v; sheet.style.transition = anim ? 'transform .28s cubic-bezier(.2,.9,.3,1.1)' : 'none'; sheet.style.transform = `translateY(${v}px)`; };
  head.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; start = { py: e.clientY, y, t: performance.now() }; head.setPointerCapture?.(e.pointerId); });
  head.addEventListener('pointermove', (e) => { if (start) setY(Math.max(0, start.y + e.clientY - start.py)); });
  const end = (e) => {
    if (!start) return; const dy = e.clientY - start.py; const v = dy / Math.max(1, performance.now() - start.t); start = null;
    const pk = peek();
    if (y > pk + 90 || v > 0.9) close();
    else if (v < -0.5 || y < pk / 2) setY(0, true);
    else setY(pk, true);
  };
  head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
  // Faire défiler le contenu vers le haut quand la feuille est à mi-hauteur l'ouvre en grand.
  body.addEventListener('wheel', (e) => { if (y > 0 && e.deltaY > 0) setY(0, true); }, { passive: true });
  body.addEventListener('touchmove', () => { if (y > 0) setY(0, true); }, { passive: true });
  document.body.append(layer);
  // Entrée animée, puis mise à l'échelle des schémas en étoile à la largeur de la feuille.
  sheet.style.transform = 'translateY(100%)';
  requestAnimationFrame(() => { backdrop.style.opacity = '1'; setY(peek(), true); });
  const set = dg.querySelector('.dg-set'); if (set) set.style.zoom = String(Math.min(1, (body.clientWidth - 44) / 640));
  play('open'); setTimeout(() => head.querySelector('h2')?.focus(), 80);
  return { close };
}

// ---------- Écran
export function roueView({ back = '#/profils', free = true } = {}) {
  let done = loadDone();
  const counter = h('span', { class: 'rw-count' });
  const updCount = () => { counter.textContent = `محفوظ ${done.size}/${PIONEERS.length}`; };
  const sndBtn = h('button', { type: 'button', class: 'rw-snd', 'aria-pressed': String(sfxOn()), title: 'الصوت' }, sfxOn() ? '🔊' : '🔇');
  sndBtn.onclick = () => { setSfx(!sfxOn()); sndBtn.textContent = sfxOn() ? '🔊' : '🔇'; sndBtn.setAttribute('aria-pressed', String(sfxOn())); };
  const top = h('header', { class: 'rw-top', dir: 'rtl', lang: 'ar' },
    h('a', { class: 'rw-back', href: back, 'aria-label': 'رجوع' }, '→'),
    h('h1', { tabindex: '-1' }, 'عجلة الرواد'), counter, sndBtn);
  const crumbs = h('div', { class: 'rw-crumbs' });
  const stage = h('div', { class: 'rw-stage' });
  const hint = h('p', { class: 'rw-hint' }, 'أدر القرص بإصبعك في الاتجاه الذي تريد، أو اضغط مباشرة على عنصر.');
  const body = h('div', { class: 'rw-body', dir: 'rtl', lang: 'ar' },
    h('p', { class: 'rw-intro' }, `${PIONEERS.length} رائدا في ${DOMAINS.length} مجالات، مأخوذون من أجزاء المنصة. اختر مجالا، ثم رائدا، لتفهم وتحفظ ما جاء به.`),
    crumbs, stage, hint,
    free ? h('p', { class: 'rw-free' }, 'هذا الجزء مفتوح مجانا للجميع.') : null);
  const show = (dial) => { stage.replaceChildren(dial.el); stage.classList.remove('rw-fade'); void stage.offsetWidth; stage.classList.add('rw-fade'); };

  const showDomains = (at = 0) => {
    updCount();
    crumbs.replaceChildren(h('span', { class: 'rw-crumb on' }, '① المجال'), h('span', { class: 'rw-crumb' }, '② الرائد'), h('span', { class: 'rw-crumb' }, '③ البطاقة'));
    const dial = makeDial(DOMAINS.map((d) => ({ label: d.short, icon: d.icon, color: d.color })), {
      label: 'قرص المجالات',
      onChange: (i, center) => {
        const d = DOMAINS[i]; const k = PIONEERS.filter((p) => p.dom === d.id).length;
        center.replaceChildren(h('small', null, 'المجال'), h('b', { style: `color:${d.color}` }, d.ar), h('span', null, `${k} رواد`),
          h('button', { type: 'button', class: 'rw-open', style: `background:${d.color}`, onclick: () => showPioneers(d) }, 'افتح الفرع'));
      },
      onPick: (i) => showPioneers(DOMAINS[i]),
    });
    show(dial); if (at) dial.rotateTo(at);
  };
  const showPioneers = (d, at = 0) => {
    updCount();
    const list = PIONEERS.filter((p) => p.dom === d.id);
    crumbs.replaceChildren(
      h('button', { type: 'button', class: 'rw-crumb done', style: `--c:${d.color}`, onclick: () => showDomains(DOMAINS.indexOf(d)), title: 'غيّر المجال' }, '① ' + d.short + ' ✎'),
      h('span', { class: 'rw-crumb on' }, '② الرائد'), h('span', { class: 'rw-crumb' }, '③ البطاقة'));
    const dial = makeDial(list.map((p) => ({ label: p.al[0], color: d.color, mark: done.has(p.id) })), {
      label: 'قرص الرواد',
      onChange: (i, center) => {
        const p = list[i];
        center.replaceChildren(h('small', null, d.short), h('b', { style: `color:${d.color}` }, p.ar), h('span', null, p.school),
          h('button', { type: 'button', class: 'rw-open', style: `background:${d.color}`, onclick: () => open(p) }, 'افتح البطاقة'));
      },
      onPick: (i) => open(list[i]),
    });
    show(dial); if (at) dial.rotateTo(at);
  };
  const open = (p) => pioneerSheet(p, {
    done: done.has(p.id),
    onToggle: () => { done = loadDone(); done.has(p.id) ? done.delete(p.id) : done.add(p.id); saveDone(done); updCount(); return done.has(p.id); },
    onOther: () => showDomains(DOMAINS.indexOf(d)),
  });
  showDomains();
  return [top, body];
}

// Petit cadran décoratif et immobile (tuile ronde de l'accueil, icône de l'en-tête).
export function miniWheel(cls = 'rw-mini') {
  const n = DOMAINS.length; const s = 360 / n;
  const g = svg('g');
  for (let i = 0; i < 12; i++) { const [x1, y1] = pt(42, i * 30); const [x2, y2] = pt(48, i * 30); g.append(svg('line', { x1, y1, x2, y2, stroke: '#5a1208', 'stroke-width': 2.5, 'stroke-linecap': 'round' })); }
  DOMAINS.forEach((d, i) => { const [x, y] = pt(31, i * s); g.append(svg('circle', { cx: x, cy: y, r: 7, fill: d.color })); });
  return svg('svg', { viewBox: '-54 -54 108 108', class: cls, 'aria-hidden': 'true' },
    svg('circle', { r: 52, fill: '#fffdf8', stroke: '#5a1208', 'stroke-width': 4 }), g,
    svg('path', { d: 'M-6 -53 L6 -53 L0 -44 Z', fill: '#8b1e0f' }), svg('circle', { r: 14, fill: '#fff', stroke: '#e3d3c8', 'stroke-width': 2 }));
}
