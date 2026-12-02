/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Icon from "./Icons";
import { whatsappFor } from "@/lib/content";

type Card = { icon?: string; img?: string; alt?: string; en: string; ur: string; textEn: string; textUr: string; href: string; topic: string };

const cards: Card[] = [
  {
    img: "/uploads/2021/07/LOVE-MARRIAGE-01.webp?v=3", alt: "Istikhara guidance for a love marriage decision",
    en: "Love Marriage", ur: "پسند کی شادی",
    textEn: "Thinking of marrying someone you chose? Learn how to pray istikhara, involve your family with respect and weigh the decision calmly.",
    textUr: "اگر آپ اپنی پسند سے شادی کا سوچ رہے ہیں تو استخارہ کا طریقہ سیکھیں، گھر والوں کو عزت کے ساتھ شامل کریں اور سکون سے فیصلہ کریں۔",
    href: "/istikhara-for-love-marriage/", topic: "Istikhara for love marriage",
  },
  {
    img: "/uploads/2021/07/istikhara-home-problems-01.webp?v=3", alt: "Islamic guidance for married life",
    en: "Married Life", ur: "ازدواجی زندگی",
    textEn: "Every marriage needs patience and good communication. Receive duas, Islamic advice and practical points for calmer conversations at home.",
    textUr: "ہر رشتے کو صبر اور اچھی بات چیت چاہیے۔ گھر میں سکون کے لیے دعائیں، اسلامی نصیحت اور عملی نکات حاصل کریں۔",
    href: "/marriage-guidance/", topic: "marriage guidance",
  },
  {
    img: "/uploads/2021/07/family-problems-01.webp?v=3", alt: "Islamic guidance for family disagreements",
    en: "Family Matters", ur: "خاندانی معاملات",
    textEn: "Disagreements with parents, siblings or in-laws can be heavy. Learn Islamic steps for reconciliation, fair dealing and keeping family ties.",
    textUr: "والدین، بہن بھائیوں یا سسرال کے اختلافات مشکل ہوتے ہیں۔ صلح، انصاف اور صلہ رحمی کے اسلامی اصول سمجھیں۔",
    href: "/family-disputes/", topic: "family matters",
  },
  {
    img: "/uploads/2021/07/istikhara-for-job-01.webp?v=4", alt: "Istikhara guidance for job and business decisions",
    en: "Job and Business", ur: "نوکری اور کاروبار",
    textEn: "Choosing a job, partnership or new venture? Pray istikhara, gather the facts, ask experienced people and then decide with trust in Allah.",
    textUr: "نوکری، شراکت یا نئے کاروبار کا فیصلہ ہے؟ استخارہ کریں، حقائق جمع کریں، تجربہ کار لوگوں سے مشورہ لیں اور اللہ پر بھروسہ کر کے فیصلہ کریں۔",
    href: "/istikhara-for-business-career/", topic: "job and business decisions",
  },
];

const cards2: Card[] = [
  {
    img: "/uploads/2021/07/istikharatoday.com.webp?v=3", alt: "Online istikhara guidance by phone or WhatsApp",
    en: "Online Istikhara", ur: "آن لائن استخارہ",
    textEn: "Cannot meet in person? Ask for religious guidance by phone or WhatsApp, from Pakistan or abroad, in Urdu, Roman Urdu or English.",
    textUr: "روبرو ملاقات ممکن نہیں؟ پاکستان یا بیرونِ ملک سے فون یا واٹس ایپ پر اردو، رومن اردو یا انگریزی میں دینی رہنمائی حاصل کریں۔",
    href: "/online-istikhara/", topic: "online istikhara",
  },
  {
    img: "/uploads/2021/07/quran-and-dua.webp", alt: "Quran and dua guidance",
    en: "Quran and Dua", ur: "قرآن اور دعا",
    textEn: "Learn what to recite, understand its meaning and build a simple daily routine of authentic duas from the Quran and Sunnah.",
    textUr: "قرآن و سنت کی مستند دعائیں سیکھیں، ان کا مطلب سمجھیں اور روزانہ کا آسان معمول بنائیں۔",
    href: "/quran-and-dua-guidance/", topic: "Quran and dua guidance",
  },
  {
    img: "/uploads/2021/06/salat-al-Istikhara.webp", alt: "How to pray Salat al-Istikhara",
    en: "How to Pray Istikhara", ur: "استخارہ کا طریقہ",
    textEn: "Two rakats of voluntary prayer and the dua the Prophet taught. Follow the step-by-step guide with the Arabic text and meaning.",
    textUr: "دو رکعت نفل اور نبی کریم ﷺ کی سکھائی ہوئی دعا۔ عربی متن اور ترجمے کے ساتھ مرحلہ وار طریقہ پڑھیں۔",
    href: "/salat-al-istikhara/", topic: "how to pray istikhara",
  },
];

