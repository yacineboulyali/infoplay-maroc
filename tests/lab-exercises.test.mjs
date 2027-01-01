import {test} from 'node:test';
import assert from 'node:assert/strict';
import {exercises,checkLocal} from '../src/examen/labs/exercises.js';
import {labs} from '../src/examen/labs/scenarios.js';
test('Exercices progressifs et corrigés des onze unités',()=>{
  assert.deepEqual(Object.keys(exercises).sort(),Object.keys(labs).sort());
  assert.equal(Object.values(exercises).flat().length,45);
  for(const [key,list] of Object.entries(exercises)){
    assert.ok(list.length>=3);
    for(const ex of list){
      assert.ok(ex.task&&ex.solution&&ex.hint&&ex.why);
      if(ex.sql) continue;
      assert.ok(!checkLocal(key,ex,ex.solution).issue,ex.task);
      if(ex.expected) assert.ok(checkLocal(key,ex,'print(999)').issue);
    }
  }
});
test('Un affichage figé ou une référence incorrecte ne suffit pas',()=>{
  assert.ok(checkLocal('algo',exercises.algo[0],'print(8)').issue);
  assert.ok(checkLocal('objects',exercises.objects[1],'print(a.solde+5)').issue);
  assert.ok(!checkLocal('algo',exercises.algo[0],'print(n+n)').issue);
});