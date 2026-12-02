// Adds internal links inside article HTML. Rules are tried in order, most specific first. Each target is linked at most
// once per page, never on its own page, never inside headings or existing links, and never more than MAX_LINKS per page.

type Rule = { re: RegExp; href: string };

const RULES: Rule[] = [
  { re: /\b(?:Salat al-Istikhara|how to pray istikhara)\b/i, href: "/salat-al-istikhara/" },
  { re: /\bistikhara dua\b/i, href: "/guides/how-istikhara-dua-word-by-word/" },
  { re: /\bwhat is istikhara\b/i, href: "/guides/what-is-istikhara/" },
  { re: /\bmashwara\b/i, href: "/guides/istikhara-vs-dua-vs-mashwara/" },
  { re: /\blove marriage\b/i, href: "/istikhara-for-love-marriage/" },
  { re: /\bonline istikhara\b/i, href: "/online-istikhara/" },
  { re: /\b(?:marriage proposals?|rishta proposals?|istikhara for marriage)\b/i, href: "/istikhara-for-marriage/" },
  { re: /\b(?:job offers?|business partnerships?|study abroad)\b/i, href: "/istikhara-for-business-career/" },
  { re: /\bfamily (?:disputes?|disagreements?)\b/i, href: "/family-disputes/" },
  { re: /\bwazaif\b/i, href: "/wazaif-and-duas/" },
  { re: /\b(?:Ayat al-Kursi|Quran recitation)\b/i, href: "/quran-and-dua-guidance/" },
  { re: /\bmarried life\b/i, href: "/marriage-guidance/" },
  { re: /\bwaiting for (?:a|the right) rishta\b/i, href: "/waiting-for-a-rishta/" },
];

const SKIP = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "script", "style", "button", "summary"]);
const MAX_LINKS = 5;

export function autolink(html: string, selfPath: string): string {
  const used = new Set<string>();
  const parts = html.split(/(<[^>]*>)/g);
  const stack: string[] = [];
  let added = 0;

  const out = parts.map((part) => {
    if (part.startsWith("<")) {
      const m = /^<\s*(\/)?\s*([a-z0-9]+)/i.exec(part);
      if (m) {
        const tag = m[2].toLowerCase();
        if (SKIP.has(tag)) {
          if (m[1]) stack.pop();
          else if (!part.endsWith("/>")) stack.push(tag);
        }
        // links already in the copy count as used
        const href = /href="([^"]+)"/i.exec(part);
        if (href) used.add(href[1]);
      }
      return part;
    }
    if (stack.length || added >= MAX_LINKS || !part.trim()) return part;
    for (const rule of RULES) {
      if (rule.href === selfPath || used.has(rule.href)) continue;
      const hit = rule.re.exec(part);
      if (!hit) continue;
      used.add(rule.href);
      added += 1;
      return `${part.slice(0, hit.index)}<a href="${rule.href}">${hit[0]}</a>${part.slice(hit.index + hit[0].length)}`;
    }
    return part;
  });
  return out.join("");
}
