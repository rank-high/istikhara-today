/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { contactSlug, servicePages, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container f-grid">
        <div className="f-brand">
          <img src={site.logo} alt="istikharatoday.com logo" width={72} height={72} loading="lazy" />
          <p className="f-name">Istikhara Today</p>
          <p className="f-about">Religious guidance by phone and WhatsApp, with no guaranteed outcomes.</p>
          <p className="urdu f-urdu" lang="ur" dir="rtl">{site.taglineUrdu}</p>
        </div>
        <nav aria-label="Services">
          <h2>Our Services</h2>
          <ul>
            {servicePages.map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}/`}>{p.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <h2>Quick Links</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about/">About Us</Link></li>
            <li><Link href="/how-it-works/">How It Works</Link></li>
            <li><Link href="/salat-al-istikhara/">How to Pray Istikhara</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Use</Link></li>
            <li><Link href="/disclaimer/">Disclaimer</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact Us</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>Pakistan</li>
            <li><a href={site.callHref}>{site.phone}</a></li>
            <li><a href={site.whatsappHref}>WhatsApp</a></li>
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
