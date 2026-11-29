import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const directory = new URL('../output/examen-icons/', import.meta.url);
const root = new URL('../', import.meta.url);
const inventory = JSON.parse(readFileSync(new URL('inventory.json', directory), 'utf8'));
const batches = { tile: 'Tuiles des schémas', card: 'Cartes de leçon', screen: 'Écrans' };
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

for (const [kind, title] of Object.entries(batches)) {
  const entries = inventory.filter((item) => item.kind === kind);
  const rows = entries.map(({ id, file, label, meaning, lang }) => {
    const image = existsSync(new URL(file, root))
      ? `<img src="../../${file}" alt="" loading="lazy" width="144" height="144">`
      : '<p class="pending">Image en attente</p>';
    return `<article id="${id}">${image}<h2 lang="${lang}" dir="auto">${escape(label)}</h2><p lang="${lang}" dir="auto">${escape(meaning)}</p></article>`;
  });
  writeFileSync(new URL(`${kind}-sheet.html`, directory), `<!doctype html>
<html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Examen professionnel</title>
<style>
body{margin:0 auto;max-width:76rem;padding:1rem;font:1rem/1.45 system-ui,sans-serif;color:#152240;background:#f4f5fb}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:1rem}
article{padding:1rem;background:#fff;border-radius:1rem;text-align:center}
img{display:block;margin:auto;object-fit:contain;border-radius:1rem;background:#fffaf0}
h2{font-size:1rem;margin:.75rem 0 .4rem} p{font-size:.89rem;margin:.4rem 0} .pending{min-height:144px}
</style><h1>${title}</h1><main>${rows.join('\n')}</main></html>\n`);
}

