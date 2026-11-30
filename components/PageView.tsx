import Link from "next/link";
import CtaBand from "./CtaBand";
import ServiceGallery from "./ServiceGallery";
import { servicePages, site, type Page } from "@/lib/content";

export default function PageView({ page }: { page: Page }) {
  const isService = servicePages.some((p) => p.slug === page.slug);
  return (
    <>
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            {isService && <><span>Services</span> <span aria-hidden="true">/</span> </>}
            <span aria-current="page">{page.title}</span>
          </nav>
          <h1>{page.title}</h1>
        </div>
      </section>

      <div className="container pg-layout">
        <article className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />
        <aside className="pg-aside">
          <div className="pg-card pg-help">
            <h2>Need istikhara now?</h2>
            <p>Speak to {site.expert} directly for guidance.</p>
            <a className="btn" href={site.callHref}>Call Now</a>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
          </div>
          <div className="pg-card">
            <h2>Our services</h2>
            <ul className="pg-links">
              {servicePages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}/`} aria-current={p.slug === page.slug ? "page" : undefined}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="section alt">
        <div className="container">
          <ServiceGallery />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
