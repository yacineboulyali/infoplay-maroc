import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url);
const inventory = JSON.parse(readFileSync(new URL('output/examen-icons/inventory.json', root), 'utf8'));
const pending = inventory.map(({ id, file, kind }) => ({
  source: new URL(`output/examen-icons-src/${id}.png`, root),
  target: new URL(file, root),
  width: ['card', 'screen'].includes(kind) ? 512 : 256,
  preserveAspect: kind === 'card',
})).filter(({ source, target }) => existsSync(source) && !existsSync(target));

if (pending.length) {
  mkdirSync(new URL('public/images/examen-icons/', root), { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const { source, target, width, preserveAspect } of pending) {
      const { webp, normalized } = await page.evaluate(async ({ png, width, preserveAspect }) => {
        const image = new Image();
        image.src = 'data:image/png;base64,' + png;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = preserveAspect ? Math.round(width * image.height / image.width) : width;
        const context = canvas.getContext('2d');
        context.fillStyle = '#fffaf0';
        context.fillRect(0, 0, canvas.width, canvas.height);
        const scale = Math.min(canvas.width / image.width, canvas.height / image.height);
        const w = image.width * scale;
        const h = image.height * scale;
        context.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
        let normalized;
        if (image.width !== 1024 || image.height !== 1024) {
          const sourceCanvas = document.createElement('canvas');
          const wideCard = preserveAspect && image.width / image.height >= 1.45;
          sourceCanvas.width = wideCard ? 1536 : 1024;
          sourceCanvas.height = 1024;
          const sourceContext = sourceCanvas.getContext('2d');
          sourceContext.fillStyle = '#fffaf0';
          sourceContext.fillRect(0, 0, sourceCanvas.width, sourceCanvas.height);
          const sourceScale = Math.min(sourceCanvas.width / image.width, sourceCanvas.height / image.height);
          const sourceWidth = image.width * sourceScale;
          const sourceHeight = image.height * sourceScale;
          sourceContext.drawImage(image, (sourceCanvas.width - sourceWidth) / 2, (sourceCanvas.height - sourceHeight) / 2, sourceWidth, sourceHeight);
          normalized = sourceCanvas.toDataURL('image/png').split(',')[1];
        }
        return { webp: canvas.toDataURL('image/webp', 0.88).split(',')[1], normalized };
      }, { png: readFileSync(source).toString('base64'), width, preserveAspect });
      if (normalized) writeFileSync(source, Buffer.from(normalized, 'base64'));
      writeFileSync(target, Buffer.from(webp, 'base64'), { flag: 'wx' });
    }
  } finally {
    await browser.close();
  }
}
console.log(`${pending.length} illustration(s) convertie(s)`);
