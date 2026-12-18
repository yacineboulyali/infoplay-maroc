import test from 'node:test';
import assert from 'node:assert/strict';
import { scopes,paper } from '../src/exams.js';
test('three graded papers per scope',()=>{
  assert.equal(new Set(scopes.map(s=>s.id)).size,scopes.length);
  for(const s of scopes){
    const forms=[0,1,2].map(v=>paper(s,v));
    assert.equal(new Set(forms.map(f=>f.map(q=>q.prompt).join())).size,3);
    for(const f of forms){
      assert.ok(f.length>2);
      for(const q of f){
        assert.ok(q.prompt && q.choices.every(x=>typeof x==='string' && x.trim()),s.id);
        assert.equal(q.choices.filter(x=>x===q.correct).length,1,s.id);
      }
    }
  }
});

import { missions } from '../src/exams.js';
import { incidents } from '../src/data/pro/incidents.js';
test('professional cases cover all missions with distinct decisions and corrections',()=>{
  assert.equal(missions.length,23);
  const seen=new Set();
  for(const m of missions){
    assert.ok(m.brief && incidents[m.id].length===3);
    for(const v of [0,1,2]){
      const qs=paper(m,v);
      assert.equal(qs.length,5);
      assert.equal(qs[0].correct,incidents[m.id][v][1]);
      seen.add(qs[0].prompt);
      for(const q of qs){
        assert.ok(q.prompt && q.why && q.choices.every(x=>typeof x==='string' && x.trim()),m.id);
        assert.equal(new Set(q.choices).size,q.choices.length);
        assert.ok(q.choices.includes(q.correct));
      }
    }
  }
  assert.equal(seen.size,69);
});
