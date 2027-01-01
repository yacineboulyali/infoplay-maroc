import test from 'node:test';
import assert from 'node:assert/strict';
import { units } from '../src/examen/data/specialite.js';
import { unitLesson } from '../src/examen/specialite.js';
import { partById } from '../src/examen/data/parts.js';

test('Spécialité : modules, références des questions et corrigés',()=>{
  const refs = new Set();
  for (const [id, chapters] of Object.entries(units)) {
    const p = partById(id);
    assert.equal(unitLesson(p),p);
    for (const [key,,, ,qs] of chapters) {
      const lesson = unitLesson(p,key);
      assert.equal(lesson.extra,true);
      assert.deepEqual(lesson.lesson.slice(0,qs.length).map(c=>c.check),qs);
      const predictions = lesson.lesson.slice(qs.length);
      assert.ok(predictions.length >= (['model','join','group','algo','c','objects'].includes(key) ? 6 : 3));
      assert.equal(new Set(predictions.map(c=>c.check.q)).size,predictions.length);
      for (const {check,p} of predictions) {
        assert.match(p,/prédictive/);
        assert.equal(check.url,qs.find(q=>q.year+'.'+q.number===check.ref).url);
        assert.equal(check.feedback[check.a],check.why);
        assert.equal(new Set(check.o).size,3);
        assert.ok(check.o.every((choice,i)=>choice && check.feedback[i]));
      }
      for (const {year,number,q,o,a,why,url} of qs) {
        assert.ok(url.includes('/'+year) && number && q && o[a] && why);
        assert.equal(new Set(o).size,o.length);
        const ref = year+'-'+number;
        assert.ok(!refs.has(ref),ref);
        refs.add(ref);
      }
    }
  }
  for (let y=2020;y<=2026;y++) assert.ok([...refs].some(r=>r.startsWith(y+'-')));
});
