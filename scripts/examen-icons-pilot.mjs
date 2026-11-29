import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../output/examen-icons/', import.meta.url);
const inventory = JSON.parse(readFileSync(new URL('inventory.json', dir), 'utf8'));
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const rows = inventory.filter(({ pilot }) => pilot).map(({ id, file, label, meaning, lang }) => {
  const samples = [48, 96, 256].map((size) => `<figure><img src="../../${file}" alt="" width="${size}" height="${size}"><figcaption>${size} px</figcaption></figure>`).join('');
  return `<article id="${id}"><div dir="auto" lang="${lang}"><h2>${escape(label)}</h2><p>${escape(meaning)}</p></div><div class="samples">${samples}</div></article>`;
});
writeFileSync(new URL('pilot-sheet.html', dir), `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Examen professionnel · lot pilote</title>
<style>
body{margin:0 auto;max-width:68rem;padding:1rem;font:1rem/1.5 system-ui,sans-serif;color:#152240;background:#f4f5fb}
article{display:grid;grid-template-columns:1fr minmax(0, 28rem);gap:1rem;align-items:center;padding:1rem;margin:1rem 0;background:white;border-radius:1rem}
h2{font-size:1.15rem;margin:0} p{margin:.5rem 0} .samples{display:flex;gap:.75rem;align-items:end;flex-wrap:wrap}
figure{margin:0;text-align:center} img{display:block;border-radius:.75rem;background:#fffaf0;object-fit:contain;max-width:100%}
@media(max-width:700px){article{grid-template-columns:1fr}}
</style><main><h1>Examen professionnel · lot pilote</h1>${rows.join('\n')}</main></html>\n`);
