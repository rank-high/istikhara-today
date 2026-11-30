/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CtaBand from "./CtaBand";
import ServiceGallery from "./ServiceGallery";
import { contactSlug, servicePages, site } from "@/lib/content";

// "Our Services" list from the WordPress home page (English + Urdu)
const services: [string, string][] = [
  ["Online istikhara", "آن لائن استخارہ"],
  ["Marriage istikhara", "شادی کے لئیے استخارہ"],
  ["Job istikhara", "نوکری استخارہ"],
  ["Divorce istikhara", "طلاق کے مسائل کے لئیے استخارہ"],
  ["Istikhara for court issues", "عدالت کے مسئلے کے لئے استخارہ"],
  ["Istikhara for love marriage", "پسند کی شادی کے لئے استخارہ"],
  ["Istikhara for treatment", "علاج کے لئے استخارہ"],
  ["Istikhara to get rid of an enemy", "استخارہ دشمن سے چھٹکارا حاصل کرنے کے لئے"],
  ["Istikhara to pass an examination", "استخارہ امتحان پاس کرنے کے لئے"],
  ["Family problems istikhara", "خاندانی مسائل استخارہ"],
  ["Istikhara to find lost things", "کھوئی ہوئی چیزیں حاصل کرنے کے لئے استخارہ"],
  ["Istikhara for business issues", "کاروباری امور کے لئے استخارہ"],
];

const AUDIO = "/uploads/2021/04/Istikhara-Dua.mp3?v=2";

export default function HomeSections({ article }: { article: string }) {
  const [before, after = ""] = article.split("<!--audio-->");
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <img className="bismillah" src="/uploads/2021/05/bismillah-1.svg" alt="Bismillah ir-Rahman ir-Raheem" width={360} height={90} />
          <p className="eyebrow">Get our best online</p>
          <h1>Istikhara Service</h1>
          <p className="hero-lead">
            When you are in trouble or facing a lot of difficulties, do istikhara. We are here to help you and suggest the
            best solution, for clients across the UK, USA and Canada.
          </p>
          <div className="cta-row">
            <a className="btn" href={site.callHref}>Contact NOW!</a>
            <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
          </div>
        </div>
      </section>

      <section className="verse">
        <div className="container">
          <p className="verse-ar" lang="ar" dir="rtl">یُلْقِی الرُّوْحَ مِنْ اَمْرِہٖ عَلٰی مَنْ یَّشَآءُ مِنْ عِبَادِہٖ لِیُنْذِرَ یَوْمَ التَّلَاقِ</p>
          <p className="urdu" lang="ur" dir="rtl">اللہ اپنا بھید اپنے نیک بندوں کو عطا کرتا ہے</p>
          <p className="verse-en">He instills the Spirit in whomever He wills from among His servants so that He may warn.</p>
          <p className="urdu" lang="ur" dir="rtl">وہ القا کرتا ہے روح کو اپنے امر میں سے جس پر چاہتا ہے اپنے بندوں میں سے تا کہ وہ خبردار کر دے</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ServiceGallery />
        </div>
      </section>

      <section className="section alt" id="ourservices">
        <div className="container">
          <h2 className="band-title">Our Services</h2>
          <ul className="svc-list">
            {services.map(([en, ur]) => (
              <li key={en}>
                <strong>{en}</strong>
                <span className="urdu" lang="ur" dir="rtl">{ur}</span>
              </li>
            ))}
          </ul>
          <div className="svc-cards">
            {servicePages.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`} className="svc-card">
                <span>{p.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
            <Link href={`/${contactSlug}/`} className="svc-card svc-card-alt">
              <span>Ask for your istikhara</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prose prose-home">
          <div dangerouslySetInnerHTML={{ __html: before }} />
          {after && (
            <>
              <audio className="dua-audio" controls preload="none" src={AUDIO}>
                <a href={AUDIO}>Download the Istikhara Dua (MP3)</a>
              </audio>
              <div dangerouslySetInnerHTML={{ __html: after }} />
            </>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
