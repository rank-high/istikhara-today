import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import GuideCard from "@/components/GuideCard";
import JsonLd from "@/components/JsonLd";
import { categories, guides, guidesIn } from "@/content/guides";
import { site } from "@/lib/content";

const title = "Istikhara Guides: Method, Dua & Results | Istikhara Today";
const description =
  "Plain-language guides on istikhara: how to pray it, the dua explained, timing, dreams and results, marriage proposals and choosing online guidance.";
const ogImage = `${site.url}/uploads/2021/07/istikharatoday.com.webp?v=3`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/guides/" },
  openGraph: { title, description, url: "/guides/", siteName: site.brand, type: "website", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export default function GuidesHome() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides/` },
              ],
            },
            {
              "@type": "CollectionPage",
              name: "Istikhara Guides",
              url: `${site.url}/guides/`,
              hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: `${site.url}/guides/${g.slug}/` })),
            },
          ],
        }}
      />
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Guides</span>
          </nav>
          <h1>Istikhara Guides</h1>
          <p className="pg-urdu urdu" lang="ur" dir="rtl">استخارہ کے بارے میں رہنمائی</p>
        </div>
      </section>

      <div className="container guides-page">
        <p className="guides-lead">
          Short, sourced answers to the questions people ask most about istikhara, from the method and the dua to dreams,
          marriage and online guidance.
        </p>
        {categories.map((c) => (
          <section key={c.slug} className="guides-cat">
            <div className="guides-cat-head">
              <h2><Link href={`/guides/${c.slug}/`}>{c.label}</Link></h2>
              <p>{c.intro}</p>
            </div>
            <div className="guide-grid">
              {guidesIn(c.slug).map((g) => <GuideCard key={g.slug} guide={g} />)}
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
