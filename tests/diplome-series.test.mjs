import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { byId, correctFeedback, wrongFeedback, hintFor, shuffled, createExamStore, QUESTIONS, scoreSituation } from '../src/examen/engine.js';
import { SITUATIONS_INFO, SITUATIONS_TRAINING, situationById, situationPoints } from '../src/examen/data/situations-info.js';
import { DIPLOME_SERIES, seriesOf } from '../src/examen/data/diplome-series.js';
import { DIPLOME_EXERCISES } from '../src/examen/data/exercices-diplome.js';
import { corrections } from '../src/examen/data/diplome-corrections.js';

const all = DIPLOME_SERIES.flatMap(s => s.questions);
const bank = new Map(QUESTIONS.map(q => [q.id, q]));
test('Lot de revue • exactement les identifiants de l’inventaire initial', () => {
  const ids = all.map(q => q.sourceId).sort();
  assert.equal(ids.length, 792);
  assert.equal(new Set(ids).size, 792);
  // Colonne ID des lignes « Relire avant intégration » de e623eaf:docs/inventaire.csv.
  assert.equal(createHash('sha256').update(ids.join('\n')).digest('hex'),
    'a20e04d9c68d2463e00914fff039ac4dc6535dd0e0e627a424b8ccaca5f5f6d1');
  assert.equal(new Set(all.map(q => q.q.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''))).size, 792);
  assert.deepEqual(SITUATIONS_TRAINING, [...SITUATIONS_INFO,...DIPLOME_EXERCISES]);
  assert.equal(Object.keys(corrections).length, 15);
  assert.equal(DIPLOME_SERIES.length, 48);
});

test('Les 48 séries sont autonomes, localisées et notées sur vingt', () => {
  for (const s of DIPLOME_SERIES) {
    assert.equal(situationById(s.id), s);
    assert.equal(situationPoints(s), 20);
    assert.equal(scoreSituation(s,s.questions.map(q=>({choice:q.a}))),20);
    assert.equal(scoreSituation(s,s.questions.map(q=>({choice:(q.a+1)%q.o.length}))),0);
    for (const q of s.questions) {
      const original = bank.get(q.sourceId);
      assert.equal(s.lang,original.lang,q.sourceId);
      assert.equal(q.type,'qcm');
      assert.ok(q.pts>0 && Number.isInteger(q.pts*4));
      assert.ok(q.o.length>=2 && q.o.length<=5 && q.o.every(o=>o.trim()));
      assert.equal(new Set(q.o).size,q.o.length);
      assert.ok(Number.isInteger(q.a) && q.o[q.a] && q.why.includes(q.o[q.a]));
      assert.ok(q.why.length>q.o[q.a].length+25);
      assert.doesNotMatch(q.why,/undefined|\uFFFD/);
      if (s.lang==='ar') assert.match(q.q,/\p{Script=Arabic}/u);
    }
  }
});

test('Cas de référence • calculs, logique et discrimination des réponses', () => {
  const answer = id => {const q=all.find(x=>x.sourceId===id); return q.o[q.a];};
  for (const n of [9,13,1313]) {
    const q = all.find(x => x.o[x.a]===n.toString(2) && x.q.includes(String(n)));
    assert.ok(q,n);
  }
  assert.equal(answer('M3-2-14-a48'),'Faux');
  assert.equal(answer('D4-2-6-a33').includes('strcmp'),true);
  assert.equal(answer('D3-1-22-185'),'199, 200, 499, 500');
});

test('Chaque variante est jouable dans une seule partie du parcours initial', () => {
  const counts = {M1:36,M2:36,M3:54,M4:30,D1:114,D2:98,D3:114,D4:114,A1:115,A2:81};
  const ids = new Set();
  for (const [part, count] of Object.entries(counts)) {
    const rows = seriesOf(part).flatMap(s => s.questions);
    assert.equal(rows.length, count);
    for (const row of rows) {
      const q = byId('q792:' + row.sourceId);
      assert.equal(q.part,part);
      assert.equal(q.q,row.q);
      assert.equal(q.options[q.answer],row.o[row.a]);
      const draw = shuffled(q,()=>0.1);
      assert.equal(draw.options[draw.answer],row.o[row.a]);
      assert.ok(correctFeedback(draw).body.includes(q.just));
      assert.ok(hintFor(draw).steps.length);
      assert.ok(wrongFeedback(draw,(draw.answer+1)%draw.options.length,2).body.includes(q.just));
      ids.add(q.id);
    }
  }
  assert.equal(ids.size,792);
  assert.equal(QUESTIONS.some(q => ids.has(q.id)),false);
});

test('Révision des erreurs, meilleur score et ancien brouillon persistent', () => {
  const db = new Map();
  const storage = {getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
  const st = createExamStore(storage,'modules');
  const series = seriesOf('M3')[0];
  const q = byId('q792:' + series.questions[0].sourceId);
  st.situationDone(series.id,16);
  st.situationDraft(series.id,{upTo:1,answers:[{choice:0,done:true},{}]});
  st.answer(q,{ok:false,attempt:1});
  const restored = createExamStore(storage,'modules');
  assert.equal(restored.getSituationDraft(series.id).upTo,1);
  assert.equal(restored.state.sit[series.id].best,16);
  assert.equal(byId(restored.state.review[0]).q,q.q);
  restored.answer(q,{ok:true,attempt:1,review:true});
  assert.deepEqual(restored.state.review,[]);
});
