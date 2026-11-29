import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../output/examen-icons/', import.meta.url);
const inventory = JSON.parse(readFileSync(new URL('inventory.json', dir), 'utf8'));
const records = inventory.map(({ id, file, pilot, prompt }) => JSON.stringify({ id, file, pilot: Boolean(pilot), prompt }));
writeFileSync(new URL('prompts.jsonl', dir), records.join('\n') + '\n');

const sections = Map.groupBy(inventory, ({ part, kind }) => part ?? (kind === 'group' ? 'Composantes' : 'Écrans'));
const lines = ['# Illustrations à générer'];
for (const [title, entries] of sections) {
  lines.push('', '## ' + title, '');
  for (const { id, label, meaning, prompt, pilot } of entries) {
    lines.push(`### ${label} · ${id}${pilot ? ' · Pilote' : ''}`, '', meaning, '', prompt, '');
  }
}
writeFileSync(new URL('a-generer.md', dir), lines.join('\n'));
