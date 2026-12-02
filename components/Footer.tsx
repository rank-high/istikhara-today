/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Icon from "./Icons";
import QuickContactForm from "./QuickContactForm";
import { contactSlug, servicePages, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="f-disclaimer-bar">
        <div className="f-disclaimer">
          <strong>Disclaimer</strong>
          <p>
            We respect all religious beliefs and practices and share general religious knowledge only. We make no claims
            about any outcome, and the views we mention are not endorsements. Please use your own informed judgment, and
            consult qualified religious leaders on matters of faith and qualified professionals on medical, mental health,
            legal or financial matters. All payments are final: see our <Link href="/refund-policy/">refund policy</Link>.{" "}
            <Link href="/disclaimer/">Read the full disclaimer</Link>
          </p>
        </div>
      </div>

      <div className="container f-grid">
        <div className="f-brand">
          <img src={site.logo} alt="istikharatoday.com logo" width={72} height={72} loading="lazy" />
          <p className="f-name">Istikhara Today</p>
          <p className="f-about">Religious guidance by phone and WhatsApp, with no guaranteed outcomes.</p>
          <p className="urdu f-urdu" lang="ur" dir="rtl">{site.taglineUrdu}</p>
          <h2>Contact</h2>
          <ul className="f-contact">
            <li><Icon name="phone" /> <a href={site.callHref}>{site.phone}</a></li>
            <li><Icon name="chat" /> <a href={site.whatsappHref}>Message on WhatsApp</a></li>
            <li><Icon name="globe" /> Pakistan, serving Muslims worldwide</li>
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
            <li><Link href="/guides/">Guides</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
            <li><Link href="/terms/">Terms of Use</Link></li>
            <li><Link href="/refund-policy/">Refund Policy</Link></li>
            <li><Link href="/disclaimer/">Disclaimer</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact Us</Link></li>
          </ul>
        </nav>
        <div className="f-form">
          <h2>Send us a message</h2>
          <QuickContactForm number="923200455167" />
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
