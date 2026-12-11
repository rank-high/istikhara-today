/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CtaBand from "./CtaBand";
import Faq from "./Faq";
import Icon, { serviceIcon } from "./Icons";
import GuideCard from "./GuideCard";
import ServiceGallery from "./ServiceGallery";
import Reviews from "./Reviews";
import IstikharaForm from "./IstikharaForm";
import { guides } from "@/content/guides";
import { featuredSlugs, getPage, servicePages, serviceSummary, site, type Page } from "@/lib/content";

export const homeFaqs: [string, string][] = [
  ["What is online istikhara?", "Guidance by phone or WhatsApp for someone who wants to seek Allah's direction on a decision. We encourage you to pray your own istikhara too."],
  ["Do I have to see a dream?", "No. The hadith of istikhara does not mention a dream."],
  ["Which matters can I ask about?", "Marriage, family, work, business, study and other permissible decisions."],
  ["Is this medical advice?", "No. It is religious guidance and does not replace a doctor."],
  ["Can I contact you from abroad?", "Yes. Send a WhatsApp message with your country and a suitable time."],
  ["Are results guaranteed?", "No. Outcomes are from Allah, and we do not promise them."],
];

const steps = [
  ["Message or call us", "Use WhatsApp or phone. Ask about timing and any fee before you start."],
  ["Share your matter", "Explain your decision in Urdu, Roman Urdu or English. Share only what is needed."],
  ["Receive guidance", "We reply with duas, Islamic advice and practical points to think about."],
];

const reasons = [
  ["book", "Sources you can check", "We cite the Quran and Sunnah, and link to the references."],
  ["shield", "No guarantees, no fear", "We never promise outcomes, predict the future or decide for you."],
  ["globe", "From anywhere", "Pakistan, the UK, the Gulf, North America: reach us by phone or WhatsApp."],
];

// Outlined question cards (Urdu first), each leading to the matching page.
const questions: { ur: string; en: string; href: string }[] = [
  { ur: "شادی کا فیصلہ کرنے سے پہلے استخارہ کیسے کریں؟", en: "How do I pray istikhara before a marriage decision?", href: "/istikhara-for-marriage/" },
  { ur: "نوکری یا کاروبار کے فیصلے سے پہلے اللہ سے خیر مانگیں۔", en: "Seek Allah's guidance before a job or business choice.", href: "/istikhara-for-business-career/" },
  { ur: "گھر اور خاندان کے معاملات میں صبر، دعا اور مشورہ۔", en: "Patience, dua and consultation in family matters.", href: "/family-disputes/" },
];

function TopicCard({ page }: { page: Page }) {
  return (
    <Link href={`/${page.slug}/`} className="topic topic-big">
      <span className="topic-icon"><Icon name={serviceIcon[page.slug] ?? "prayer"} /></span>
      <span className="topic-title">{page.label}</span>
      <span className="topic-text">{serviceSummary[page.slug]}</span>
      <span className="topic-more">Read more <Icon name="arrow" /></span>
    </Link>
  );
}

