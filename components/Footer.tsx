/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Icon from "./Icons";
import QuickContactForm from "./QuickContactForm";
import { contactSlug, servicePages, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer" data-nosnippet>
      <div className="container f-grid">
        <div className="f-brand">
          <img src={site.logoSmall} alt="Istikhara Today logo" width={72} height={72} loading="lazy" />
          <p className="f-name">Istikhara Today</p>
          <p className="f-about">Islamic scholar: <strong>{site.scholar}</strong>. Religious guidance by phone and WhatsApp, with no guaranteed outcomes.</p>
          <h2>Contact &amp; Offices</h2>
          <ul className="f-contact">
            <li><Icon name="globe" /> <strong>{site.addressPk}</strong></li>
            <li><Icon name="phone" /> <a href={site.callHref}>Call PK: {site.phone}</a></li>
            <li><Icon name="chat" /> <a href={site.whatsappHref}>WhatsApp PK: {site.phone}</a></li>
            <li><Icon name="globe" /> <strong>{site.addressUk}</strong></li>
            <li><Icon name="phone" /> <a href={site.callUkHref}>Call UK: {site.phoneUk}</a></li>
            <li><Icon name="chat" /> <a href={site.whatsappUkHref}>WhatsApp UK: {site.phoneUk}</a></li>
          </ul>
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
            <li><Link href="/guides/">Blog &amp; Guides</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Use</Link></li>
            <li><Link href="/refund-policy/">Refund Policy</Link></li>
            <li><Link href="/disclaimer/">Disclaimer</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact Us</Link></li>
            <li><a href="/sitemap.xml">Sitemap</a></li>
          </ul>
        </nav>
        <div className="f-form">
          <h2>Send us a message</h2>
          <QuickContactForm pkNumber={site.phoneRaw} ukNumber={site.phoneUkRaw} />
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
