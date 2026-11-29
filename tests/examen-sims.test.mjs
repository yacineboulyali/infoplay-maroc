// Simulations pas à pas des leçons : structure valide, clés reliées à une vraie carte, couverture des parties.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SIMS } from '../src/examen/data/sims/index.js';
import { PARTS } from '../src/examen/data/parts.js';

const KINDS = new Set(['char', 'box', 'icon', 'bub', 'arrow', 'bar', 'chip']);
const num = (v) => typeof v === 'number' && v >= 0 && v <= 100;

test('chaque simulation est reliée à une carte et ses acteurs sont valides', () => {
  const keys = new Set(PARTS.flatMap((p) => p.lesson.map((c) => `${p.id}:${c.t}`)));
  for (const [key, sim] of Object.entries(SIMS)) {
    assert.ok(keys.has(key), 'carte inconnue : ' + key);
    assert.ok(sim.steps.length >= 2 && sim.steps.length <= 6, 'nombre d’étapes : ' + key);
    for (const s of sim.steps) {
      assert.ok(s.c && s.c.length <= 160, 'légende : ' + key);
      for (const a of s.s) {
        assert.ok(KINDS.has(a.k), `acteur ${a.k} : ${key}`);
        if (a.k === 'arrow') assert.ok([a.x1, a.y1, a.x2, a.y2].every(num), 'flèche : ' + key);
        else assert.ok(num(a.x) && num(a.y), `position : ${key} ${a.t || a.l || a.e || a.k}`);
      }
    }
  }
});

test('chaque carte des parties en arabe a sa simulation pas à pas', () => {
  for (const p of PARTS.filter((x) => x.lang === 'ar')) for (const c of p.lesson) assert.ok(SIMS[`${p.id}:${c.t}`], `${p.id} : ${c.t}`);
});
