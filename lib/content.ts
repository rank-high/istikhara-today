import { pages, type Page } from "@/content/pages";

export type { Page };

export const site = {
  name: "istikharatoday.com",
  tagline: "Online Istikhara and Islamic Guidance",
  brand: "Istikhara Today",
  url: "https://istikharatoday.com",
  taglineUrdu: "آن لائن استخارہ اور اسلامی رہنمائی",
  phone: "+92 320 0455167",
  callHref: "tel:+923200455167",
  whatsappHref: "https://wa.me/923200455167",
  logo: "/uploads/2021/04/istikhara-logo.webp",
};

export const allPages = pages;
export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
export const servicePages = pages.filter((p) => p.kind === "service");

export const contactSlug = "contact";

// the ten service graphics from the WordPress image carousel
export const serviceGraphics = [
  { src: "/uploads/2021/07/istikharatoday.com.webp?v=3", alt: "Online istikhara with istikharatoday.com" },
  { src: "/uploads/2021/07/LOVE-MARRIAGE-01.webp?v=3", alt: "Istikhara for love marriage" },
  { src: "/uploads/2021/07/istikhara-for-job-01.webp?v=4", alt: "Istikhara for job" },
  { src: "/uploads/2021/07/family-problems-01.webp?v=3", alt: "Istikhara for family problems" },
  { src: "/uploads/2021/07/istikhara-home-problems-01.webp?v=3", alt: "Istikhara for home problems" },
];
