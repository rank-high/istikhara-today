/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CloseMenuOnNavigate from "./CloseMenuOnNavigate";
import Icon, { serviceIcon } from "./Icons";
import { categories } from "@/content/guides";
import { contactSlug, servicePages, serviceSummary, site } from "@/lib/content";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <img src={site.logoSmall} alt="" aria-hidden="true" width={44} height={44} fetchPriority="high" />
          <span>Istikhara Today</span>
        </Link>
        <CloseMenuOnNavigate />
        <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Toggle menu" />
        <label htmlFor="nav-toggle" className="burger" aria-hidden="true"><i /><i /><i /></label>
        <nav aria-label="Main" className="nav-wrap">
          <ul className="nav">
            <li><Link href="/">Home</Link></li>
            <li className="has-sub">
              <span tabIndex={0}>Services</span>
              <ul className="sub sub-wide">
                {servicePages.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}/`} className="sub-link">
                      <span className="sub-icon"><Icon name={serviceIcon[p.slug] ?? "prayer"} /></span>
                      <span className="sub-text">
                        <b>{p.label}</b>
                        <small>{serviceSummary[p.slug]}</small>
                      </span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li><Link href="/salat-al-istikhara/">How to Pray</Link></li>
            <li className="has-sub">
              <Link href="/guides/">Blog</Link>
              <ul className="sub">
                <li><Link href="/guides/">All Blog Posts</Link></li>
                {categories.map((c) => (
                  <li key={c.slug}><Link href={`/guides/${c.slug}/`}>{c.label}</Link></li>
                ))}
              </ul>
            </li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/about/">About</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact</Link></li>
            <li className="nav-cta"><a className="btn btn-wa" href={site.whatsappHref}>WhatsApp PK</a></li>
            <li className="nav-cta"><a className="btn btn-gold" href={site.whatsappUkHref}>WhatsApp UK</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
