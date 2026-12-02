/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import ServiceGallery from "./ServiceGallery";
import { servicePages, site } from "@/lib/content";

export const homeFaqs: [string, string][] = [
  ["What is online istikhara?", "Guidance by phone or WhatsApp for someone who wants to seek Allah's direction on a decision. We encourage you to pray your own istikhara too."],
  ["Do I have to see a dream?", "No. The hadith of istikhara does not mention a dream."],
  ["Which matters can I ask about?", "Marriage, family, work, business, study and other permissible decisions."],
  ["Is this medical advice?", "No. It is religious guidance and does not replace a doctor."],
  ["Can I contact you from abroad?", "Yes. Send a WhatsApp message with your country and a suitable time."],
  ["Are results guaranteed?", "No. Outcomes are from Allah, and we do not promise them."],
];

export default function HomeSections() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <img className="bismillah" src="/uploads/2021/05/bismillah-1.svg" alt="Bismillah ir-Rahman ir-Raheem" width={360} height={90} />
          <h1>Online Istikhara and Islamic Guidance</h1>
          <p className="urdu hero-urdu" lang="ur" dir="rtl">آن لائن استخارہ اور اسلامی رہنمائی</p>
          <p className="hero-lead">
            Facing a decision or a difficulty? Get religious advice about istikhara and dua by phone or WhatsApp, for
            Muslims in Pakistan and abroad.
          </p>
          <div className="cta-row">
            <a className="btn" href={site.callHref}>Call Now</a>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
          </div>
          <ul className="trust">
            <li>Urdu, Roman Urdu and English</li>
            <li>Phone and WhatsApp</li>
            <li>Quran and Sunnah sources</li>
            <li>No guaranteed outcomes</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container prose prose-home">
          <h2>How it works</h2>
          <ol>
            <li><strong>Contact us</strong> on WhatsApp or by phone.</li>
            <li><strong>Share your matter</strong> in Urdu, Roman Urdu or English.</li>
            <li><strong>Receive guidance</strong>, duas and next steps.</li>
          </ol>
          <h2>What is istikhara?</h2>
          <p>
            Istikhara means asking Allah for what is good. It is two rakats of voluntary prayer followed by a dua that the
            Prophet ﷺ taught his companions. It is not fortune telling. Read{" "}
            <Link href="/salat-al-istikhara/">how to pray Salat al-Istikhara step by step</Link>.
          </p>
        </div>
      </section>

      <section className="section alt" id="ourservices">
        <div className="container">
          <h2 className="band-title">Our Services</h2>
          <div className="svc-cards">
            {servicePages.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`} className="svc-card">
                <span>{p.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ServiceGallery />
        </div>
      </section>

      <section className="section alt">
        <div className="container prose prose-home">
          <h2>Why contact us</h2>
          <ul>
            <li>Advice that refers to the Quran and Sunnah.</li>
            <li>No guarantees, no fear tactics and no decisions made for you.</li>
            <li>Contact by phone or WhatsApp.</li>
          </ul>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
