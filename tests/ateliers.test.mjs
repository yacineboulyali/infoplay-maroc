import test from 'node:test';
import assert from 'node:assert/strict';
import { sets, workshops } from '../src/examen/data/ateliers.js';
import { QUESTIONS, isAnnales } from '../src/examen/engine.js';

test('Ateliers du TC : couverture, corrigés et séparation des prévisions', () => {
  const seen = new Set();
  for (const id of Object.keys(workshops)) {
    const groups = sets(id);
    assert.equal(groups.at(-1)[0], 'Questions prédictives');
    assert.ok(groups.at(-1)[1].length >= 4);
    for (const [label,items] of groups) for (const q of items) {
      assert.ok(q.q && q.just && q.options[q.answer]);
      assert.equal(label.endsWith('Annales'), isAnnales(q));
      if (q.id) {
        assert.ok(!seen.has(q.id));
        seen.add(q.id);
      }
    }
  }
  for (const q of QUESTIONS.filter(q=>isAnnales(q) && workshops[q.part])) assert.ok(seen.has(q.id));
  assert.equal(sets('M4')[0][1].length,5);
});