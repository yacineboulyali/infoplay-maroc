import test from 'node:test';
import assert from 'node:assert/strict';
import { SITUATIONS_INFO, SITUATIONS_TRAINING, situationById, situationPoints } from '../src/examen/data/situations-info.js';
import { DIPLOME_EXERCISES } from '../src/examen/data/exercices-diplome.js';
import { scoreSituation } from '../src/examen/engine.js';

test('Les nouveaux exercices prolongent la liste sans entrer dans les examens blancs', () => {
  assert.deepEqual(SITUATIONS_TRAINING.slice(0,SITUATIONS_INFO.length), SITUATIONS_INFO);
  assert.deepEqual(SITUATIONS_TRAINING.slice(SITUATIONS_INFO.length, SITUATIONS_INFO.length + DIPLOME_EXERCISES.length), DIPLOME_EXERCISES);
  assert.equal(new Set(SITUATIONS_TRAINING.map(s => s.id)).size, SITUATIONS_TRAINING.length);
  assert.equal(DIPLOME_EXERCISES.length, 15);
  assert.equal(DIPLOME_EXERCISES.filter(s => s.lang === 'ar').length, 2);
  assert.equal(new Set(DIPLOME_EXERCISES.flatMap(s => s.questions.map(q => q.q))).size, 60);
});

test('Chaque dossier offre quatre corrections et quatre grilles sur cinq points', () => {
  for (const s of DIPLOME_EXERCISES) {
    assert.equal(situationById(s.id), s);
    assert.equal(situationPoints(s), 20);
    assert.equal(s.questions.length, 4);
    for (const q of s.questions) {
      assert.equal(q.type, 'open');
      assert.equal(q.pts, 5);
      assert.equal(q.model.length, 2);
      assert.ok(q.model.every(x => x.length > 20));
      assert.deepEqual(q.grid.map(([label,p]) => label.trim() && p), [2,3]);
      if (s.lang === 'ar') assert.match(q.q, /\p{Script=Arabic}/u);
    }
    for (const [checked,total] of [[[],0],[[0],8],[[1],12],[[0,1],20]]) {
      assert.equal(scoreSituation(s,s.questions.map(() => ({checked}))), total);
    }
  }
});
