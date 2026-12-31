import test from 'node:test'
import assert from 'node:assert/strict'
import {lessons,selected,members,weight,mean,remaining,migrate,score,reference} from '../src/promotion/program.js'
import {network,query} from '../src/promotion/labs.js'
import {QUESTIONS} from '../src/examen/engine.js'
test('promotion • domaines, langues et corrigés',()=>{
 assert.equal(new Set(lessons.map(l=>l.id)).size,15)
 for(const [k,[,,points]] of Object.entries(reference.domains)){
   assert.equal(members(k).reduce((s,l)=>s+weight(l),0),points)
 }
 for(const l of lessons){
   assert.equal(l.steps.length,3)
   assert.equal(l.key.length,2)
   assert.equal(l.solution.length,2)
   if(l.domain==='ar')assert.match(l.exam,/\p{Script=Arabic}/u)
 }
 assert.equal(new Set(selected.map(k=>QUESTIONS.find(q=>q.id===k&&q.just).q)).size,selected.length)
})
test('promotion • moyenne et résultats',()=>{
 assert.equal(mean(14,8),12)
 assert.equal(score(members('info'),{}),0)
 assert.equal(score(members('edu'),{growth:2,group:2}),4)
 assert.equal(score(members('info'),Object.fromEntries(members('dev').map(l=>[l.id,2]))),10)
})
test('promotion • échéance absolue',()=>{
 assert.equal(remaining(10800000,0),10800)
 assert.equal(remaining(2001,2000),1)
 assert.equal(remaining(2000,3000),0)
})
test('promotion • migration additive',()=>{
 const old={xp:45,custom:1}
 assert.deepEqual(migrate(old).history,[])
 assert.equal(migrate(old).custom,1)
 assert.equal(old.version,undefined)
 assert.throws(()=>migrate({version:2}))
})
test('promotion • données locales et routage',()=>{
 assert.equal(query('SELECT note FROM notes WHERE note < 10'),'8')
 assert.match(query('DELETE FROM notes'),/limitée/)
 assert.match(network(45,27,67),/\.32\/27.*63.*30.*routeur/)
})
import {practice} from '../src/promotion/practice.js'
test('promotion • exercices autonomes distincts',()=>{
 for(const l of lessons){
  assert.equal(practice[l.id].length,3)
  assert.notEqual(practice[l.id][0],l.exam)
 }
})
