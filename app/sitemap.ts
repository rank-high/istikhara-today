import type { MetadataRoute } from "next";
import { categories, guides, guidesIn } from "@/content/guides";
import { allPages, site } from "@/lib/content";

export const dynamic = "force-static";

const LEGAL_SLUGS = new Set(["privacy", "refund-policy", "terms", "disclaimer"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuideDate = guides.reduce((latest, g) => (g.updated > latest ? g.updated : latest), "2026-12-03");
  // Stored dates, not the build date, so a redeploy does not make every page look changed.
  // The home page lists services and guides, so it follows the newest of them.
  const siteLastMod = allPages.reduce((latest, p) => (p.updated > latest ? p.updated : latest), latestGuideDate);

  const home: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/`,
      lastModified: siteLastMod,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const pageEntries: MetadataRoute.Sitemap = allPages.map((p) => {
    const isLegal = LEGAL_SLUGS.has(p.slug);
    const isService = p.kind === "service";
    return {
      url: `${site.url}/${p.slug}/`,
      lastModified: p.updated,
      changeFrequency: isLegal ? "yearly" : "monthly",
      priority: isService ? 0.9 : isLegal ? 0.3 : 0.8,
    };
  });

  const guidesHub: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/guides/`,
      lastModified: latestGuideDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const categoryEntries: MetadataRoute.Sitemap = categories.map((c) => {
    const catGuides = guidesIn(c.slug);
    const catLastMod = catGuides.reduce((latest, g) => (g.updated > latest ? g.updated : latest), latestGuideDate);
    return {
      url: `${site.url}/guides/${c.slug}/`,
      lastModified: catLastMod,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const postEntries: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${site.url}/guides/${g.slug}/`,
    lastModified: g.updated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...home, ...pageEntries, ...guidesHub, ...categoryEntries, ...postEntries];
}
