// « عجلة الرواد » (#/examen/roue), accessible sans mot de passe : une roue des 7 domaines, puis une roue des pionniers
// du domaine tiré. On la fait tourner du doigt (élan) ou avec le bouton central ; cliquetis à chaque case, fanfare à
// l'arrêt. Le pionnier tiré s'ouvre dans une feuille glissante (افهم ← احفظ ← مثال) qu'on tire vers le haut, le bas
// ou qu'on ferme en la faisant glisser.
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
  tick: (speed) => blip(1400 + Math.min(speed, 1500) * 0.5, { dur: 0.028, g: 0.09, to: 700 }),
  whoosh: () => {
    const a = ac(); if (!a) return;
    const n = a.sampleRate * 0.5; const buf = a.createBuffer(1, n, a.sampleRate); const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = a.createBufferSource(); src.buffer = buf; const f = a.createBiquadFilter(); f.type = 'bandpass';
    f.frequency.setValueAtTime(400, a.currentTime); f.frequency.exponentialRampToValueAtTime(2400, a.currentTime + 0.4);
    const v = a.createGain(); v.gain.value = 0.16; src.connect(f); f.connect(v); v.connect(a.destination); src.start();
  },
  win: () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => blip(f, { at: i * 0.09, dur: 0.22, g: 0.16, type: 'sine' })); blip(2093, { at: 0.36, dur: 0.4, g: 0.05, type: 'sine' }); },
  open: () => blip(520, { dur: 0.12, g: 0.1, to: 880 }),
};
const play = (k, x) => { try { SND[k]?.(x); } catch { /* sans son */ } };

// ---------- Roue SVG
const SVGNS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); kids.forEach((c) => c && e.append(c)); return e; };
const pt = (r, deg) => { const a = (deg * Math.PI) / 180; return [r * Math.sin(a), -r * Math.cos(a)]; };
const mod = (a, n) => ((a % n) + n) % n;

