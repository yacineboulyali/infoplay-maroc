import test from 'node:test';
import assert from 'node:assert/strict';
import {technicalCards} from '../src/examen/data/tech-lessons.js';
import {technicalSeries,techBank} from '../src/examen/data/tech-series.js';
import {sets,workshops} from '../src/examen/data/ateliers.js';
import {byId,shuffled,hintFor,wrongFeedback,correctFeedback,scoreSituation,levelsOf,isAnnales} from '../src/examen/engine.js';
test('Parcours technique : questions, barèmes, indices et références',()=>{
  const used=new Set();
  let cards=0;
  for(const id of Object.keys(workshops)) {
    const related=sets(id).flatMap(([,qs])=>qs.filter(q=>q.part?.startsWith('D')&&q.year<=2025));
    const series=technicalSeries(id,related);
    const original=levelsOf(id).flat().filter(isAnnales);
    for(const c of technicalCards(id)){
      cards++;
      assert.ok(c.keys.length && c.example && c.check.why && c.check.o[c.check.a]);
    }
    for(const s of series) {
      assert.equal(scoreSituation(s,s.questions.map(q=>({choice:q.a}))),20);
      for(const item of s.questions){
        assert.ok(!used.has(item.ref));
        used.add(item.ref);
        const q=byId(item.ref);
        assert.ok(!original.includes(q));
        assert.equal(q.year,s.year);
        const mixed=shuffled(q);
        assert.equal(mixed.options[mixed.answer],q.options[item.a]);
        assert.ok(hintFor(mixed).steps.length);
        assert.ok(correctFeedback(mixed).body.length);
        assert.ok(wrongFeedback(mixed,(mixed.answer+1)%mixed.options.length,2).reveal);
      }
    }
  }
  assert.equal(cards,22);
  for(const item of techBank) assert.ok(used.has(item.id));
});