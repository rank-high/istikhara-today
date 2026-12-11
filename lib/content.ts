import { pages, type Page } from "@/content/pages";

export type { Page };

// 1200 x 630 link preview image.
export const shareImage = "/uploads/share-istikhara-today.jpg";

export const site = {
  name: "istikharatoday.com",
  tagline: "Online Istikhara and Islamic Guidance",
  brand: "Istikhara Today",
  scholar: "Haider Shah",
  url: "https://istikharatoday.com",
  taglineUrdu: "آن لائن استخارہ اور اسلامی رہنمائی",
  phone: "+92 302 9290111",
  phoneRaw: "923029290111",
  callHref: "tel:+923029290111",
  whatsappHref: "https://wa.me/923029290111",
  addressPk: "Lahore, Pakistan",
  phoneUk: "07865 735327",
  phoneUkLocal: "07865 735327",
  phoneUkRaw: "447865735327",
  callUkHref: "tel:+447865735327",
  whatsappUkHref: "https://wa.me/447865735327",
  addressUk: "Manchester, United Kingdom",
  logo: "/uploads/2021/04/istikhara-logo.webp",
  logoSmall: "/uploads/2021/04/istikhara-logo-sm.webp",
};

// WhatsApp links with a ready-typed first message about a topic.
export const whatsappFor = (topic: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(`Assalamu alaikum, I would like guidance about: ${topic}`)}`;

export const whatsappUkFor = (topic: string) =>
  `${site.whatsappUkHref}?text=${encodeURIComponent(`Assalamu alaikum, I would like guidance about: ${topic}`)}`;

export const allPages = pages;
export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
export const servicePages = pages.filter((p) => p.kind === "service");

export const contactSlug = "contact";

// One-line card text for each service page.
export const serviceSummary: Record<string, string> = {
  "online-istikhara": "Seek guidance on any permissible decision by phone or WhatsApp.",
  "istikhara-for-marriage": "Weigh a rishta proposal with prayer, facts and family advice.",
  "istikhara-for-love-marriage": "Approach a pasand ki shadi the halal way, with respect for family.",
  "istikhara-for-business-career": "Jobs, partnerships, property and study abroad, with sensible checks.",
  "quran-and-dua-guidance": "What to recite, how to understand it and how to build a daily routine.",
  "waiting-for-a-rishta": "Patience, duas and practical steps while you wait for the right proposal.",
  "marriage-guidance": "Calmer conversations, duas and Islamic advice for married life.",
  "family-disputes": "Reconciliation steps for sibling, parent and inheritance disagreements.",
  "wazaif-and-duas": "Authentic duas from the Quran and Sunnah, with sources.",
  "islamic-consultation": "Talk a matter through with us before you decide.",
};

export const featuredSlugs = ["online-istikhara", "istikhara-for-marriage", "istikhara-for-love-marriage", "istikhara-for-business-career"];

// the ten service graphics from the WordPress image carousel
export const serviceGraphics = [
  { src: "/uploads/2021/07/istikharatoday.com.webp?v=3", alt: "Online istikhara guidance for home, marriage and job decisions", href: "/online-istikhara/", title: "Online Istikhara", blurb: "Guidance by phone or WhatsApp" },
  { src: "/uploads/2021/07/LOVE-MARRIAGE-01.webp?v=3", alt: "Istikhara for love marriage", href: "/istikhara-for-love-marriage/", title: "Love Marriage", blurb: "Seek guidance the halal way" },
  { src: "/uploads/2021/07/istikhara-for-job-01.webp?v=4", alt: "Istikhara guidance for job decisions", href: "/istikhara-for-business-career/", title: "Job and Career", blurb: "Decide with prayer and care" },
  { src: "/uploads/2021/07/family-problems-01.webp?v=3", alt: "Istikhara guidance for family disagreements", href: "/family-disputes/", title: "Family Matters", blurb: "Steps towards reconciliation" },
  { src: "/uploads/2021/07/istikhara-home-problems-01.webp?v=3", alt: "Istikhara guidance for family and home decisions", href: "/marriage-guidance/", title: "Home and Marriage", blurb: "Duas and calm advice" },
];