/** items: [{ label, sub?, color, mark? }] · onStop(index) */
export function makeWheel(items, { onStop, onSpin, size = 'lg' } = {}) {
  const n = items.length; const s = 360 / n;
  const rot = svg('g', { class: 'rw-rot' });
  items.forEach((it, i) => {
    const [x1, y1] = pt(100, i * s); const [x2, y2] = pt(100, (i + 1) * s);
    rot.append(svg('path', { d: `M0 0L${x1.toFixed(2)} ${y1.toFixed(2)}A100 100 0 ${s > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`, fill: it.color, class: 'rw-seg', 'data-i': i }));
    if (it.shade) rot.append(svg('path', { d: `M0 0L${x1.toFixed(2)} ${y1.toFixed(2)}A100 100 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`, fill: '#fff', 'fill-opacity': it.shade, 'pointer-events': 'none' }));
    const mid = (i + 0.5) * s; const flip = mid > 180;
    const g = svg('g', { transform: `rotate(${(mid - 90).toFixed(2)})` });
    // Taille ajustée à la longueur : le nom tient entre le moyeu et l'emoji de la jante.
    const cx = it.sub ? 52 : 60; const room = it.sub ? 44 : 60;
    const fs = Math.min(n > 8 ? 8.6 : 10.5, room / (it.label.length * 0.52));
    const lab = svg('text', { x: cx, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'rw-lab', 'font-size': fs.toFixed(2), transform: flip ? `rotate(180 ${cx} 0)` : '' });
    lab.textContent = it.label; g.append(lab);
    if (it.sub) { const e = svg('text', { x: 88, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 11, transform: `rotate(${flip ? -90 : 90} 88 0)` }); e.textContent = it.sub; g.append(e); }
    if (it.mark) { const e = svg('text', { x: 30, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 8, class: 'rw-mark' }); e.textContent = '✓'; g.append(e); }
    rot.append(g);
  });
  for (let i = 0; i < n; i++) { const [x, y] = pt(100, i * s); rot.append(svg('line', { x1: 0, y1: 0, x2: x, y2: y, class: 'rw-sep' })); }
  const glow = svg('path', { class: 'rw-glow', d: '' }); rot.append(glow);
  // Jante : ampoules qui clignotent, et picots aux limites des cases.
  const rim = svg('g', { class: 'rw-rim' });
  rim.append(svg('circle', { r: 104, class: 'rw-rim-c' }));
  for (let i = 0; i < 24; i++) { const [x, y] = pt(104, i * 15); rim.append(svg('circle', { cx: x, cy: y, r: 2.1, class: 'rw-bulb' + (i % 2 ? ' b2' : '') })); }
  const pegs = svg('g', { class: 'rw-pegs' });
  for (let i = 0; i < n; i++) { const [x, y] = pt(99, i * s); pegs.append(svg('circle', { cx: x, cy: y, r: 1.8 })); }
  rot.append(pegs);
  const pointer = svg('g', { class: 'rw-ptr' }, svg('path', { d: 'M-8 -116 L8 -116 L0 -96 Z' }));
  const hub = svg('g', { class: 'rw-hub', role: 'button', tabindex: '0', 'aria-label': 'أدر العجلة' },
    svg('circle', { r: 22 }), (() => { const t = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 10.5 }); t.textContent = 'أدر'; return t; })());
  const el = svg('svg', { viewBox: '-120 -122 240 242', class: 'rw-wheel rw-' + size, role: 'img', 'aria-label': 'عجلة' }, rim, rot, pointer, hub);

  let theta = -s / 2; let omega = 0; let raf = 0; let last = 0; let lastSeg = null; let spinning = false; let drag = null;
  const apply = () => rot.setAttribute('transform', `rotate(${theta.toFixed(3)})`);
  const indexAt = () => Math.floor(mod(-theta, 360) / s);
  const highlight = (i) => {
    if (i == null) { glow.setAttribute('d', ''); return; }
    const [x1, y1] = pt(100, i * s); const [x2, y2] = pt(100, (i + 1) * s);
    glow.setAttribute('d', `M0 0L${x1} ${y1}A100 100 0 0 1 ${x2} ${y2}Z`);
  };
  const tickCheck = () => {
    const seg = Math.floor(mod(theta, 360) / s);
    if (seg !== lastSeg) { if (lastSeg !== null) { play('tick', Math.abs(omega)); pointer.classList.remove('flap'); requestAnimationFrame(() => pointer.classList.add('flap')); } lastSeg = seg; }
  };
  const frame = (t) => {
    // Pas fixes de 10 ms sur le temps réellement écoulé : même durée de tirage quel que soit le nombre d'images.
    let dt = Math.min(1, (t - last) / 1000 || 0.016); last = t;
    while (dt > 0 && Math.abs(omega) >= 6) {
      const k = Math.min(0.01, dt); dt -= k;
      theta += omega * k;
      omega *= Math.exp(-(reduced() ? 2.2 : 0.62) * k); omega -= Math.sign(omega) * 55 * k;
    }
    apply(); tickCheck();
    if (Math.abs(omega) < 6) { omega = 0; spinning = false; el.classList.remove('spinning'); const i = indexAt(); highlight(i); onStop?.(i); return; }
    raf = requestAnimationFrame(frame);
  };
  const launch = (w) => {
    cancelAnimationFrame(raf); highlight(null); omega = w; spinning = true; el.classList.add('spinning'); onSpin?.();
    play('whoosh'); vibrate(15); last = performance.now(); raf = requestAnimationFrame(frame);
  };
  const spin = () => { if (!spinning) launch(1050 + Math.random() * 650); };
  // Glisser du doigt : la roue suit l'angle, puis garde l'élan au lâcher (élan minimal pour un vrai tirage).
  const angleOf = (e) => { const r = el.getBoundingClientRect(); const x = e.clientX - (r.left + r.width / 2); const y = e.clientY - (r.top + r.height / 2); return (Math.atan2(x, -y) * 180) / Math.PI; };
  el.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.rw-hub')) return;
    cancelAnimationFrame(raf); spinning = false; omega = 0; highlight(null);
    drag = { a: angleOf(e), th: theta, samples: [[performance.now(), theta]], moved: 0 };
    el.setPointerCapture?.(e.pointerId); el.classList.add('grab');
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let d = angleOf(e) - drag.a; d = mod(d + 180, 360) - 180; drag.a += d; drag.moved += Math.abs(d);
    theta += d; apply(); tickCheck();
    const now = performance.now(); drag.samples.push([now, theta]); while (drag.samples.length > 2 && now - drag.samples[0][0] > 120) drag.samples.shift();
  });
  const release = () => {
    if (!drag) return; el.classList.remove('grab');
    const [t0, a0] = drag.samples[0]; const [t1, a1] = drag.samples[drag.samples.length - 1];
    let v = t1 > t0 ? ((a1 - a0) / (t1 - t0)) * 1000 : 0; const moved = drag.moved; drag = null;
    if (moved < 4) return; // simple contact : rien
    const dir = Math.sign(v) || 1; v = Math.min(2400, Math.abs(v));
    launch(dir * Math.max(v, 760 + Math.random() * 300));
  };
  el.addEventListener('pointerup', release); el.addEventListener('pointercancel', release);
  hub.addEventListener('click', spin);
  hub.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spin(); } });
  apply();
  return { el, spin, get spinning() { return spinning; }, stop: () => cancelAnimationFrame(raf) };
}

