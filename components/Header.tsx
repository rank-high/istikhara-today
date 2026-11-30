/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CloseMenuOnNavigate from "./CloseMenuOnNavigate";
import { contactSlug, servicePages, site } from "@/lib/content";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span lang="ur" dir="rtl" className="urdu">{site.taglineUrdu}</span>
          <a href={site.callHref}>Contact for Istikhara</a>
        </div>
      </div>
      <div className="container header-inner">
        <Link href="/" className="brand">
          <img src={site.logo} alt="" width={52} height={52} />
          <span>
            Istikhara<small>{site.name}</small>
          </span>
        </Link>
        <CloseMenuOnNavigate />
        <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Toggle menu" />
        <label htmlFor="nav-toggle" className="burger" aria-hidden="true">☰</label>
        <nav aria-label="Main" className="nav-wrap">
          <ul className="nav">
            <li><Link href="/">Home</Link></li>
            <li className="has-sub">
              <span tabIndex={0}>Services</span>
              <ul className="sub sub-wide">
                {servicePages.map((p) => (
                  <li key={p.slug}><Link href={`/${p.slug}/`}>{p.label}</Link></li>
                ))}
              </ul>
            </li>
            <li><Link href="/salat-al-istikhara/">Guide</Link></li>
            <li><Link href="/faq/">FAQ</Link></li>
            <li><Link href="/about/">About</Link></li>
            <li><Link href={`/${contactSlug}/`}>Contact Us</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
