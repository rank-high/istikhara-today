/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import PageBody from "./PageBody";
import { getPage, servicePages, site, type Page } from "@/lib/content";

function schema(page: Page) {
  const url = `${site.url}/${page.slug}/`;
  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    },
  ];
  if (page.kind === "service") {
    graph.push({ "@type": "Service", name: page.label, description: page.description, url, provider: { "@id": `${site.url}/#org` } });
  }
  if (page.faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return { "@graph": graph };
}

export default function PageView({ page }: { page: Page }) {
  const related = (page.related ?? []).map(getPage).filter((p): p is Page => Boolean(p));
  return (
    <>
      <JsonLd data={schema(page)} />
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{page.label}</span>
          </nav>
          <h1>{page.h1}</h1>
          {page.urdu && <p className="urdu pg-urdu" lang="ur" dir="rtl">{page.urdu}</p>}
        </div>
      </section>

      <div className="container pg-layout">
        <article className="prose">
          {page.image && (
            <img src={page.image.src} alt={page.image.alt} width={page.image.size} height={page.image.size} decoding="async" />
          )}
          <PageBody html={page.body} />
          {page.faqs && <Faq items={page.faqs} />}
          {related.length > 0 && (
            <>
              <h2>Related pages</h2>
              <ul>
                {related.map((p) => (
                  <li key={p.slug}><Link href={`/${p.slug}/`}>{p.label}</Link></li>
                ))}
              </ul>
            </>
          )}
          <p className="note">
            Religious guidance only, with no guaranteed outcome. It does not replace medical, legal or financial advice.{" "}
            <Link href="/disclaimer/">Disclaimer</Link>
          </p>
        </article>
        <aside className="pg-aside">
          <div className="pg-card pg-help">
            <h2>Need istikhara guidance?</h2>
            <p>Message or call us about your matter.</p>
            <a className="btn" href={site.callHref}>Call Now</a>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
          </div>
          <div className="pg-card">
            <h2>Our services</h2>
            <ul className="pg-links">
              {servicePages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}/`} aria-current={p.slug === page.slug ? "page" : undefined}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
