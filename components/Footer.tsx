/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { contactSlug, servicePages, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container f-grid">
        <div className="f-brand">
          <img src={site.logo} alt="istikharatoday.com logo" width={96} height={96} loading="lazy" />
          <p className="urdu f-urdu" lang="ur" dir="rtl">{site.expertTitleUrdu}</p>
          <p className="urdu f-urdu" lang="ur" dir="rtl">{site.expertUrdu}</p>
          <p className="f-name">{site.expert}</p>
        </div>
        <nav aria-label="Services">
          <h2>Our Services</h2>
          <ul>
            {servicePages.map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}/`}>{p.title}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <h2>Quick Links</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about-us/">About Us</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact Us</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>Pakistan</li>
            <li><Link href={`/${contactSlug}/`}>Contact form &amp; details</Link></li>
            <li><a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="f-bottom">
        <div className="container">
          <p>Copyright © {new Date().getFullYear()} istikharatoday.com</p>
        </div>
      </div>
    </footer>
  );
}
