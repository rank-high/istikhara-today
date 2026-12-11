// Adds internal links inside article HTML. Rules are tried in order, most specific first. Each target is linked at most
// once per page, never on its own page, never inside headings or existing links, and never more than MAX_LINKS per page.

type Rule = { re: RegExp; href: string };

const RULES: Rule[] = [
  { re: /\b(?:Salat al-Istikhara|how to pray istikhara)\b/i, href: "/salat-al-istikhara/" },
  { re: /\bistikhara dua\b/i, href: "/guides/how-istikhara-dua-word-by-word/" },
  { re: /\bwhat is istikhara\b/i, href: "/guides/what-is-istikhara/" },
  { re: /\b(?:best time for istikhara|best time to pray istikhara|forbidden prayer times?)\b/i, href: "/guides/best-time-for-istikhara/" },
  { re: /\b(?:sunnah or wajib|istikhara is sunnah)\b/i, href: "/guides/is-istikhara-sunnah-or-wajib/" },
  { re: /\b(?:someone else do istikhara|istikhara on (?:your|someone'?s) behalf)\b/i, href: "/guides/can-someone-else-do-istikhara-for-you/" },
  { re: /\b(?:dream after istikhara|see a dream|green or white dream)\b/i, href: "/guides/do-you-need-a-dream-after-istikhara/" },
  { re: /\b(?:result is unclear|istikhara result|still feel unsure)\b/i, href: "/guides/what-to-do-when-istikhara-result-is-unclear/" },
  { re: /\b(?:two proposals|between two rishtas|comparing two proposals)\b/i, href: "/guides/istikhara-between-two-proposals/" },
  { re: /\b(?:before accepting a rishta|questions to ask)\b/i, href: "/guides/questions-to-ask-before-accepting-a-rishta/" },
  { re: /\b(?:trustworthy online istikhara|choose an online istikhara)\b/i, href: "/guides/how-to-choose-a-trustworthy-online-istikhara-service/" },
  { re: /\b(?:how many days|repeat istikhara|seven days)\b/i, href: "/guides/how-many-days-to-pray-istikhara/" },
  { re: /\b(?:during (?:her|their) period|during menstruation|menstruation)\b/i, href: "/guides/istikhara-during-menstruation/" },
  { re: /\b(?:job and study abroad|studying abroad|study abroad)\b/i, href: "/guides/istikhara-for-job-and-study-abroad/" },
  { re: /\b(?:business and property|buying or selling property|property purchase)\b/i, href: "/guides/istikhara-for-business-and-property/" },
  { re: /\b(?:what is a wazifa|daily wazifa)\b/i, href: "/guides/what-is-a-wazifa-in-islam/" },
  { re: /\b(?:Surah Yaseen|Surah Waqiah|Surah Mulk)\b/i, href: "/guides/surah-yaseen-waqiah-mulk-daily-routine/" },
  { re: /\b(?:Four Quls|last three surahs|Surah al-Falaq and an-Nas)\b/i, href: "/guides/ayat-al-kursi-and-four-quls-routine/" },
  { re: /\b(?:rizq and debt|debt relief|duas for rizq)\b/i, href: "/guides/qurani-duas-for-rizq-and-debt-relief/" },
  { re: /\b(?:anxiety and peace|peace of heart|anxious heart)\b/i, href: "/guides/duas-for-anxiety-and-peace-of-heart/" },
  { re: /\b(?:dua in times of illness|duas for shifa|shifa and recovery)\b/i, href: "/guides/sunnah-duas-for-shifa-and-recovery/" },
  { re: /\b(?:best times for dua|last (?:part|third) of the night)\b/i, href: "/guides/best-times-for-dua-in-islam/" },
  { re: /\b(?:good spouse|good rishta|comforting spouses)\b/i, href: "/guides/duas-for-good-rishta-and-spouse/" },
  { re: /\b(?:husband and wife|love and mercy|marital harmony)\b/i, href: "/guides/duas-for-husband-wife-love-and-harmony/" },
  { re: /\b(?:sibling and inheritance|resolving family disputes|reconciliation steps)\b/i, href: "/guides/resolving-family-disputes-islamic-way/" },
  { re: /\b(?:rohani ilaj|spiritual care)\b/i, href: "/guides/rohani-ilaj-in-islam-sunnah-guide/" },
  { re: /\b(?:self-ruqyah|ruqyah shariah)\b/i, href: "/guides/how-to-do-self-ruqyah-at-home/" },
  { re: /\b(?:morning and evening adhkar)\b/i, href: "/guides/short-morning-evening-adhkar-list/" },
  { re: /\bTahajjud\b/i, href: "/guides/how-to-pray-tahajjud-and-duas/" },
  { re: /\bSalat al-Hajah\b/i, href: "/guides/salat-al-hajah-method-and-dua/" },
  { re: /\bpasand ki shadi\b/i, href: "/guides/pasand-ki-shadi-convincing-parents-halal-way/" },
  { re: /\bmashwara\b/i, href: "/guides/istikhara-vs-dua-vs-mashwara/" },
  { re: /\blove marriage\b/i, href: "/istikhara-for-love-marriage/" },
  { re: /\bonline istikhara\b/i, href: "/online-istikhara/" },
  { re: /\b(?:marriage proposals?|rishta proposals?|istikhara for marriage)\b/i, href: "/istikhara-for-marriage/" },
  { re: /\b(?:job offers?|business partnerships?)\b/i, href: "/istikhara-for-business-career/" },
  { re: /\bfamily (?:disputes?|disagreements?)\b/i, href: "/family-disputes/" },
  { re: /\bwazaif\b/i, href: "/wazaif-and-duas/" },
  { re: /\b(?:Ayat al-Kursi|Quran recitation)\b/i, href: "/quran-and-dua-guidance/" },
  { re: /\bmarried life\b/i, href: "/marriage-guidance/" },
  { re: /\bwaiting for (?:a|the right) rishta\b/i, href: "/waiting-for-a-rishta/" },
  { re: /\bIslamic consultation\b/i, href: "/islamic-consultation/" },
  { re: /\bhow (?:it|our guidance) works\b/i, href: "/how-it-works/" },
  { re: /\bfrequently asked questions\b/i, href: "/faq/" },
];

const SKIP = new Set(["a", "h1", "h2", "h3", "h4", "h5", "h6", "script", "style", "button", "summary"]);
const MAX_LINKS = 6;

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
