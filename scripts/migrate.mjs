// Converts the extracted All-in-One WP Migration export (istikhara.uk, 1 Nov 2021) into
// content/pages.json and public/uploads.
// Usage: node --max-old-space-size=8192 scripts/migrate.mjs "<path to extracted wpress folder>"
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2] ?? 'E:/Web Projects/istikharauk-extract';
const root = path.resolve(import.meta.dirname, '..');
const BS = String.fromCharCode(92);
const MAP = { n: '\n', r: '\r', t: '\t', 0: '\0', Z: '\x1a' };

function parseRow(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === "'") {
      let v = '';
      i++;
      while (i < s.length) {
        const c = s[i];
        if (c === BS) { const n = s[i + 1]; v += n in MAP ? MAP[n] : n; i += 2; }
        else if (c === "'" && s[i + 1] === "'") { v += "'"; i += 2; }
        else if (c === "'") { i++; break; }
        else { v += c; i++; }
      }
      out.push(v);
    } else {
      let j = s.indexOf(',', i);
      if (j < 0) j = s.length;
      const t = s.slice(i, j);
      out.push(t === 'NULL' ? null : t);
      i = j;
    }
    if (s[i] === ',') i++;
  }
  return out;
}

const lines = fs.readFileSync(path.join(src, 'database.sql'), 'utf8').split('\n');
function table(name, keep = () => true) {
  const pre = 'INSERT INTO `SERVMASK_PREFIX_' + name + '` VALUES (';
  return lines.filter((l) => l.startsWith(pre) && keep(l)).map((l) => parseRow(l.slice(pre.length, l.lastIndexOf(');'))));
}

const posts = table('posts');
const meta = table('postmeta', (l) => l.includes("'_yoast_wpseo_metadesc'") || l.includes("'_yoast_wpseo_title'"));
const getMeta = (id, key) => meta.find((m) => m[1] === id && m[2] === key)?.[3];
const frontId = table('options', (l) => l.includes("'page_on_front'"))[0]?.[2];

const published = posts.filter((p) => p[7] === 'publish' && p[20] === 'page');
const slugs = new Set(published.map((p) => p[11]));
slugs.add('contact-us'); // old menu link, redirected in public/.htaccess

// Urdu file names become ASCII so URLs stay simple on shared hosting
const asciiName = (rel) =>
  rel.replace(/[^\x20-\x7e]+/g, '-').replace(/-{2,}/g, '-').replace(/-(\.\w+)$/, '$1').replace(/_(\.\w+)$/, '$1');

const usedFiles = new Map(); // source rel -> target rel

function localUpload(url) {
  const m = url.match(/^https?:\/\/(?:www\.)?istikhara\.uk\/wp-content\/uploads\/(.+)$/);
  if (!m) return null;
  let rel = decodeURIComponent(m[1]);
  const full = rel.replace(/-\d+x\d+(\.\w+)$/, '$1'); // use the original; optimize-images.mjs resizes
  if (fs.existsSync(path.join(src, 'uploads', full))) rel = full;
  if (!fs.existsSync(path.join(src, 'uploads', rel))) return null;
  const target = asciiName(rel);
  usedFiles.set(rel, target);
  return '/uploads/' + target.replace(/\.(png|jpe?g)$/i, '.webp');
}

