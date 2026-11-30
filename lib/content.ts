import pages from "@/content/pages.json";

export type Page = {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  html: string;
};

export const site = {
  name: "istikharatoday.com",
  tagline: "Online Istikhara in UK, USA & Canada",
  url: "https://istikharatoday.com",
  expert: "Peer Syed Sahab",
  expertUrdu: "پیر سید صاحب",
  expertTitleUrdu: "ماہرِعملیات، تعویزات و فلکیات",
  // Phone and WhatsApp numbers were removed on request; the Call and WhatsApp buttons open the
  // Contact page. To use real numbers again, set e.g. "tel:+44..." and "https://wa.me/44...".
  callHref: "/contact-for-istikhara/",
  whatsappHref: "/contact-for-istikhara/",
  youtube: "https://youtu.be/gJRzm3lAG7c",
  logo: "/uploads/2021/04/istikhara-logo.webp",
};

export const allPages = pages as Page[];
export const getPage = (slug: string) => allPages.find((p) => p.slug === slug);

// order matches the WordPress "Services" menu
export const servicePages = ["istikhara-for-love-marriage", "black-magic-removal", "rohani-ilaj", "salat-al-istikhara"]
  .map(getPage)
  .filter((p): p is Page => Boolean(p));

export const contactSlug = "contact-for-istikhara";

// the ten service graphics from the WordPress image carousel
export const serviceGraphics = [
  { src: "/uploads/2021/07/istikharatoday.com.webp", alt: "Online istikhara with istikharatoday.com" },
  { src: "/uploads/2021/07/LOVE-MARRIAGE-01.webp?v=2", alt: "Istikhara for love marriage" },
  { src: "/uploads/2021/07/istikhara-for-black-magic-01.webp?v=2", alt: "Istikhara for black magic" },
  { src: "/uploads/2021/07/istikhara-for-job-01.webp?v=2", alt: "Istikhara for job" },
  { src: "/uploads/2021/07/family-problems-01.webp?v=2", alt: "Istikhara for family problems" },
  { src: "/uploads/2021/07/istikhara-home-problems-01.webp?v=2", alt: "Istikhara for home problems" },
  { src: "/uploads/2021/07/BROKEN-HEART-01.webp?v=2", alt: "Istikhara for a broken heart" },
  { src: "/uploads/2021/07/CHILD-PROBLEMS-01.webp?v=2", alt: "Istikhara for child problems" },
  { src: "/uploads/2021/07/court-01.webp?v=2", alt: "Istikhara for court cases" },
  { src: "/uploads/2021/07/Amulet-01.webp?v=2", alt: "Taweez and amulets" },
];
