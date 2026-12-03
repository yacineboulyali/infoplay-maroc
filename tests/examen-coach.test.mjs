// Accompagnement des annales : chaque question a ses indices et ses feedbacks, alignés sur ses options.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ANNALES } from '../src/examen/data/annales.js';
import { ANNALES_COACH } from '../src/examen/data/annales-coach.js';
import { QUESTIONS, isAnnales, hintFor, wrongFeedback, correctFeedback, shuffled, mulberryRng } from './examen-coach.helpers.mjs';

test('chaque question d’annales a exactement une entrée d’accompagnement, et inversement', () => {
  const used = new Map();
  ANNALES.forEach((x) => {
    const hits = ANNALES_COACH.filter((c) => x.q.startsWith(c.m));
    assert.equal(hits.length, 1, `${x.ex} « ${x.q.slice(0, 50)} » : ${hits.length} entrée(s)`);
    used.set(hits[0], true);
  });
  ANNALES_COACH.forEach((c) => assert.ok(used.get(c), `entrée sans question : ${c.m}`));
});

test('deux indices, un « à retenir », et des feedbacks qui ne visent jamais la bonne réponse', () => {
  ANNALES.forEach((x) => {
    const c = ANNALES_COACH.find((e) => x.q.startsWith(e.m));
    const n = x.t === 'vf' ? 2 : x.o.length; const ans = x.t === 'vf' ? (x.a ? 0 : 1) : x.a;
    assert.equal(c.h.length, 2, x.ex); c.h.forEach((t) => assert.ok(t.length > 20, x.ex));
    assert.ok(c.k && c.k.length > 15, x.ex);
    for (const k of Object.keys(c.w || {})) {
      assert.ok(+k < n, `${x.ex} : option ${k} inexistante`);
      assert.notEqual(+k, ans, `${x.ex} : feedback d’erreur sur la bonne réponse`);
    }
    // Les indices ne recopient pas la bonne réponse mot pour mot (sauf réponses très courtes).
    const right = x.t === 'vf' ? '' : x.o[ans];
    if (right && right.length > 12) c.h.forEach((t) => assert.ok(!t.includes(right), `${x.ex} : l’indice donne la réponse`));
  });
});

test('indice en paliers : deux indices rédigés pour les annales, piste puis élimination ailleurs', () => {
  const ann = QUESTIONS.filter(isAnnales);
  ann.forEach((q) => { const hi = hintFor(q); assert.equal(hi.steps.length, 2, q.id); assert.ok(hi.coached); assert.ok(hi.key); assert.ok(hi.answer.text); });
  // Banque par axes d'examen (série 4) : deux indices rédigés pour chaque question, comme les annales.
  const bank = QUESTIONS.filter((q) => !isAnnales(q) && q.set !== 4 && q.set !== 5);
  bank.forEach((q) => { const hi = hintFor(q); assert.ok(hi.steps.length >= 1 && hi.steps.length <= 2, q.id); assert.equal(hi.coached, false); });
  QUESTIONS.filter((q) => q.set === 4 || q.set === 5).forEach((q) => { const hi = hintFor(q); assert.equal(hi.steps.length, 2, q.id); assert.ok(hi.coached && hi.key, q.id); });
});

test('le feedback d’erreur suit l’option choisie même après mélange des propositions', () => {
  const rng = mulberryRng(7);
  const ann = QUESTIONS.filter((q) => isAnnales(q) && q.type === 'qcm');
  let checked = 0;
  for (const q of ann) {
    const s = shuffled(q, rng);
    s.options.forEach((_, i) => {
      if (i === s.answer) return;
      const own = q.coach.w[s.order[i]];
      if (!own) return;
      const fb = wrongFeedback(s, i, 1);
      assert.equal(fb.body[0], own, `${q.id} option affichée ${i}`);
      assert.equal(fb.reveal, false);
      checked++;
    });
    const fb2 = wrongFeedback(s, (s.answer + 1) % s.options.length, 2);
    assert.ok(fb2.reveal); assert.equal(fb2.key, q.coach.k);
    assert.equal(correctFeedback(s).key, q.coach.k);
  }
  assert.ok(checked >= 230, `seulement ${checked} feedbacks vérifiés`);
});
