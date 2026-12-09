import { h } from '../utils/dom.js';
import { moduleIcon } from '../utils/module-icon.js';
import { arHint } from '../i18n/arhint.js';
import { lessons } from './methods-data.js';
import { checkpoints } from './checkpoints.js';

const root = '#/recherche';
const href = (index) => `${root}/${index + 1}`;
const link = (label, to, primary = false) => h('a', { class: primary ? 'btn primary' : 'btn ghost', href: to }, label);

function diagram(steps) {
  let active = 0;
  const progress = h('p', { 'aria-live': 'polite' }, steps[active]);
  const nodes = steps.map((step, index) => h('button', {
    class: 'btn ghost', type: 'button', 'aria-pressed': String(index === active),
    onclick: () => {
      active = index;
      nodes.forEach((node, position) => node.setAttribute('aria-pressed', String(position === active)));
      progress.textContent = step;
    },
  }, step));
  return h('section', { class: 'card egtsi-section' },
    h('h2', null, 'Schéma de la démarche', arHint('مخطط مراحل العمل')),
    h('p', { class: 'muted' }, 'Sélectionne une étape pour la mettre en évidence.'),
    h('ol', { class: 'research-flow' }, nodes.map((node) => h('li', null, node))),
    progress);
}

function orderChallenge(steps) {
  let position = 0;
  const result = h('p', { 'aria-live': 'polite' }, 'Choisis la première étape.');
  const timeline = h('ol', { class: 'research-flow research-timeline', 'aria-label': 'Étapes placées' });
  const tiles = [2, 0, 3, 1].map((index) => h('button', {
    class: 'btn ghost', type: 'button',
    onclick: (event) => {
      if (index !== position) {
        result.textContent = `Cette étape vient plus tard. Cherche l’étape ${position + 1}.`;
        return;
      }
      event.currentTarget.disabled = true;
      timeline.append(h('li', null, steps[index]));
      position += 1;
      result.textContent = position === steps.length ? 'Démarche reconstruite !' : `Étape ${position} validée. Choisis la suivante.`;
      (tiles.find((button) => !button.disabled) ?? reset).focus();
    },
  }, steps[index]));
  const reset = h('button', { type: 'button', class: 'btn ghost', onclick: () => {
    position = 0;
    timeline.replaceChildren();
    tiles.forEach((tile) => { tile.disabled = false; });
    result.textContent = 'Choisis la première étape.';
    tiles[0].focus();
  } }, 'Recommencer');
  return h('section', { class: 'card egtsi-section' },
    h('h2', null, 'Reconstruis la démarche', arHint('رتّب مراحل المنهجية')),
    h('div', { class: 'row' }, tiles), timeline, result, reset);
}

function compareRates() {
  const slider = h('input', { id: 'research-successes', type: 'range', min: 0, max: 50, value: 35 });
  const bars = [20, 35].map((value) => h('meter', { min: 0, max: 50, value, 'aria-label': 'Réponses soutenues sur 50' }));
  const result = h('p', { 'aria-live': 'polite' });
  const update = () => {
    const supported = Number(slider.value);
    bars[1].value = supported;
    const gap = (supported - 20) * 2;
    result.textContent = `Sans extraits : 40 % · Avec extraits : ${supported * 2} % · Écart : ${gap > 0 ? '+' : ''}${gap} points`;
  };
  slider.addEventListener('input', update);
  update();
  return h('section', { class: 'card egtsi-section research-sim' },
    h('h2', null, 'Simulation · comparer des taux', arHint('محاكاة مقارنة نسب الإجابات المدعومة')),
    h('p', null, 'Sur 50 questions fictives, 20 réponses sont soutenues sans extraits. Modifie le nombre de réponses soutenues avec extraits.'),
    h('label', { for: slider.id }, 'Réponses soutenues avec extraits (0 à 50)'), slider,
    h('div', { class: 'research-bars' }, bars.map((bar, index) => h('div', null,
      h('span', null, index === 0 ? 'Sans extraits' : 'Avec extraits'), bar))),
    result);
}

function scanScores() {
  const scores = [3, 8, 5, 8, 10];
  let seen = 0;
  let bestIndex = 0;
  const result = h('p', { 'aria-live': 'polite' }, 'Aucun passage examiné.');
  const nodes = scores.map((score, index) => h('li', null, `Passage ${index + 1} · score ${score}`));
  const next = h('button', { type: 'button', class: 'btn primary', onclick: () => {
    if (scores[seen] > scores[bestIndex]) bestIndex = seen;
    seen += 1;
    nodes.forEach((node, index) => {
      node.classList.toggle('seen', index < seen);
      node.classList.toggle('best', index === bestIndex);
    });
    result.textContent = `Après ${seen} passage(s), meilleur score : ${scores[bestIndex]} (passage ${bestIndex + 1}).`;
    next.disabled = seen === scores.length;
    if (next.disabled) reset.focus();
  } }, 'Examiner le passage suivant');
  const reset = h('button', { type: 'button', class: 'btn ghost', onclick: () => {
    seen = 0;
    bestIndex = 0;
    nodes.forEach((node) => node.classList.remove('seen', 'best'));
    result.textContent = 'Aucun passage examiné.';
    next.disabled = false;
    next.focus();
  } }, 'Recommencer');
  return h('section', { class: 'card egtsi-section research-sim' },
    h('h2', null, 'Simulation · chercher le maximum', arHint('محاكاة البحث عن الدرجة القصوى')),
    h('p', null, 'Avance d’un passage à la fois. Observe quel passage est conservé lorsque deux scores sont égaux.'),
    h('ol', { class: 'research-scores' }, nodes), result, h('div', { class: 'row' }, next, reset));
}