// ---------- Confettis
function confetti(host, colors) {
  if (reduced()) return;
  const box = h('div', { class: 'rw-confetti', 'aria-hidden': 'true' });
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * Math.PI * 2; const d = 90 + Math.random() * 170;
    box.append(h('i', { style: `--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d - 60).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--d:${(0.7 + Math.random() * 0.6).toFixed(2)}s;background:${colors[i % colors.length]}` }));
  }
  host.append(box); setTimeout(() => box.remove(), 1600);
}

// ---------- Feuille glissante d'un pionnier
export function pioneerSheet(p, { done, onToggle, onAgain, onOther }) {
  const d = DOM[p.dom];
  const layer = h('div', { class: 'rw-layer', dir: 'rtl', lang: 'ar' });
  const backdrop = h('div', { class: 'rw-backdrop' });
  const close = () => { sheet.style.transform = 'translateY(105%)'; backdrop.style.opacity = '0'; document.removeEventListener('keydown', onKey); setTimeout(() => layer.remove(), 260); };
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
      h('button', { type: 'button', class: 'rw-btn', onclick: () => { close(); onAgain(); } }, '🎡 رائد آخر من المجال'),
      h('button', { type: 'button', class: 'rw-btn', onclick: () => { close(); onOther(); } }, '🔄 مجال آخر')));
  const head = h('div', { class: 'rw-sheet-head', style: `background:${d.color}` },
    h('span', { class: 'rw-grip', 'aria-hidden': 'true' }),
    h('div', { class: 'rw-sheet-t' }, h('h2', { tabindex: '-1' }, p.ar), h('small', { dir: 'ltr' }, `${p.fr} · ${p.d}`),
      h('span', { class: 'rw-tags' }, h('span', null, d.icon + ' ' + d.ar), h('span', null, p.school))),
    h('button', { type: 'button', class: 'rw-x', 'aria-label': 'إغلاق', onclick: close }, '✕'));
  const sheet = h('div', { class: 'rw-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': p.ar }, head, body);
  layer.append(backdrop, sheet);
  backdrop.onclick = close;
  document.addEventListener('keydown', onKey);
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
  let domain = null; let picked = null;
  const counter = h('span', { class: 'rw-count' });
  const updCount = () => { counter.textContent = `محفوظ ${done.size}/${PIONEERS.length}`; };
  const sndBtn = h('button', { type: 'button', class: 'rw-snd', 'aria-pressed': String(sfxOn()), title: 'الصوت' }, sfxOn() ? '🔊' : '🔇');
  sndBtn.onclick = () => { setSfx(!sfxOn()); sndBtn.textContent = sfxOn() ? '🔊' : '🔇'; sndBtn.setAttribute('aria-pressed', String(sfxOn())); };
  const top = h('header', { class: 'rw-top', dir: 'rtl', lang: 'ar' },
    h('a', { class: 'rw-back', href: back, 'aria-label': 'رجوع' }, '→'),
    h('h1', { tabindex: '-1' }, '🎡 عجلة الرواد'), counter, sndBtn);
  const crumbs = h('div', { class: 'rw-crumbs' });
  const stage = h('div', { class: 'rw-stage' });
  const hint = h('p', { class: 'rw-hint' });
  const result = h('div', { class: 'rw-result', 'aria-live': 'polite' });
  const body = h('div', { class: 'rw-body', dir: 'rtl', lang: 'ar' },
    h('p', { class: 'rw-intro' }, `${PIONEERS.length} رائدا في ${DOMAINS.length} مجالات، مأخوذون من أجزاء المنصة. أدر العجلة لاختيار مجال، ثم أدر الفرع لاختيار رائد، واضغط عليه لتفهم وتحفظ.`),
    crumbs, stage, hint, result,
    free ? h('p', { class: 'rw-free' }, '🎁 هذا الجزء مفتوح مجانا للجميع.') : null);

  const showDomains = () => {
    domain = null; picked = null; result.replaceChildren(); updCount();
    crumbs.replaceChildren(h('span', { class: 'rw-crumb on' }, '① المجال'), h('span', { class: 'rw-crumb' }, '② الرائد'), h('span', { class: 'rw-crumb' }, '③ البطاقة'));
    let auto = 0;
    const w = makeWheel(DOMAINS.map((d) => ({ label: d.short, sub: d.icon, color: d.color })), {
      onSpin: () => { clearTimeout(auto); result.replaceChildren(); hint.textContent = 'العجلة تدور…'; },
      onStop: (i) => {
        const d = DOMAINS[i]; play('win'); vibrate([20, 40, 20]); confetti(stage, [d.color, '#facc15', '#fff']);
        hint.textContent = '';
        result.replaceChildren(h('div', { class: 'rw-pick', style: `--c:${d.color}` }, h('small', null, 'المجال المختار'), h('b', null, d.icon + ' ' + d.ar),
          h('button', { type: 'button', class: 'rw-btn rw-go', onclick: () => showPioneers(d) }, 'افتح الفرع ←')));
        auto = setTimeout(() => { if (!domain && w.el.isConnected && !w.spinning) showPioneers(d); }, 1500);
      },
    });
    stage.replaceChildren(w.el); stage.className = 'rw-stage rw-in';
    hint.textContent = 'اسحب العجلة بإصبعك أو اضغط «أدر».';
  };
  const showPioneers = (d) => {
    if (domain === d.id && stage.querySelector('.rw-wheel')) return;
    domain = d.id; result.replaceChildren(); updCount();
    const list = PIONEERS.filter((p) => p.dom === d.id);
    crumbs.replaceChildren(
      h('button', { type: 'button', class: 'rw-crumb done', style: `--c:${d.color}`, onclick: showDomains, title: 'غيّر المجال' }, '① ' + d.icon + ' ' + d.short + ' ✎'),
      h('span', { class: 'rw-crumb on' }, '② الرائد'), h('span', { class: 'rw-crumb' }, '③ البطاقة'));
    const w = makeWheel(list.map((p, i) => ({ label: p.al[0], color: d.color, shade: i % 2 ? 0.22 : 0, mark: done.has(p.id) })), {
      size: 'branch',
      onSpin: () => { result.replaceChildren(); hint.textContent = 'الفرع يدور…'; },
      onStop: (i) => {
        picked = list[i]; play('win'); vibrate([20, 40, 20]); confetti(stage, [d.color, '#facc15', '#fff']); hint.textContent = '';
        crumbs.lastChild.classList.add('on');
        result.replaceChildren(h('button', { type: 'button', class: 'rw-pick rw-pick-p', style: `--c:${d.color}`, onclick: () => open(picked) },
          h('small', null, 'الرائد المختار · اضغط لفتح البطاقة'), h('b', null, picked.ar), h('span', null, picked.school), h('span', { class: 'rw-tap', 'aria-hidden': 'true' }, '👆')));
      },
    });
    w.el.addEventListener('click', (e) => { if (picked && !w.spinning && e.target.closest('.rw-glow, .rw-seg')) { const i = +e.target.dataset.i; if (Number.isFinite(i) && list[i] === picked) open(picked); } });
    stage.replaceChildren(w.el); stage.className = 'rw-stage'; void stage.offsetWidth; stage.className = 'rw-stage rw-branch-in';
    hint.textContent = 'أدر الفرع لاختيار رائد.';
    showPioneers.again = () => w.spin();
  };
  const open = (p) => pioneerSheet(p, {
    done: done.has(p.id),
    onToggle: () => { done = loadDone(); done.has(p.id) ? done.delete(p.id) : done.add(p.id); saveDone(done); updCount(); return done.has(p.id); },
    onAgain: () => { const d = DOM[p.dom]; domain = null; showPioneers(d); setTimeout(() => showPioneers.again?.(), 450); },
    onOther: showDomains,
  });
  showDomains();
  return [top, body];
}

// Petite roue décorative (tuile ronde de l'accueil, icône de l'en-tête).
export function miniWheel(cls = 'rw-mini') {
  const n = DOMAINS.length; const s = 360 / n;
  const g = svg('g', { class: 'rw-mini-rot' });
  DOMAINS.forEach((d, i) => { const [x1, y1] = pt(50, i * s); const [x2, y2] = pt(50, (i + 1) * s); g.append(svg('path', { d: `M0 0L${x1} ${y1}A50 50 0 0 1 ${x2} ${y2}Z`, fill: d.color })); });
  return svg('svg', { viewBox: '-54 -54 108 108', class: cls, 'aria-hidden': 'true' }, svg('circle', { r: 53, fill: '#fff', stroke: '#8b1e0f', 'stroke-width': 3 }), g, svg('circle', { r: 12, fill: '#fff', stroke: '#8b1e0f', 'stroke-width': 3 }));
}
