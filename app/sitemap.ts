import type { MetadataRoute } from "next";
import { categories, guides } from "@/content/guides";
import { allPages, site } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...allPages.map((p) => `${p.slug}/`), "guides/", ...categories.map((c) => `guides/${c.slug}/`)].map((path) => ({
    url: `${site.url}/${path}`,
  }));
  const posts = guides.map((g) => ({ url: `${site.url}/guides/${g.slug}/`, lastModified: g.updated }));
  return [...pages, ...posts];
}