function exercise([question, arabic, correction], [prompt, ...options], index, lessonIndex, markSolved) {
  const correct = options[0];
  const order = [(index + 1) % 3, (index + 2) % 3, index % 3];
  const feedback = h('p', { class: 'research-feedback', 'aria-live': 'polite' });
  const choice = h('fieldset', { class: 'research-choices' },
    h('legend', null, prompt),
    order.map((position) => h('label', null,
      h('input', { type: 'radio', name: `research-${index}`, value: options[position], onchange: () => {
        feedback.textContent = '';
        delete feedback.dataset.result;
      } }), h('span', null, options[position]))));
  const key = `infoplay:research-notes:${lessonIndex}:${index}`;
  const notes = h('textarea', { rows: 3, oninput: () => {
    try { sessionStorage.setItem(key, notes.value); } catch { /* Storage can be disabled. */ }
  } });
  try { notes.value = sessionStorage.getItem(key) || ''; } catch { /* Storage can be disabled. */ }
  return h('li', { class: 'card research-exercise' },
    h('h3', null, `Exercice ${index + 1}`),
    choice,
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const selected = choice.querySelector('input:checked');
      if (!selected) {
        feedback.textContent = 'Choisis une réponse avant de vérifier.';
        choice.querySelector('input').focus();
        return;
      }
      const success = selected.value === correct;
      feedback.dataset.result = success ? 'correct' : 'retry';
      feedback.textContent = success ? 'Bonne réponse. ' + correction : 'Réessaie. Relis la leçon ou ouvre le corrigé de l’exercice.';
      if (success) markSolved(index);
    } }, 'Vérifier'), feedback,
    h('p', null, question, arHint(arabic)),
    h('label', null, 'Développe ta réponse', notes),
    h('details', null, h('summary', null, 'Voir le corrigé'), h('p', null, correction)));
}

export function researchScreen(lessonNumber, crumbs) {
  const index = Number(lessonNumber) - 1;
  const lesson = lessons[index];
  const home = ['🏠', 'Accueil', '#/profils'];
  const track = ['🎓', 'Recherche scientifique', root];
  if (!lesson) {
    return h('main', { id: 'main', class: 'egtsi-page research-page' },
      crumbs(home, track.slice(0, 2)),
      h('header', { class: 'pro-hero' },
        h('div', { class: 'pro-hero-main' },
          moduleIcon('groupe-lycee', '🎓', 'track-ico'),
          h('div', null,
            h('h1', { tabindex: '-1' }, 'Recherche scientifique · Informatique et IA', arHint('البحث العلمي في الإعلاميات والذكاء الاصطناعي')),
            h('p', null, '8 leçons et 24 exercices, de la première question au mini-projet doctoral.')))),
      h('div', { class: 'grid g2' }, lessons.map(({ title }, position) =>
        h('section', { class: 'card egtsi-section' },
          h('h2', null, title[0], arHint(title[1])),
          link(`Ouvrir la leçon ${position + 1}`, href(position), position === 0)))));
  }
  const solved = new Set();
  const count = h('p', { 'aria-live': 'polite' }, 'Réponses guidées validées : 0 sur 3');
  const markSolved = (position) => {
    solved.add(position);
    count.textContent = `Réponses guidées validées : ${solved.size} sur 3`;
  };
  return h('main', { id: 'main', class: 'egtsi-page egtsi-lesson-page research-page' },
    crumbs(home, track, ['📘', `Leçon ${index + 1}`]),
    h('header', { class: 'egtsi-lesson-hero card' },
      h('div', { class: 'egtsi-lesson-hero-text' },
        h('p', { class: 'egtsi-kicker' }, `Leçon ${index + 1} sur ${lessons.length}`),
        h('h1', { tabindex: '-1' }, lesson.title[0], arHint(lesson.title[1])),
        h('p', null, lesson.intro[0], arHint(lesson.intro[1]))),
      h('nav', { class: 'egtsi-steps', 'aria-label': 'Leçons du parcours' }, lessons.map(({ title }, position) =>
        h('a', { href: href(position), class: position === index ? 'cur' : '', 'aria-current': position === index ? 'page' : null, 'aria-label': title[0] }, position + 1)))),
    diagram(lesson.steps),
    orderChallenge(lesson.steps),
    index === 3 ? compareRates() : null,
    index === 5 ? scanScores() : null,
    h('section', { class: 'egtsi-practice-zone' },
      h('h2', null, 'Exercices', arHint('تمارين')),
      h('p', { class: 'muted' }, 'Valide le choix guidé, puis développe ta réponse avant d’ouvrir le corrigé. Tes notes restent disponibles dans cet onglet.'),
      count,
      h('ol', { class: 'research-exercises' }, lesson.exercises.map((item, position) =>
        exercise(item, checkpoints[index][position], position, index, markSolved)))),
    h('nav', { class: 'egtsi-pager', 'aria-label': 'Leçon précédente ou suivante' },
      index > 0 ? link('← Leçon précédente', href(index - 1)) : link('← Parcours', root),
      index + 1 < lessons.length ? link('Leçon suivante →', href(index + 1), true) : link('Retour au parcours', root, true)));
}
