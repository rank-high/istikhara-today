import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import GuideCard from "@/components/GuideCard";
import Icon from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageBody from "@/components/PageBody";
import { categories, getCategory, getGuide, guides, guidesIn, popularGuides, type Guide } from "@/content/guides";
import { getPage, servicePages, site, whatsappFor } from "@/lib/content";

export const dynamicParams = false;

// One dynamic segment serves both category hubs (/guides/istikhara-basics/) and guides (/guides/what-is-istikhara/).
export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.slug })), ...guides.map((g) => ({ slug: g.slug }))];
}

const fullTitle = (t: string) => (t.length > 42 ? t : `${t} | ${site.brand}`);
const defaultOgImage = `${site.url}/uploads/2021/07/istikharatoday.com.webp?v=3`;

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  const cat = getCategory(slug);
  if (guide) {
    return {
      title: { absolute: fullTitle(guide.title) },
      description: guide.description,
      alternates: { canonical: `/guides/${guide.slug}/` },
      openGraph: {
        title: guide.title,
        description: guide.description,
        url: `/guides/${guide.slug}/`,
        siteName: site.brand,
        type: "article",
        modifiedTime: guide.updated,
        images: [defaultOgImage],
      },
      twitter: {
        card: "summary_large_image",
        title: guide.title,
        description: guide.description,
        images: [defaultOgImage],
      },
    };
  }
  if (cat) {
    return {
      title: { absolute: fullTitle(cat.h1) },
      description: cat.description,
      alternates: { canonical: `/guides/${cat.slug}/` },
      openGraph: { title: cat.h1, description: cat.description, url: `/guides/${cat.slug}/`, siteName: site.brand, type: "website", images: [defaultOgImage] },
      twitter: { card: "summary_large_image", title: cat.h1, description: cat.description, images: [defaultOgImage] },
    };
  }
  return {};
}

const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function GuideView({ guide }: { guide: Guide }) {
  const cat = getCategory(guide.category);
  const service = guide.service ? getPage(guide.service) : undefined;
  const related = (guide.related ?? []).map(getGuide).filter((g): g is Guide => Boolean(g));
  const url = `${site.url}/guides/${guide.slug}/`;
  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides/` },
        ...(cat ? [{ "@type": "ListItem", position: 3, name: cat.label, item: `${site.url}/guides/${cat.slug}/` }] : []),
        { "@type": "ListItem", position: cat ? 4 : 3, name: guide.h1, item: url },
      ],
    },
    {
      "@type": "Article",
      headline: guide.h1,
      description: guide.description,
      image: defaultOgImage,
      mainEntityOfPage: url,
      datePublished: guide.updated,
      dateModified: guide.updated,
      inLanguage: "en",
      author: {
        "@type": "Person",
        "@id": `${site.url}/about/#scholar`,
        name: site.scholar,
        jobTitle: "Islamic Scholar",
        url: `${site.url}/about/#scholar`,
      },
      publisher: { "@id": `${site.url}/#org` },
    },
  ];
  if (guide.faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: guide.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return (
    <>
      <JsonLd data={{ "@graph": graph }} />
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/guides/">Guides</Link>
            {cat && (<> <span aria-hidden="true">/</span> <Link href={`/guides/${cat.slug}/`}>{cat.label}</Link></>)}
          </nav>
          <h1>{guide.h1}</h1>
          <p className="guide-byline">
            Updated {date(guide.updated)} · {guide.minutes} min read · <Link href="/about/#scholar">{site.scholar}</Link>, {site.brand}
          </p>
        </div>
      </section>

      <div className="container pg-layout">
        <article className="prose">
          <p className="short-answer"><strong>Short answer:</strong> {guide.answer}</p>
          <PageBody html={guide.body} path={`/guides/${guide.slug}/`} />
          {service && (
            <div className="inline-cta">
              <div>
                <h2>Want to talk it through?</h2>
                <p>Ask us about your own decision. Message in Urdu, Roman Urdu or English, and ask about any fee first.</p>
              </div>
              <div className="cta-row">
                <a className="btn btn-wa" href={whatsappFor(guide.h1)}>Message on WhatsApp</a>
                <Link className="btn btn-gold" href={`/${service.slug}/`}>{service.label}</Link>
              </div>
            </div>
          )}
          {guide.faqs && <Faq items={guide.faqs} />}
          {related.length > 0 && (
            <>
              <h2>Keep reading</h2>
              <div className="guide-grid">{related.map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
            </>
          )}
          <p className="note">
            Religious guidance only, with no guaranteed outcome. It does not replace medical, legal or financial advice.
            Where scholars differ, ask a qualified scholar about your situation. <Link href="/disclaimer/">Disclaimer</Link>
          </p>
        </article>
        <aside className="pg-aside">
          <div className="pg-card pg-help">
            <h2>Need istikhara guidance?</h2>
            <p>Message or call {site.scholar} about your matter.</p>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp PK</a>
            <a className="btn btn-gold" href={site.whatsappUkHref}>WhatsApp UK</a>
            <a className="btn btn-outline" href={site.callHref}><Icon name="phone" /> Call PK</a>
            <a className="btn btn-outline" href={site.callUkHref}><Icon name="phone" /> Call UK</a>
          </div>
          <div className="pg-card">
            <h2>Popular guides</h2>
            <ul className="pg-links">
              {popularGuides(guide.slug).slice(0, 3).map((g) => (
                <li key={g.slug}><Link href={`/guides/${g.slug}/`}>{g.h1}</Link></li>
              ))}
            </ul>
          </div>
          <div className="pg-card">
            <h2>Our services</h2>
            <ul className="pg-links">
              {servicePages.map((p) => (
                <li key={p.slug}><Link href={`/${p.slug}/`}>{p.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="pg-card">
            <h2>Guide topics</h2>
            <ul className="pg-links">
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/guides/${c.slug}/`} aria-current={c.slug === guide.category ? "page" : undefined}>{c.label}</Link></li>
              ))}
              <li><Link href="/salat-al-istikhara/">How to pray istikhara</Link></li>
            </ul>
          </div>
        </aside>
      </div>
      <CtaBand />
    </>
  );
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (guide) return <GuideView guide={guide} />;

  const cat = getCategory(slug);
  if (!cat) notFound();
  const service = getPage(cat.service);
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
                { "@type": "ListItem", position: 3, name: cat.label, item: `${site.url}/guides/${cat.slug}/` },
              ],
            },
            { "@type": "CollectionPage", name: cat.h1, url: `${site.url}/guides/${cat.slug}/`, description: cat.description },
          ],
        }}
      />
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/guides/">Guides</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{cat.label}</span>
          </nav>
          <h1>{cat.h1}</h1>
        </div>
      </section>
      <div className="container guides-page">
        <p className="guides-lead">{cat.intro}</p>
        <div className="guide-grid">{guidesIn(cat.slug).map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
        {service && (
          <div className="inline-cta">
            <div>
              <h2>Need personal guidance?</h2>
              <p>Read about our {service.label.toLowerCase()} service, or message us directly.</p>
            </div>
            <div className="cta-row">
              <a className="btn btn-wa" href={whatsappFor(cat.label)}>Message on WhatsApp</a>
              <Link className="btn btn-gold" href={`/${service.slug}/`}>{service.label}</Link>
            </div>
          </div>
        )}
      </div>
      <CtaBand />
    </>
  );
}
