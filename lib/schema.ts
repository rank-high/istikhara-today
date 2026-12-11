import { site } from "@/lib/content";

// Shared Organization and WebSite entities emitted sitewide so every page's @id references resolve cleanly.
export const siteSchema = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.brand,
      url: `${site.url}/`,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}${site.logo}`,
        width: 512,
        height: 512,
      },
      founder: {
        "@type": "Person",
        "@id": `${site.url}/about/#scholar`,
        name: site.scholar,
        jobTitle: "Islamic Scholar",
        url: `${site.url}/about/#scholar`,
      },
      telephone: "+923029290111",
      areaServed: ["PK", "GB", "Worldwide"],
      knowsAbout: ["Salat al-Istikhara", "Islamic Consultation", "Marriage Guidance", "Quran and Sunnah Duas"],
      address: [
        { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
        { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+923029290111",
          areaServed: "PK",
          availableLanguage: ["Urdu", "English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+447865735327",
          areaServed: "GB",
          availableLanguage: ["Urdu", "English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.brand,
      url: `${site.url}/`,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#org` },
    },
  ],
};