export default function HomeSections() {
  const featured = featuredSlugs.map(getPage).filter((p): p is Page => Boolean(p));
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Pakistan, UK &amp; Worldwide · Quran &amp; Sunnah</p>
            <h1>Online Istikhara &amp; Islamic Guidance</h1>
            <p className="hero-scholar">Scholar {site.scholar}</p>
            <p className="hero-lead">
              Learn how to pray Salat al-Istikhara, then consult Scholar {site.scholar} for calm religious guidance on marriage,
              family, business and career decisions. Available by phone or WhatsApp from Lahore (Pakistan), Manchester (UK) and worldwide in English, Urdu or Roman Urdu.
            </p>
            <div className="hero-cta-grid">
              <a className="btn btn-wa btn-lg" href={site.whatsappHref}><Icon name="chat" /> WhatsApp PK</a>
              <a className="btn btn-gold btn-lg" href={site.whatsappUkHref}><Icon name="chat" /> WhatsApp UK</a>
              <a className="btn btn-outline btn-lg" href={site.callHref}><Icon name="phone" /> Call PK</a>
              <a className="btn btn-outline btn-lg" href={site.callUkHref}><Icon name="phone" /> Call UK</a>
            </div>
            <ul className="trust">
              <li>Scholar {site.scholar}</li>
              <li>Urdu, Roman Urdu and English</li>
              <li>Quran and Sunnah sources</li>
              <li>No guaranteed outcomes</li>
            </ul>
          </div>
          <aside className="hero-card" aria-label="The istikhara dua">
            <img className="bismillah" src="/uploads/2021/05/bismillah-1.svg" alt="Bismillah ir-Rahman ir-Raheem" width={280} height={70} />
            <p className="hero-card-ar" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ</p>
            <p className="hero-card-en">&ldquo;O Allah, I ask You for what is good by Your knowledge, and for ability by Your power.&rdquo;</p>
            <p className="hero-card-ref">From the istikhara dua, Sahih al-Bukhari 1162</p>
            <Link className="btn btn-gold" href="/salat-al-istikhara/">Learn how to pray istikhara</Link>
          </aside>
        </div>
      </section>

      <section className="section pull-up">
        <div className="container">
          <div className="topic-grid topic-grid-4">
            {featured.map((p) => <TopicCard key={p.slug} page={p} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-dark">Simple process</p>
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="step-no">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-split alt">
        <div className="container split">
          <div>
            <p className="eyebrow eyebrow-dark">The basics</p>
            <h2>What is istikhara?</h2>
            <p>
              Istikhara means asking Allah for what is good. It is two rakats of voluntary prayer followed by a dua that the
              Prophet ﷺ taught his companions. It is not fortune telling, and it does not reveal the unseen.
            </p>
            <p>You do not need a dream for it to count. Pray, gather facts, ask wise people and then decide.</p>
            <Link className="btn btn-maroon" href="/salat-al-istikhara/">Step-by-step guide</Link>
          </div>
          <ul className="check-list">
            <li>Make wudu and pray two voluntary rakats</li>
            <li>Recite the istikhara dua and name your matter</li>
            <li>Consult people who know the situation</li>
            <li>Choose the option that becomes clear, and trust Allah</li>
          </ul>
        </div>
      </section>

      {/* Our Services: dark band with image and service list, then outlined question cards */}
      <section className="section section-dark services" id="ourservices">
        <div className="container">
          <h2 className="line-title">Our Services</h2>
          <div className="svc-split">
            <figure className="svc-photo">
              <img src="/uploads/2021/07/quran-and-dua.webp" alt="Hand holding the Quran" width={700} height={700} loading="lazy" decoding="async" />
            </figure>
            <div className="svc-panel">
              <h3>Online istikhara and Islamic guidance</h3>
              <p>
                Religious advice by phone and WhatsApp on marriage, family, work and daily life. We share duas and
                practical points, and we never promise an outcome.
              </p>
              <ul className="svc-rows">
                {servicePages.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}/`}>
                      <span className="svc-row-icon"><Icon name={serviceIcon[p.slug] ?? "prayer"} /></span>
                      <span className="svc-row-title">{p.label}</span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="q-cards">
            {questions.map((q) => (
              <Link key={q.href} href={q.href} className="q-card">
                <span className="urdu" lang="ur" dir="rtl">{q.ur}</span>
                <span className="q-en">{q.en}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-dark">Why Istikhara Today</p>
            <h2>Clear, honest and respectful</h2>
          </div>
          <div className="reasons">
            {reasons.map(([icon, t, d]) => (
              <div key={t} className="reason">
                <span className="topic-icon"><Icon name={icon} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <h2 className="line-title">Our Featured Services</h2>
          <ServiceGallery />
        </div>
      </section>

      <section className="section section-cream" id="istikhara-form">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-dark">Direct WhatsApp Request</p>
            <h2>Online Istikhara Form</h2>
            <p>Fill in your details below and submit straight to our Pakistan or UK WhatsApp office.</p>
          </div>
          <div className="ist-card">
            <IstikharaForm />
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow-dark">Learn</p>
            <h2>Istikhara guides</h2>
            <p>Short, sourced answers to common questions.</p>
          </div>
          <div className="guide-grid">
            {["what-is-istikhara", "how-istikhara-dua-word-by-word", "do-you-need-a-dream-after-istikhara"].map((s) => guides.find((g) => g.slug === s)).filter((g): g is (typeof guides)[number] => Boolean(g)).map((g) => <GuideCard key={g.slug} guide={g} />)}
          </div>
          <p className="guides-all"><Link className="btn btn-maroon" href="/guides/">See all guides</Link></p>
        </div>
      </section>

      <section className="section alt">
        <div className="container faq-wrap">
          <Faq items={homeFaqs} />
          <p className="note">
            <strong>Disclaimer:</strong> We share general religious knowledge only and make no claims about any outcome. The
            views we mention are not endorsements. Please use your own informed judgment and consult qualified religious
            leaders or professionals. All payments are final (<Link href="/refund-policy/">refund policy</Link>).{" "}
            <Link href="/disclaimer/">Read the full disclaimer</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
