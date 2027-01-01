import test from 'node:test';
import assert from 'node:assert/strict';
import {createExamStore} from '../src/examen/engine.js';
import {exercises} from '../src/examen/labs/exercises.js';
import {labState,recordAttempt,totals} from '../src/examen/labs/progress.js';

test('Brouillons et résultats des 11 simulateurs par profil',()=>{
  const data=new Map();
  const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  const a=createExamStore(storage,'aya');
  for(const key of Object.keys(exercises)){
    const lab=labState(a,key);
    lab.current=2;
    lab.drafts[2]=key+' suite';
    for(let j=0;j<5;j++) recordAttempt(lab,1,'essai '+j,'Erreur');
    recordAttempt(lab,1,'ok');
    recordAttempt(lab,1,'ok');
    recordAttempt(lab,0,'libre','Erreur');
  }
  assert.equal(a.save(),true);
  const b=createExamStore(storage,'aya');
  assert.equal(b.state.xp,0);
  for(const key of Object.keys(exercises)){
    const lab=labState(b,key);
    assert.equal(lab.current,2);
    assert.equal(lab.drafts[2],key+' suite');
    assert.deepEqual(totals(lab),{points:10,done:1,errors:5});
    assert.equal(lab.results[1].attempts,7);
    assert.equal(lab.results[1].pending,false);
    assert.deepEqual(lab.results[1].history.map(h=>h.code),['essai 4','essai 3','essai 2']);
  }
  assert.equal(createExamStore(storage,'ali').state.labs,undefined);
  assert.equal(createExamStore(null).save(),false);
  b.reset();
  assert.equal(createExamStore(storage,'aya').state.labs,undefined);
});