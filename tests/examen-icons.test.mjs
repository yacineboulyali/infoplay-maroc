import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GROUPS, PARTS } from '../src/examen/data/parts.js';
import { EXAMEN_ICONS } from '../src/examen/data/examen-icons.js';
import { examCardImg } from '../src/examen/icon.js';

const root = new URL('../', import.meta.url);
test('L’inventaire des illustrations correspond aux composants réels du module', () => {
  const entries = JSON.parse(readFileSync(new URL('output/examen-icons/inventory.json', root), 'utf8'));
  const expected = new Set(GROUPS.map(({ id }) => `group-${id}`));
  for (const part of PARTS) {
    expected.add(`part-${part.id}`);
    for (const [index, card] of part.lesson.entries()) {
      const id = examCardImg(part, index);
      if (!id) continue; // carte sans illustration (ajoutée après la production des images)
      expected.add(id);
      if (card.v.type === 'grid') {
        card.v.items.forEach((_, tile) => expected.add(`tile-${id.slice(5)}-${tile + 1}`));
      }
    }
  }
  const screens = readFileSync(new URL('src/examen/screens.js', root), 'utf8');
  for (const [, id] of screens.matchAll(/examIcon\('(screen-[^']+)'/g)) expected.add(id);

  assert.equal(entries.length, expected.size);
  for (const { id, file, confusableWith } of entries) {
    assert.ok(expected.delete(id), id);
    assert.equal(file, `public/images/examen-icons/${id}.webp`);
    for (const close of confusableWith) assert.ok(entries.some((entry) => entry.id === close), close);
  }
  for (const [id, file] of Object.entries(EXAMEN_ICONS)) {
    assert.ok(entries.some((entry) => entry.id === id && entry.file === `public/${file}`), id);
    assert.ok(existsSync(new URL(`public/${file}`, root)), file);
  }
});
