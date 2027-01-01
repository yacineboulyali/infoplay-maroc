import {test} from 'node:test';
import assert from 'node:assert/strict';
import {labs,simulate} from '../src/examen/labs/scenarios.js';
import {units} from '../src/examen/data/specialite.js';

test('Un simulateur par unité et deux exemples par simulateur',()=>{
  assert.deepEqual(Object.keys(labs).sort(),Object.values(units).flat().map(u=>u[0]).sort());
  for(const [key,[,,a,b]] of Object.entries(labs)){
    assert.notEqual(a,b);
    if(!['model','join','group'].includes(key))
      for(const code of [a,b]) assert.ok(simulate(key,code).length>1);
  }
});
test('Trace des calculs, pointeurs, alias et branchements',()=>{
  const last=(key,code)=>simulate(key,code).at(-1);
  assert.match(last('algo',labs.algo[2]).text,/10$/);
  assert.match(last('algo',labs.algo[3].replace('10','9')).text,/0$/);
  assert.match(last('c',labs.c[2]).text,/16$/);
  assert.match(last('objects',labs.objects[2]).text,/16$/);
  assert.match(last('objects',labs.objects[3]).text,/20$/);
  assert.match(last('c','int x=7; print(x/2+3*2);').text,/9$/);
  assert.throws(()=>simulate('c','while (1) {}'),/250/);
  assert.throws(()=>simulate('c','print(2\/0)'),/zéro/);
  assert.throws(()=>simulate('objects','print(z.solde)'),/inconnue/);
});
test('Calculs et simulations sans accès au système',()=>{
  assert.equal(simulate('bits','256').at(-1).title,'100000000₂');
  assert.match(simulate('ip','192.168.1.130/26').at(-1).text,/129 à 192.168.1.190/);
  assert.match(simulate('office',labs.office[2]).at(-1).text,/12$/);
  assert.match(simulate('web','https://exemple.test:8443/')[1].title,/8443/);
  assert.throws(()=>simulate('system','cd /absent'),/absent/);
});