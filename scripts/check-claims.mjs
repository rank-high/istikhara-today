// Compliance guard: fails the build if the site copy contains wording that Google Ads treats as unreliable,
// misleading or prohibited (guaranteed results, miracle cures, occult and "control another person" claims, superlatives).
// Runs automatically before `npm run build` (see "prebuild" in package.json).
// To allow a phrase on purpose, say it in a negated or question form ("no outcome is guaranteed", "Are results guaranteed?").
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const files = ["content/pages.ts", "content/guides.ts", "lib/content.ts", "lib/llms.ts"]
  .map((f) => path.join(root, f))
  .concat(
    ["components", "app"].flatMap((dir) => {
      const walk = (d) =>
        fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
          const p = path.join(d, e.name);
          return e.isDirectory() ? walk(p) : /\.(tsx?|css)$/.test(e.name) && !e.name.endsWith(".css") ? [p] : [];
        });
      return walk(path.join(root, dir));
    }),
  );

// Phrases that are never acceptable as a claim.
const BANNED = [
  /100\s?%/i,
  /\bguaranteed (?:result|success|solution|outcome|cure|marriage)s?\b/i,
  /\binstant(?:ly)? (?:result|solution|cure|effect|relief|marriage)s?\b/i,
  /\bpermanent (?:solution|cure|result|fix|healing)\b/i,
  /\b(?:miracle|miraculous|magic(?:al)? solution|secret (?:wazifa|power|method))\b/i,
  /\b(?:black magic|kala jadu|vashikaran|jadu tona|taweez for|love spell|get your love back|bring back (?:your )?(?:lover|husband|wife))\b/i,
  /\b(?:cure|heal(?:s|ing)?) (?:cancer|diabetes|depression|infertility|any disease)\b/i,
  /\b(?:no\.?\s?1|number one|world'?s best|best online istikhara|#1)\b/i,
  /\bsuccess rate\b/i,
  /\bsatisfaction guarantee\b/i,
  /\bwithin \d+ (?:hours?|days?)\b.*\b(?:result|marriage|solution)\b/i,
];

// "guarant*" is allowed only when the sentence negates it or asks a question about it.
const NEGATION = /(\bno\b|\bnot\b|\bnever\b|n't|\bnothing\b|\bwithout\b|\bcannot\b|\?|\bbe careful\b|\bclaims? such as\b|\bwarning\b)/i;

let problems = 0;
for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    // ignore the guard's own list and code-only lines
    for (const re of BANNED) {
      const m = re.exec(line);
      if (m && !/(\bno\b|\bnot\b|\bnever\b|n't|\bwithout\b|claims? such as|warning|avoid)/i.test(line)) {
        console.error(`${path.relative(root, file)}:${i + 1}: banned wording "${m[0]}"`);
        problems += 1;
      }
    }
    if (/guarant/i.test(line) && !NEGATION.test(line)) {
      console.error(`${path.relative(root, file)}:${i + 1}: "guarantee" used without a negation: ${line.trim().slice(0, 100)}`);
      problems += 1;
    }
  });
}

if (problems) {
  console.error(`\nCompliance check failed: ${problems} problem(s). Reword them or make the claim a clear denial.`);
  process.exit(1);
}
console.log(`Compliance check passed (${files.length} files).`);
