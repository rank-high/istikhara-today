// Converts public/uploads PNG/JPG files to resized WebP, deletes the originals and any upload
// the site no longer references, and adds width/height to <img> tags in content/pages.json.
// Usage: node scripts/optimize-images.mjs   (run after scripts/migrate.mjs)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const uploads = path.join(root, 'public/uploads');

// max widths (2x for retina); everything else gets DEFAULT_MAX
const MAX_WIDTH = [
  [/istikhara-logo/i, 200],
  [/2021\/07\/(?!rohani-ilaj)/i, 600], // service graphics shown at ~300px
];
const DEFAULT_MAX = 900;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

let before = 0;
let after = 0;
for (const file of walk(uploads)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const rel = '/' + path.relative(uploads, file).split(path.sep).join('/');
  const max = MAX_WIDTH.find(([re]) => re.test(rel))?.[1] ?? DEFAULT_MAX;
  const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
  before += fs.statSync(file).size;
  await sharp(file).resize({ width: max, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(out);
  after += fs.statSync(out).size;
  fs.unlinkSync(file);
}

const sources = ['app', 'components', 'lib', 'content']
  .flatMap((d) => walk(path.join(root, d)))
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');
let removed = 0;
for (const file of walk(uploads)) {
  const url = '/uploads/' + path.relative(uploads, file).split(path.sep).join('/');
  if (!sources.includes(url)) {
    fs.unlinkSync(file);
    removed++;
  }
}

const pagesFile = path.join(root, 'content/pages.json');
const pages = JSON.parse(fs.readFileSync(pagesFile, 'utf8'));
for (const page of pages) {
  for (const m of [...page.html.matchAll(/<img src="(\/uploads\/[^"]+)" alt="([^"]*)" loading="lazy" \/>/g)]) {
    const file = path.join(root, 'public', decodeURIComponent(m[1]));
    if (!fs.existsSync(file)) continue;
    const { width, height } = await sharp(file).metadata();
    page.html = page.html.replace(m[0], `<img src="${m[1]}" alt="${m[2]}" width="${width}" height="${height}" loading="lazy" decoding="async" />`);
  }
}
fs.writeFileSync(pagesFile, JSON.stringify(pages, null, 2));

const kb = (n) => (n / 1024).toFixed(0) + ' KB';
console.log(`images: ${kb(before)} -> ${kb(after)}; removed ${removed} unreferenced`);
for (const file of walk(uploads)) console.log(`  ${path.relative(uploads, file)}  ${kb(fs.statSync(file).size)}`);
