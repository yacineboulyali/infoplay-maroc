import test from 'node:test';
import assert from 'node:assert/strict';
import {unitLesson} from '../src/examen/specialite.js';
import {units} from '../src/examen/data/specialite.js';
import {techBank} from '../src/examen/data/tech-series.js';
import {technicalCards} from '../src/examen/data/tech-lessons.js';
import {enrichCard} from '../src/examen/data/tech-errors.js';
import {partById} from '../src/examen/data/parts.js';
import {seriesOf} from '../src/examen/data/diplome-series.js';
import {sets} from '../src/examen/data/ateliers.js';
import {byId,levelsOf,coachWrong,shuffled} from '../src/examen/engine.js';

test('Cartes et distracteurs techniques après mélange',()=>{
  for(const [id,chapters] of Object.entries(units)){
    const p=partById(id);
    const cards=[...p.lesson.map((card,i)=>enrichCard(card,id,i)),...technicalCards(id)];
    for(const [key] of chapters) {
      const {lesson}=unitLesson(p,key);
      for(const c of lesson){
        assert.ok(c.keys.length && c.example && c.v.steps.length===3);
        assert.ok(c.v.steps.every(([v,t])=>v && t));
      }
      cards.push(...lesson);
    }
    for(const {check} of cards){
      assert.equal(check.feedback.length,check.o.length);
      assert.ok(check.feedback.every(Boolean),check.q);
      assert.equal(check.feedback[check.a],check.why);
    }
    for(const [,items] of sets(id)) for(const q of items) {
      q.options.forEach((_,i)=>{if(i!==q.answer) assert.ok(coachWrong(q,i),q.q);});
    }
    const bank=[...levelsOf(id).flat(),...techBank.filter(q=>q.part===id),...seriesOf(id).flatMap(s=>s.questions.map(q=>byId('q792:'+q.sourceId)))];
    for(const q of bank){
      const mixed=shuffled(q,()=>0.3);
      mixed.options.forEach((_,i)=>{
        if(i===mixed.answer)return;
        assert.ok(coachWrong(mixed,i),q.id);
        assert.equal(coachWrong(mixed,i),coachWrong(q,mixed.order?.[i]??i));
      });
    }
  }
});
