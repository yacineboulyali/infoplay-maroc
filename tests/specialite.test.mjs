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
      assert.equal(lesson.lesson.length,qs.length);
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