import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `Page Not Found | ${site.brand}` },
  description: "The page you are looking for could not be found. Explore our istikhara guides, services, or contact us.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <section className="pg-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">404</span>
          </nav>
          <h1>Page Not Found</h1>
          <p className="pg-urdu urdu" lang="ur" dir="rtl">یہ صفحہ موجود نہیں ہے</p>
        </div>
      </section>

      <div className="container" style={{ paddingBlock: "3rem" }}>
        <div className="prose" style={{ maxWidth: "46rem" }}>
          <p>
            The link you followed may have moved or been mistyped. You can return to the homepage or choose one of our
            main guides and services below.
          </p>
          <div className="cta-row" style={{ marginBlock: "1.5rem" }}>
            <Link className="btn btn-maroon" href="/">Go to Homepage</Link>
            <Link className="btn btn-gold" href="/online-istikhara/">Online Istikhara</Link>
            <Link className="btn btn-wa" href="/salat-al-istikhara/">How to Pray Istikhara</Link>
          </div>
          <h2>Helpful pages</h2>
          <ul>
            <li><Link href="/guides/">All Istikhara &amp; Dua Guides</Link></li>
            <li><Link href="/istikhara-for-marriage/">Istikhara for Marriage &amp; Rishta</Link></li>
            <li><Link href="/istikhara-for-business-career/">Business &amp; Career Istikhara</Link></li>
            <li><Link href="/contact/">Contact Us (Pakistan &amp; UK)</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}
