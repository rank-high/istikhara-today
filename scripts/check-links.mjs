// Verifies all internal links, assets, canonical trailing slashes, and sitemap URLs in the static export (`out/`).
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "out");

if (!fs.existsSync(outDir)) {
  console.error("Missing out/ directory. Run `npm run build` first.");
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function toRoute(file) {
  return "/" + path.relative(outDir, file).replace(/\\/g, "/").replace(/(^|\/)index\.html$/, "$1");
}

function resolveTarget(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (!clean || clean === "/") return path.join(outDir, "index.html");
  if (clean.endsWith("/")) return path.join(outDir, clean, "index.html");
  const direct = path.join(outDir, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  return path.join(outDir, clean, "index.html");
}

const allFiles = walk(outDir);
const htmlFiles = allFiles.filter(
  (f) => f.endsWith(".html") && !f.endsWith("404.html") && !path.basename(f).startsWith("google"),
);

const broken = [];
const nonCanonical = [];
const inbound = new Map();
const mainInbound = new Map();

for (const f of htmlFiles) {
  const route = toRoute(f);
  inbound.set(route, new Set());
  mainInbound.set(route, new Set());
}

for (const f of htmlFiles) {
  const from = toRoute(f);
  const html = fs.readFileSync(f, "utf8");
  const mainMatch = /<main[^>]*>([\s\S]*?)<\/main>/i.exec(html);
  const mainHtml = mainMatch ? mainMatch[1] : "";

  const attrRe = /(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    const url = m[1];
    if (
      url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("tel:") ||
      url.startsWith("mailto:") ||
      url.startsWith("#") ||
      url.startsWith("data:")
    ) {
      continue;
    }
    const clean = url.split("#")[0].split("?")[0];
    const target = resolveTarget(url);
    if (!fs.existsSync(target)) {
      broken.push({ from, url });
      continue;
    }
    if (clean.startsWith("/") && !path.basename(clean).includes(".") && !clean.endsWith("/")) {
      nonCanonical.push({ from, url });
    }
    if (inbound.has(clean) && clean !== from) {
      inbound.get(clean).add(from);
    }
  }

  const aRe = /<a[^>]+href="([^"]+)"/g;
  while ((m = aRe.exec(mainHtml))) {
    const url = m[1];
    if (!url.startsWith("/")) continue;
    const clean = url.split("#")[0].split("?")[0];
    if (mainInbound.has(clean) && clean !== from) {
      mainInbound.get(clean).add(from);
    }
  }
}

// Verify every URL in sitemap.xml resolves to a built HTML page
const sitemapPath = path.join(outDir, "sitemap.xml");
const sitemapBroken = [];
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const locRe = /<loc>([^<]+)<\/loc>/g;
  let lm;
  while ((lm = locRe.exec(xml))) {
    const u = new URL(lm[1]);
    if (!fs.existsSync(resolveTarget(u.pathname))) {
      sitemapBroken.push(lm[1]);
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages.`);
console.log(`Broken internal links/assets: ${broken.length}`);
if (broken.length) console.log(broken);
console.log(`Broken sitemap URLs: ${sitemapBroken.length}`);
if (sitemapBroken.length) console.log(sitemapBroken);
console.log(`Non-trailing-slash internal links: ${nonCanonical.length}`);
if (nonCanonical.length) console.log(nonCanonical);

if (process.argv.includes("--graph")) {
  console.log("\nContextual (<main>) vs total inbound links:");
  [...mainInbound.entries()]
    .sort((a, b) => a[1].size - b[1].size || a[0].localeCompare(b[0]))
    .forEach(([route, set]) => {
      console.log(`${String(set.size).padStart(3)} main-in | ${String(inbound.get(route).size).padStart(3)} total-in | ${route}`);
    });
}

if (broken.length || sitemapBroken.length || nonCanonical.length) {
  process.exit(1);
}
console.log("Link check passed.");