function clean(html) {
  let h = html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<sup\b[^>]*><\/sup>/gi, '')
    .replace(/&nbsp;/g, ' ');
  h = h.replace(/<img\b[^>]*>/gi, (tag) => {
    const s = tag.match(/\bsrc="([^"]*)"/i)?.[1];
    if (!s) return '';
    const alt = tag.match(/\balt="([^"]*)"/i)?.[1] ?? '';
    return `<img src="${localUpload(s) ?? s}" alt="${alt}" loading="lazy" />`;
  });
  h = h.replace(/<a\b([^>]*)>/gi, (_, attrs) => {
    let href = attrs.match(/\bhref="([^"]*)"/i)?.[1] ?? '#';
    const m = href.match(/^https?:\/\/(?:www\.)?istikhara\.uk\/?([^?#]*)/);
    if (m) {
      const slug = m[1].replace(/\/$/, '');
      href = slug === '' ? '/' : slugs.has(slug) ? '/' + slug : href;
    }
    if (href === '#') href = '/contact-for-istikhara';
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${href}"${ext}>`;
  });
  // strip every other attribute
  h = h.replace(/<(?!a\b|img\b)([a-z0-9]+)\b[^>]*?(\/?)>/gi, '<$1$2>');
  // bare video URLs (Elementor video widget) — embeds are dropped to avoid third-party tracking
  h = h.replace(/(?:https?:\/\/)?(?:youtu\.be\/|www\.youtube\.com\/watch\?v=)[\w-]{11}[^\s<]*/g, '');
  for (let i = 0; i < 4; i++) h = h.replace(/<(p|div|span|figure|section|ul|li|strong)>\s*<\/\1>/gi, '');
  h = h.replace(/<\/?(div|section|figure|span)>/gi, '').replace(/[ \t]+\n/g, '\n').replace(/\n\s*\n+/g, '\n').trim();
  // the page template renders the title, so drop the leading h1 and demote any other
  h = h.replace(/^\s*<h1>[\s\S]*?<\/h1>/i, '').trim();
  h = h.replace(/<(\/?)h1>/gi, '<$1h2>').replace(/<(\/?)h[56]>/gi, '<$1h3>');
  // links inside headings and around images are SEO filler (often to other sites) — unwrap them
  h = h.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/gi, (_, t, inner) => `<${t}>${inner.replace(/<\/?a\b[^>]*>/gi, '')}</${t}>`);
  h = h.replace(/<a href="[^"]*"[^>]*>\s*(<img [^>]+>)\s*<\/a>/gi, '$1');
  h = h.replace(/<h4>/gi, '<h3>').replace(/<\/h4>/gi, '</h3>');
  // Elementor text widgets without wpautop leave bare text lines: wrap them in paragraphs
  h = h
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (/^<(h\d|p|ul|ol|li|img|blockquote|\/)/i.test(l) ? l : `<p>${l}</p>`))
    .join('\n');
  h = h.replace(/(<p>[^<]{40,}?<\/p>)\s*\1/g, '$1');
  // the 10-image service carousel repeated at the end of pages is rendered by a component instead
  h = h.replace(/(?:\s*<img src="\/uploads\/2021\/07\/[^"]+" alt="[^"]*" loading="lazy" \/>){3,}/g, '');
  // identical consecutive list items and headings
  h = h.replace(/ {2,}/g, ' ').replace(/(<li>[\s\S]*?<\/li>)\s*\1/g, '$1').replace(/(<h[23]>[^<]*<\/h[23]>)\s*\1/g, '$1');
  // trailing "Want to discuss?" stub: the page template adds its own call-to-action
  h = h.trim().replace(/\s*<h2>Want to discuss\?[^<]*<\/h2>$/i, '');
  // blocks written in Urdu/Arabic read right-to-left
  h = h.replace(/<(p|h2|h3|li)>(?=(?:<[^>]+>|[\s"'“”‘’’(.,:-]|\d)*[؀-ۿ])/g, '<$1 dir="rtl" lang="ur">');
  return h.trim();
}

// home page: keep only the long article part; the top sections are built in components/HomeSections.tsx
function homeArticle(html) {
  let h = clean(html);
  h = h.slice(h.lastIndexOf('<h3', h.indexOf('علومِ مخفیہ')));
  h = h.replace('<h2>Audio</h2>', '<h2>English Translation</h2>');
  h = h.replace(/<h3>Audio<\/h3>/, '<h3>Listen to the Istikhara Dua</h3><!--audio-->');
  h = h.replace(/<strong>1 Perform Ablution or Wudu<\/strong>/, '<h3>1 Perform Ablution or Wudu</h3>');
  h = h.replace(/(<h3>3 Open your prayers\. <\/h3>)\s*<strong>3 Open your prayers\. <\/strong>/, '$1');
  return h;
}

const pages = published.map((p) => {
  const id = p[0];
  const isHome = id === frontId;
  return {
    id: Number(id),
    slug: isHome ? '' : p[11],
    title: p[5],
    // the About page reused the love-marriage SEO title in WordPress
    seoTitle: p[11] === 'about-us' ? 'About Us | istikhara.uk' : (getMeta(id, '_yoast_wpseo_title') ?? '').replace(/%%\w+%%/g, '').replace(/-?\s*Call Now\s*\+?\d+/i, '').trim(),
    // phone numbers were removed from the site on request
    description: (getMeta(id, '_yoast_wpseo_metadesc') ?? '').replace(/\s*Call us now on \+?\d+\./i, ''),
    html: isHome ? homeArticle(p[4]) : clean(p[4]),
  };
});

fs.mkdirSync(path.join(root, 'content'), { recursive: true });
fs.writeFileSync(path.join(root, 'content/pages.json'), JSON.stringify(pages, null, 2));

// files used directly by components
for (const rel of [
  '2021/04/istikhara-logo.png',
  '2021/04/Istikhara-Dua-استخارہ-دعا.mp3',
  '2021/05/bismillah-1.svg',
  '2021/07/Amulet-تعویزات-01.png',
  '2021/07/BROKEN-HEART-01.png',
  '2021/07/CHILD-PROBLEMS-01.png',
  '2021/07/court-01.png',
  '2021/07/family-problems-01.png',
  '2021/07/istikhara-for-black-magic-01.png',
  '2021/07/istikhara-for-job-01.png',
  '2021/07/istikhara-home-problems-گھریلو-پریشانیوں-کے-لئیے-استخارہ-01.png',
  '2021/07/istikhara.uk_.png',
  '2021/07/LOVE-MARRIAGE-01.png',
]) usedFiles.set(rel, asciiName(rel));

for (const [rel, target] of usedFiles) {
  const to = path.join(root, 'public/uploads', target);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(src, 'uploads', rel), to);
}
console.log(`pages: ${pages.length}, files copied: ${usedFiles.size}`);
for (const target of usedFiles.values()) console.log(' ', target);