const cards3: Card[] = [
  {
    icon: "heart", en: "Health Worries", ur: "صحت کی فکر",
    textEn: "Illness tests our patience. Turn to Allah with authentic duas and sabr, and always see a qualified doctor. Our guidance never replaces medical care.",
    textUr: "بیماری صبر کا امتحان ہوتی ہے۔ مستند دعاؤں اور صبر کے ساتھ اللہ سے رجوع کریں، اور ہمیشہ مستند معالج سے بھی رجوع کریں۔ ہماری رہنمائی علاج کا متبادل نہیں۔",
    href: "/islamic-consultation/", topic: "health worries (dua and sabr, not medical advice)",
  },
  {
    icon: "chat", en: "Feeling Low", ur: "اداسی اور پریشانی",
    textEn: "When your heart feels heavy, dua, dhikr and talking to a trusted person can bring comfort. If sadness lasts, please speak to a doctor or counsellor too.",
    textUr: "جب دل بوجھل ہو تو دعا، ذکر اور کسی قابلِ اعتماد شخص سے بات سکون دے سکتی ہے۔ اگر کیفیت طویل ہو تو معالج یا کاؤنسلر سے بھی ملیں۔",
    href: "/islamic-consultation/", topic: "feeling low (dua and support, not medical advice)",
  },
  {
    icon: "home", en: "Marriage Separation", ur: "ازدواجی علیحدگی",
    textEn: "Thinking about separation or divorce is painful. Learn Islamic principles on patience, fairness and reconciliation, and seek qualified legal advice for legal matters.",
    textUr: "علیحدگی یا طلاق کا سوچنا تکلیف دہ ہوتا ہے۔ صبر، انصاف اور صلح کے اسلامی اصول سمجھیں، اور قانونی معاملات میں مستند قانونی مشورہ لیں۔",
    href: "/marriage-guidance/", topic: "marriage difficulties and reconciliation",
  },
  {
    icon: "shield", en: "Protection Duas", ur: "حفاظت کی دعائیں",
    textEn: "Seek Allah's protection with authentic morning and evening adhkar, Ayat al-Kursi and the last verses of Surah al-Baqarah, with their sources.",
    textUr: "صبح و شام کے مستند اذکار، آیت الکرسی اور سورۃ البقرہ کی آخری آیات کے ذریعے اللہ سے حفاظت مانگیں، حوالوں کے ساتھ۔",
    href: "/wazaif-and-duas/", topic: "protection duas from the Quran and Sunnah",
  },
];

function Grid({ items, three }: { items: Card[]; three?: boolean }) {
  return (
    <div className={`scard-grid${three ? " scard-grid-3" : ""}`}>
      {items.map((c, i) => (
        <article key={c.href} className={`scard${i % 2 ? " scard-dark" : ""}`}>
          <Link href={c.href} className="scard-img" aria-hidden={c.img ? undefined : true} tabIndex={c.img ? undefined : -1}>
            {c.img ? <img src={c.img} alt={c.alt ?? ""} width={600} height={400} loading="lazy" decoding="async" /> : <span className="scard-icon"><Icon name={c.icon ?? "prayer"} /></span>}
          </Link>
          <h3>
            <Link href={c.href}>{c.en}</Link>
            <span className="urdu" lang="ur" dir="rtl">{c.ur}</span>
          </h3>
          <p>{c.textEn}</p>
          <p className="urdu scard-ur" lang="ur" dir="rtl">{c.textUr}</p>
          <a className="btn scard-btn" href={whatsappFor(c.topic)}><Icon name="chat" /> WhatsApp now</a>
        </article>
      ))}
    </div>
  );
}

export default function ServiceCards() {
  return (
    <section className="section alt" id="guidance">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow-dark">Guidance for your decisions</p>
          <h2>Popular topics</h2>
          <p className="urdu" lang="ur" dir="rtl">آپ کے فیصلوں کے لیے رہنمائی</p>
        </div>
        <Grid items={cards} />
        <Grid items={cards2} three />
        <Grid items={cards3} />
        <p className="guides-all"><Link className="btn btn-maroon" href="/online-istikhara/">See all services</Link></p>
      </div>
    </section>
  );
}
