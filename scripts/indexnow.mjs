// Submits all canonical URLs from out/sitemap.xml to IndexNow (Bing, Yandex, Naver, Seznam).
// Run manually after deployment: `npm run indexnow`
import fs from "node:fs";
import path from "node:path";

const HOST = "istikharatoday.com";
const KEY = "a7f3c91e4b2d8056f1e9c3a74d82b501";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const sitemapPath = path.resolve(import.meta.dirname, "..", "out", "sitemap.xml");

if (!fs.existsSync(sitemapPath)) {
  console.error("Missing out/sitemap.xml. Run `npm run build` first.");
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});

console.log(`IndexNow submitted ${urlList.length} URLs -> HTTP ${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
