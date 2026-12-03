/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import PageBody from "./PageBody";
import Icon from "./Icons";
import GuideCard from "./GuideCard";
import IstikharaForm from "./IstikharaForm";
import { guidesFor, popularGuides } from "@/content/guides";
import { getPage, servicePages, site, whatsappFor, whatsappUkFor, type Page } from "@/lib/content";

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
  if (page.slug === "about") {
    graph.push(
      { "@type": "AboutPage", name: page.h1, description: page.description, url, mainEntity: { "@id": `${site.url}/#org` } },
      {
        "@type": "Person",
        "@id": `${site.url}/about/#scholar`,
        name: site.scholar,
        jobTitle: "Islamic Scholar",
        url: `${site.url}/about/#scholar`,
        worksFor: { "@id": `${site.url}/#org` },
        knowsAbout: ["Salat al-Istikhara", "Islamic Consultation", "Marriage Guidance", "Quran and Sunnah Duas"],
      },
    );
  }
  if (page.slug === "contact") {
    graph.push({ "@type": "ContactPage", name: page.h1, description: page.description, url, mainEntity: { "@id": `${site.url}/#org` } });
  }
  if (page.faqs) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return { "@graph": graph };
}

const FORM_TOPIC_BY_SLUG: Record<string, string> = {
  "online-istikhara": "Online Istikhara (General Decision)",
  "istikhara-for-marriage": "Marriage / Rishta Proposal",
  "istikhara-for-love-marriage": "Love Marriage (Pasand ki Shadi)",
  "istikhara-for-business-career": "Business, Job or Career",
  contact: "Online Istikhara (General Decision)",
};

export default function PageView({ page }: { page: Page }) {
  const related = (page.related ?? []).map(getPage).filter((p): p is Page => Boolean(p));
  const formTopic = FORM_TOPIC_BY_SLUG[page.slug];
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
            <img src={page.image.src} alt={page.image.alt} width={page.image.size} height={page.image.size} fetchPriority="high" decoding="async" />
          )}
          <PageBody html={page.body} path={`/${page.slug}/`} />
          {formTopic && (
            <section className="ist-card ist-card-inline" id="istikhara-form" aria-label="Online Istikhara Form">
              <h2>Submit Your Istikhara Request via WhatsApp</h2>
              <p>Complete this short form to open WhatsApp with your details ready to send to {site.scholar}.</p>
              <IstikharaForm defaultTopic={formTopic} compact />
            </section>
          )}
          {page.kind === "service" && (
            <div className="inline-cta">
              <div>
                <h2>Need guidance on {page.label.toLowerCase()}?</h2>
                <p>Message us in Urdu, Roman Urdu or English. Ask about timing and any fee before you start.</p>
              </div>
              <div className="cta-row">
                <a className="btn btn-wa" href={whatsappFor(page.label)}>WhatsApp PK</a>
                <a className="btn btn-gold" href={whatsappUkFor(page.label)}>WhatsApp UK</a>
                <a className="btn btn-outline" href={site.callHref}><Icon name="phone" /> Call PK</a>
                <a className="btn btn-outline" href={site.callUkHref}><Icon name="phone" /> Call UK</a>
              </div>
            </div>
          )}
          {page.faqs && <Faq items={page.faqs} />}
          {page.kind === "service" && (
            <div className="inline-cta inline-cta-soft">
              <div>
                <h2>Still unsure?</h2>
                <p>Learn how to pray istikhara yourself first, or talk your matter through with us.</p>
              </div>
              <div className="cta-row">
                <Link className="btn btn-maroon" href="/salat-al-istikhara/">How to pray istikhara</Link>
                <a className="btn btn-wa" href={whatsappFor(page.label)}>Ask on WhatsApp</a>
              </div>
            </div>
          )}
          {guidesFor(page.slug).length > 0 && (
            <>
              <h2>Guides on this topic</h2>
              <div className="guide-grid">{guidesFor(page.slug).slice(0, 4).map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
            </>
          )}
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
            <p>Message or call {site.scholar} about your matter.</p>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp PK</a>
            <a className="btn btn-gold" href={site.whatsappUkHref}>WhatsApp UK</a>
            <a className="btn btn-outline" href={site.callHref}><Icon name="phone" /> Call PK</a>
            <a className="btn btn-outline" href={site.callUkHref}><Icon name="phone" /> Call UK</a>
          </div>
          <div className="pg-card">
            <h2>Popular guides</h2>
            <ul className="pg-links">
              {popularGuides().map((g) => (
                <li key={g.slug}><Link href={`/guides/${g.slug}/`}>{g.h1}</Link></li>
              ))}
            </ul>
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
