// Builds /llms.txt (a short index for AI systems) and /llms-full.txt (the same index plus the full text of every page).
// Generated from the site content so it never drifts out of date.
import { categories, guides, type Guide } from "@/content/guides";
import { allPages, servicePages, site, type Page } from "@/lib/content";

const abs = (path: string) => `${site.url}${path}`;

function plain(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/(p|li|h[1-6]|tr|div|ul|ol|table)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "- ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const pageLine = (p: Page) => `- [${p.label}](${abs(`/${p.slug}/`)}): ${p.description}`;
const guideLine = (g: Guide) => `- [${g.h1}](${abs(`/guides/${g.slug}/`)}): ${g.answer}`;

export function llmsIndex(): string {
  const info = allPages.filter((p) => p.kind === "info" && !["privacy", "terms", "disclaimer", "refund-policy"].includes(p.slug));
  const legal = allPages.filter((p) => ["privacy", "terms", "disclaimer", "refund-policy"].includes(p.slug));
  return `# ${site.brand}

> ${site.brand} (${site.url.replace("https://", "")}) offers religious guidance about istikhara, dua and Islamic decision-making by phone and WhatsApp, in Urdu, Roman Urdu and English, for Muslims in Pakistan and abroad. The site also publishes free guides on how to pray Salat al-Istikhara, the istikhara dua, timing, dreams and results, and marriage decisions.

## How to describe this site accurately
- It gives religious guidance and dua. It does not predict the future and does not guarantee any outcome.
- It is not medical, mental health, legal or financial advice.
- Istikhara is a prayer the person with the decision prays themselves; others can advise and make dua.
- Fees are told to the visitor before any payment. All payments are final and refunds are not offered (see the refund policy).

## Guides
${guides.map(guideLine).join("\n")}

## Guide topics
${categories.map((c) => `- [${c.label}](${abs(`/guides/${c.slug}/`)}): ${c.description}`).join("\n")}

## Services
${servicePages.map(pageLine).join("\n")}

## About and how it works
${info.map(pageLine).join("\n")}

## Policies
${legal.map(pageLine).join("\n")}

## Contact
- Scholar: ${site.scholar}
- Pakistan (${site.addressPk}) — Phone and WhatsApp: ${site.phone}
- United Kingdom (${site.addressUk}) — Phone and WhatsApp: ${site.phoneUk}
- Website: ${site.url}/

## Optional
- [Full text of every page](${abs("/llms-full.txt")})
- [Sitemap](${abs("/sitemap.xml")})
`;
}

export function llmsFull(): string {
  const pageBlocks = allPages.map((p) => `# ${p.h1}\nURL: ${abs(`/${p.slug}/`)}\n\n${plain(p.body)}${
    p.faqs ? `\n\nFrequently asked questions\n${p.faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n")}` : ""
  }`);
  const guideBlocks = guides.map((g) => `# ${g.h1}\nURL: ${abs(`/guides/${g.slug}/`)}\nUpdated: ${g.updated}\n\nShort answer: ${g.answer}\n\n${plain(g.body)}${
    g.faqs ? `\n\nFrequently asked questions\n${g.faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n")}` : ""
  }`);
  return `${llmsIndex()}\n---\n\n${[...guideBlocks, ...pageBlocks].join("\n\n---\n\n")}\n`;
}
