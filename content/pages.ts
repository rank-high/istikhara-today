// All page copy for the site. Each entry becomes one page at /<slug>/.

export type Page = {
  slug: string;
  kind: "service" | "info";
  label: string; // menu and link text
  h1: string;
  urdu?: string;
  title: string; // <title>
  description: string; // meta description
  image?: { src: string; alt: string; size: number };
  body: string;
  faqs?: [question: string, answer: string][];
  related?: string[];
};

const img = (path: string, alt: string, size = 600) => ({ src: `/uploads/2021/${path}`, alt, size });

const hadith =
  '<a href="https://sunnah.com/bukhari:1162" target="_blank" rel="noopener noreferrer">Sahih al-Bukhari 1162</a>';
const ayah = (ref: string) =>
  `<a href="https://quran.com/${ref.replace(":", "/")}" target="_blank" rel="noopener noreferrer">Quran ${ref}</a>`;

export const pages: Page[] = [
  /* ---------------------------------------------------------------- services */
  {
    slug: "online-istikhara",
    kind: "service",
    label: "Online Istikhara",
    h1: "Online Istikhara: Clear Guidance for Your Decision",
    urdu: "آن لائن استخارہ",
    title: "Online Istikhara Service for Your Decisions | Istikhara Today",
    description:
      "Online istikhara guidance for marriage, work, family and other decisions. Learn what istikhara is, what to send us and how to get started on WhatsApp.",
    image: img("07/istikharatoday.com.webp", "Online istikhara for home, marriage and job problems"),
    body: `
<p><strong>Online istikhara</strong> helps you seek Allah's guidance on a decision when you cannot meet a knowledgeable person face to face. You contact us by phone or WhatsApp, explain your matter, and receive guidance you can act on.</p>
<h2>What istikhara is and why the Prophet ﷺ taught it</h2>
<p>Istikhara means asking Allah for what is good. The Prophet ﷺ taught his companions to pray istikhara in their affairs just as he taught them a surah of the Quran: two units of voluntary prayer followed by a specific dua (${hadith}).</p>
<p>Istikhara is not fortune telling. It does not reveal the unseen. It is a request that Allah make the good path easy and turn you away from what would harm you.</p>
<h2>How our online istikhara works</h2>
<ol>
<li><strong>Contact us</strong> on WhatsApp or by phone and ask about timing and any fee before you start.</li>
<li><strong>Share your matter</strong> in your own words, in Urdu, Roman Urdu or English.</li>
<li><strong>Receive guidance</strong>, with duas to read and practical points to think about.</li>
</ol>
<p>The Sunnah is for you to pray istikhara yourself. We encourage you to do so, using our <a href="/salat-al-istikhara/">step-by-step Salat al-Istikhara guide</a>, while we advise you and make dua for you.</p>
<h2>Decisions people bring to us</h2>
<ul>
<li><a href="/istikhara-for-marriage/">Marriage and rishta proposals</a></li>
<li><a href="/istikhara-for-love-marriage/">Love marriage (pasand ki shadi)</a></li>
<li><a href="/istikhara-for-business-career/">Jobs, business, property and study abroad</a></li>
<li><a href="/family-disputes/">Family disagreements</a></li>
</ul>
<h2>What you need to send</h2>
<ul>
<li>Your first name and the question you need to decide.</li>
<li>A short background: who is involved and what has happened so far.</li>
<li>Any date by which you must decide.</li>
</ul>
<p>Share only what is needed. Never send bank details, passwords or identity documents.</p>
<h2>How the guidance is explained</h2>
<p>You do not need a dream for istikhara to count. We explain that the answer often shows through a settled heart, doors opening or closing, and honest advice from people you trust. The final decision stays with you.</p>`,
    faqs: [
      ["Is a dream required after istikhara?", "No. The hadith of istikhara does not mention a dream. Look for ease or difficulty in the matter and combine it with good advice."],
      ["Can someone else do istikhara for me?", "The Prophet ﷺ taught it to the person who has the decision to make, so pray it yourself. Others can advise you and make dua for you."],
      ["Can I repeat istikhara?", "Yes. You may repeat it if you still feel unsure. There is no fixed number of times in the hadith of istikhara."],
      ["Is online istikhara free?", "Ask us about any fee on WhatsApp before you start. Praying your own istikhara costs nothing."],
    ],
    related: ["salat-al-istikhara", "istikhara-for-marriage", "istikhara-for-business-career"],
  },
  {
    slug: "istikhara-for-marriage",
    kind: "service",
    label: "Istikhara for Marriage",
    h1: "Istikhara for Marriage and Rishta Proposals",
    urdu: "شادی کے لیے استخارہ",
    title: "Istikhara for Marriage and Rishta Decisions | Istikhara Today",
    description:
      "Deciding on a rishta? Learn how istikhara for marriage works, what details to share, how to weigh the outcome and what to do when family members disagree.",
    body: `
<p><strong>Istikhara for marriage</strong> (shadi ke liye istikhara) is for the moment when a proposal is on the table and you want Allah's guidance before saying yes or no.</p>
<h2>Why seek istikhara before nikah</h2>
<p>Marriage shapes your faith, your home and your children. The Quran describes it as a source of tranquillity, with love and mercy between husband and wife (${ayah("30:21")}). Istikhara asks Allah to bring you towards that.</p>
<h2>Details needed for a marriage istikhara</h2>
<ul>
<li>First names of both people.</li>
<li>How the proposal came about.</li>
<li>What you already know about the person and their family.</li>
<li>Your main concern or doubt.</li>
</ul>
<h2>Reading the outcome</h2>
<p>Notice whether matters move forward with ease or keep meeting obstacles, and whether your heart settles. Do not rely on one dream or one feeling. Weigh it with facts about the person's character, religion and conduct.</p>
<h2>Istikhara and mashwara together</h2>
<p>Istikhara asks Allah; mashwara (consultation) asks wise people (${ayah("3:159")}). Speak to those who know the other family, meet within Islamic limits and ask direct questions about expectations, work, living arrangements and finances.</p>
<h2>When families disagree</h2>
<p>Listen to the reason behind the objection. Some concerns protect you and some are about custom. Both bride and groom must consent for a nikah to be valid, and nobody should be forced into marriage.</p>`,
    faqs: [
      ["How long should I wait after istikhara?", "There is no fixed period. Continue your enquiries, repeat the prayer if you wish and decide when the picture is clear."],
      ["Should both families do istikhara?", "Anyone with a part in the decision may pray it. The two people marrying should pray it for themselves."],
      ["What if I have two proposals?", "Pray istikhara about one clearly named option at a time, and compare character and religion honestly."],
    ],
    related: ["istikhara-for-love-marriage", "rishta-mein-rukawat", "salat-al-istikhara"],
  },
  {
    slug: "istikhara-for-love-marriage",
    kind: "service",
    label: "Istikhara for Love Marriage",
    h1: "Istikhara for a Love Marriage, Done the Halal Way",
    urdu: "پسند کی شادی کے لیے استخارہ",
    title: "Istikhara for Love Marriage (Pasand ki Shadi)",
    description:
      "Istikhara for love marriage: seek Allah's guidance on a pasand ki shadi, speak to your parents with respect and keep every step within Islamic limits.",
    image: img("07/LOVE-MARRIAGE-01.webp?v=2", "Istikhara for love marriage"),
    body: `
<p>Wanting to marry a particular person is natural. <strong>Istikhara for love marriage</strong> asks Allah whether this match is good for your faith and your life, and to make the right path easy.</p>
<h2>Is love marriage allowed in Islam?</h2>
<p>Choosing the person you wish to marry is permitted when the relationship stays within Islamic limits and the nikah meets its conditions, including the consent of both people and the proper role of the guardian (wali). Rulings on the details differ between schools, so ask a scholar about your case.</p>
<h2>Guidance before you speak to your parents</h2>
<p>Pray istikhara first. Then gather honest information: the person's character, readiness and family situation. A calm, prepared conversation is far more persuasive than an argument.</p>
<h2>When your family is against it</h2>
<ul>
<li>Ask what exactly worries them and answer it with facts.</li>
<li>Bring in a respected relative or scholar as a mediator.</li>
<li>Give them time and keep your manners, even when you disagree.</li>
</ul>
<h2>Duas for a blessed match</h2>
<p>A Quranic dua for a good home is: <em>"Our Lord, grant us from among our spouses and offspring comfort to our eyes"</em> (${ayah("25:74")}).</p>
<h2>What we do not do</h2>
<p>We do not offer anything meant to control another person's mind or force their consent. A nikah must be freely chosen. Accept that istikhara may turn you away from a match you wanted: <em>"perhaps you dislike a thing and it is good for you"</em> (${ayah("2:216")}).</p>`,
    faqs: [
      ["Can istikhara make someone agree to marry me?", "No. Istikhara asks Allah for what is good. It is not a way to control another person."],
      ["Does the other person need to know?", "Istikhara is your own prayer. Marriage itself needs the other person's free and informed consent."],
      ["What if the result seems negative?", "Take it seriously, get advice and do not force the matter. Ask Allah to give you something better and contentment with it."],
    ],
    related: ["istikhara-for-marriage", "rishta-mein-rukawat", "family-disputes"],
  },
  {
    slug: "istikhara-for-business-career",
    kind: "service",
    label: "Business and Career Istikhara",
    h1: "Istikhara for Career, Business and Money Choices",
    urdu: "کاروبار اور نوکری کے لیے استخارہ",
    title: "Istikhara for Business, Job and Property Decisions",
    description:
      "Istikhara for a job offer, business partnership, property purchase or study abroad. Seek guidance and pair it with sensible checks before you commit.",
    image: img("07/istikhara-for-job-01.webp?v=2", "Istikhara for job problems"),
    body: `
<p>Work and money decisions affect your whole household. <strong>Istikhara for business</strong>, a job or property asks Allah for guidance alongside your own careful checking.</p>
<h2>Job offers and career changes</h2>
<p>Before accepting, check the contract, pay, working hours and whether the work is halal. Then pray istikhara about that specific offer.</p>
<h2>Partnerships and new ventures</h2>
<p>Put the agreement in writing: shares, duties, losses and how either side can leave. Look into your partner's record. Istikhara does not replace due diligence.</p>
<h2>Buying or selling property</h2>
<p>Verify ownership documents and take legal advice. Be wary of pressure to pay quickly.</p>
<h2>Moving or studying abroad</h2>
<p>Check the visa rules from official sources, the real cost of living and the effect on your family before you commit.</p>
<h2>Rizq and tawakkul</h2>
<p>The Quran promises that whoever is mindful of Allah will be provided for from where they do not expect (${ayah("65:2-3")}). Make your effort, ask for halal provision and trust the outcome to Him.</p>`,
    faqs: [
      ["Can istikhara tell me if an investment will profit?", "No. It is not a prediction. Take qualified financial advice and never invest money you cannot afford to lose."],
      ["Should I do istikhara for every small choice?", "It is meant for permissible matters where you must choose. You do not need it for whether to do something already obligatory or forbidden."],
    ],
    related: ["online-istikhara", "wazaif-and-duas", "islamic-consultation"],
  },
  {
    slug: "rohani-ilaj",
    kind: "service",
    label: "Rohani Ilaj",
    h1: "Rohani Ilaj Through Quran and Sunnah",
    urdu: "روحانی علاج",
    title: "Rohani Ilaj: Quranic Spiritual Healing Online",
    description:
      "Rohani ilaj with Quranic recitation, masnoon duas and daily adhkar. Understand permissible ruqyah, how an online session works and when to see a doctor.",
    image: img("07/rohani-ilaj.webp?v=2", "Rohani ilaj with the Quran", 900),
    body: `
<p><strong>Rohani ilaj</strong> means seeking healing and protection through the Quran, authentic duas and turning back to Allah. The Quran describes itself as a healing and a mercy for believers (${ayah("17:82")}).</p>
<h2>What permissible ruqyah looks like</h2>
<ul>
<li>It uses the Quran, Allah's names or authentic duas.</li>
<li>Its words are clear and understandable, with no charms in unknown language.</li>
<li>It relies on Allah alone as the one who heals.</li>
</ul>
<p>Walk away from anyone who asks for animal sacrifice to a spirit, strange objects, private photos or secrecy from your family.</p>
<h2>Common concerns people share</h2>
<p>Restlessness, bad dreams, repeated setbacks, tension at home, fear of <a href="/nazar-e-bad-ka-ilaj/">nazar</a> or <a href="/kala-jadu-se-hifazat/">sihr</a>. Many of these also have ordinary causes, so keep an open mind.</p>
<h2>How an online session works</h2>
<ol>
<li>Tell us what you are experiencing and since when.</li>
<li>We suggest recitations and a daily routine suited to your situation.</li>
<li>You follow it and let us know how you are doing.</li>
</ol>
<h2>Rohani ilaj alongside medical care</h2>
<p>Spiritual care does not replace a doctor or a mental health professional. Do not stop prescribed medicine. Seek urgent help for severe pain, thoughts of self-harm or sudden changes in behaviour.</p>
<h2>A daily protection routine</h2>
<p>Pray the five daily prayers, recite Ayat al-Kursi (${ayah("2:255")}), read Surah al-Falaq and an-Nas, and keep the morning and evening adhkar.</p>`,
    faqs: [
      ["How long does rohani ilaj take?", "There is no fixed time and no guaranteed result. Healing is from Allah."],
      ["Can I do ruqyah myself?", "Yes. Reciting al-Fatiha, Ayat al-Kursi and the last two surahs over yourself is something any Muslim can do."],
    ],
    related: ["nazar-e-bad-ka-ilaj", "kala-jadu-se-hifazat", "wazaif-and-duas"],
  },
  {
    slug: "nazar-e-bad-ka-ilaj",
    kind: "service",
    label: "Evil Eye (Nazar-e-Bad)",
    h1: "Evil Eye (Nazar-e-Bad): Signs and Quranic Remedies",
    urdu: "نظرِ بد کا علاج",
    title: "Nazar-e-Bad (Evil Eye) Treatment from the Quran",
    description:
      "Nazar-e-bad ka ilaj with Quranic recitation and masnoon duas. Learn commonly reported signs, daily protection for children and home, and when to see a doctor.",
    body: `
<p>The evil eye is acknowledged in authentic hadith. <strong>Nazar-e-bad ka ilaj</strong> relies on recitation, dua and trust in Allah, not on fear.</p>
<h2>Signs people commonly report</h2>
<p>Unexplained tiredness, restlessness, a child crying more than usual or sudden setbacks. None of these proves nazar. Check health and everyday causes first.</p>
<h2>Children, home and business</h2>
<p>Say <em>"MashaAllah, BarakAllah"</em> when you admire something. Avoid showing off blessings unnecessarily. For a sick or very unsettled baby, see a doctor promptly.</p>
<h2>Masnoon recitations</h2>
<ul>
<li>Surah al-Falaq and Surah an-Nas (${ayah("113:1")}, ${ayah("114:1")}).</li>
<li>Ayat al-Kursi (${ayah("2:255")}).</li>
<li>The Prophet's dua for protecting children: <span class="urdu" lang="ar" dir="rtl">أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ</span> (Sahih al-Bukhari 3371). Adjust the wording for one child or several.</li>
</ul>
<h2>Protecting yourself daily</h2>
<p>Keep your prayers, recite the morning and evening adhkar and blow gently over yourself after the last three surahs before sleep.</p>`,
    faqs: [
      ["Can I remove nazar myself?", "Yes. Recite the surahs and duas above with sincerity. You can also ask a trustworthy person to guide you."],
      ["Do black threads or charms protect against nazar?", "Rely on Allah and the authentic duas. Do not believe that an object protects by its own power."],
    ],
    related: ["rohani-ilaj", "kala-jadu-se-hifazat", "wazaif-and-duas"],
  },
  {
    slug: "kala-jadu-se-hifazat",
    kind: "service",
    label: "Black Magic Protection",
    h1: "Kala Jadu and Sihr: Islamic Protection and Ruqyah",
    urdu: "کالے جادو سے حفاظت",
    title: "Protection from Black Magic (Sihr) in Islam",
    description:
      "Worried about kala jadu or sihr? Understand what the Quran says, how to protect yourself with ruqyah, when to see a doctor and how to avoid fake amils.",
    image: img("07/istikhara-for-black-magic-01.webp?v=2", "Istikhara for black magic"),
    body: `
<p>The Quran mentions sihr and also teaches that it can harm no one except by Allah's permission (${ayah("2:102")}). Protection starts with calm trust, not panic.</p>
<h2>Stress or sihr? When to see a doctor</h2>
<p>Poor sleep, anxiety, anger, voices or constant bad luck can have medical, psychological or practical causes. See a doctor or mental health professional first, and continue spiritual care alongside.</p>
<h2>Manzil and protective surahs</h2>
<ul>
<li>Surah al-Fatiha and Ayat al-Kursi.</li>
<li>The last two verses of Surah al-Baqarah (${ayah("2:285-286")}).</li>
<li>Surah al-Ikhlas, al-Falaq and an-Nas.</li>
<li>Many people also read <em>Manzil</em>, a well-known collection of Quranic passages.</li>
</ul>
<h2>Avoiding fake amils</h2>
<ul>
<li>Do not trust anyone who promises instant or guaranteed results.</li>
<li>Do not pay growing fees to "remove" a danger they announced.</li>
<li>Never accuse a relative of doing jadu on someone's word.</li>
<li>Never share intimate photos, passwords or bank details.</li>
</ul>`,
    faqs: [
      ["How do I know if I am affected?", "There is no reliable list of symptoms that proves it. Rule out medical causes and keep up protective recitation."],
      ["Can you tell me who did it?", "No. We do not name or accuse anyone. That causes harm and cannot be verified."],
    ],
    related: ["rohani-ilaj", "nazar-e-bad-ka-ilaj", "islamic-consultation"],
  },
  {
    slug: "rishta-mein-rukawat",
    kind: "service",
    label: "Marriage Delays",
    h1: "When Rishtas Keep Getting Delayed",
    urdu: "رشتے میں رکاوٹ",
    title: "Rishta Delays and Marriage Obstacles: Islamic Help",
    description:
      "Rishta mein rukawat? Look at practical and spiritual reasons for marriage delays, learn Quranic duas for a good spouse and get calm family guidance.",
    image: img("07/BROKEN-HEART-01.webp?v=2", "Istikhara for a broken heart"),
    body: `
<p>Waiting for the right proposal is painful, and relatives' comments make it harder. A delay is not proof of a curse or of any fault in you.</p>
<h2>Practical reasons for delay</h2>
<ul>
<li>Expectations about income, looks, caste or location that rule out good people.</li>
<li>Proposals that are not followed up.</li>
<li>Family disagreement about what they want.</li>
</ul>
<h2>Spiritual steps</h2>
<p>Keep your prayers, seek forgiveness often and make dua in your own words. The dua of Musa عليه السلام, asking Allah for whatever good He sends (${ayah("28:24")}), and the dua for comforting spouses (${ayah("25:74")}) are widely read.</p>
<h2>Family guidance</h2>
<p>Agree together on what truly matters: faith, character and kindness. Pray <a href="/istikhara-for-marriage/">istikhara</a> when a real proposal arrives.</p>`,
    faqs: [
      ["Is there a wazifa that guarantees marriage?", "No. Dua and effort are encouraged, but the timing belongs to Allah."],
    ],
    related: ["istikhara-for-marriage", "istikhara-for-love-marriage", "wazaif-and-duas"],
  },
  {
    slug: "husband-wife-problems",
    kind: "service",
    label: "Husband and Wife Problems",
    h1: "Bringing Peace Back Between Husband and Wife",
    urdu: "میاں بیوی کے مسائل",
    title: "Husband Wife Problems: Islamic Guidance",
    description:
      "Islamic guidance for husband wife problems: common causes of conflict, duas for love and mercy, calmer conversations and help with in-law tension.",
    image: img("07/istikhara-home-problems-01.webp?v=2", "Istikhara for home problems"),
    body: `
<p>Every marriage has disagreements. What matters is how you handle them. Islam places love and mercy at the heart of marriage (${ayah("30:21")}).</p>
<h2>Common causes of conflict</h2>
<p>Money, in-laws, lack of time, suspicion and words said in anger.</p>
<h2>Calmer conversations</h2>
<ul>
<li>Talk when you are both rested, about one issue at a time.</li>
<li>Describe how you feel without insults or old complaints.</li>
<li>Pause if anger rises, and return to it later.</li>
</ul>
<h2>Arbitration and counselling</h2>
<p>When you cannot settle it alone, the Quran advises a fair arbiter from each family (${ayah("4:35")}). A qualified marriage counsellor can also help.</p>
<h2>Your safety comes first</h2>
<p>If there is violence or threats, contact the police or local emergency services and someone you trust. No wazifa or advice should keep you in danger.</p>`,
    faqs: [
      ["Can you help if only one of us wants to talk?", "Yes. One person can ask for guidance, but lasting change usually needs both."],
    ],
    related: ["family-disputes", "islamic-consultation", "wazaif-and-duas"],
  },
  {
    slug: "family-disputes",
    kind: "service",
    label: "Family Disputes",
    h1: "Healing Family Rifts the Islamic Way",
    urdu: "خاندانی جھگڑوں کا حل",
    title: "Family Disputes and Reconciliation in Islam",
    description:
      "Family problems solution in Islam: guidance for sibling, inheritance and parent-child disputes, with duas and practical steps towards reconciliation.",
    image: img("07/family-problems-01.webp?v=2", "Istikhara for family disputes"),
    body: `
<p>The believers are brothers, and the Quran asks us to make peace between them (${ayah("49:10")}). That starts at home.</p>
<h2>Sibling and inheritance disputes</h2>
<p>Inheritance shares are set out in the Quran (${ayah("4:11-12")}). Have the estate reviewed by a qualified scholar and a lawyer, and put agreements in writing.</p>
<h2>Parents and children</h2>
<p>Children owe parents respect and kindness (${ayah("17:23")}). Parents help most by listening before deciding.</p>
<h2>Steps towards reconciliation</h2>
<ul>
<li>Choose a fair mediator both sides accept.</li>
<li>Separate what happened from what people assume.</li>
<li>Offer one small step, such as a greeting or a visit.</li>
<li>Make dua for the person you are upset with.</li>
</ul>`,
    faqs: [
      ["What if the other side refuses to talk?", "Keep your own conduct fair, leave the door open and protect yourself from harm."],
    ],
    related: ["husband-wife-problems", "islamic-consultation", "online-istikhara"],
  },
  {
    slug: "wazaif-and-duas",
    kind: "service",
    label: "Wazaif and Duas",
    h1: "Authentic Wazaif and Duas for Everyday Needs",
    urdu: "قرآنی وظائف اور دعائیں",
    title: "Wazaif and Duas from the Quran and Sunnah",
    description:
      "Quranic duas and wazaif for rizq, marriage, health and protection, with simple advice on building a daily routine you can actually keep.",
    body: `
<p>A <strong>wazifa</strong> is a regular recitation or dua. The best ones come from the Quran and Sunnah. They are acts of worship, not formulas that force a result.</p>
<h2>Dua for rizq</h2>
<p>Seek forgiveness often, which the Quran links with provision (${ayah("71:10-12")}).</p>
<h2>Dua for marriage and family</h2>
<p><span class="urdu" lang="ar" dir="rtl">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</span> (${ayah("25:74")})</p>
<h2>Dua for health</h2>
<p>The dua of Ayyub عليه السلام (${ayah("21:83")}), read alongside proper medical treatment.</p>
<h2>Dua for protection</h2>
<p>Ayat al-Kursi and the last three surahs of the Quran.</p>
<h2>Keeping your routine consistent</h2>
<p>Choose a short routine, attach it to a daily prayer and understand what you are saying. Small and regular is better than long and abandoned.</p>`,
    faqs: [
      ["Do I need permission to read a wazifa?", "Quranic duas and authentic adhkar are open to every Muslim."],
    ],
    related: ["rohani-ilaj", "rishta-mein-rukawat", "salat-al-istikhara"],
  },
  {
    slug: "islamic-consultation",
    kind: "service",
    label: "Islamic Consultation",
    h1: "Speak Privately About Your Matter Online",
    urdu: "آن لائن اسلامی مشاورت",
    title: "Private Online Islamic Consultation | Istikhara Today",
    description:
      "Private online Islamic consultation by phone or WhatsApp about marriage, family, work and spiritual concerns. Learn what we help with and how to book.",
    body: `
<p>Sometimes you need to talk a matter through before you decide. Reach us by phone or WhatsApp from wherever you live.</p>
<h2>Topics we advise on</h2>
<p>Marriage and rishta questions, family tension, work decisions, istikhara and daily spiritual routine.</p>
<h2>Privacy</h2>
<p>Share only what is needed. See our <a href="/privacy/">privacy policy</a> for how your messages are handled.</p>
<h2>Booking and time zones</h2>
<p>Send a WhatsApp message with your country and a few times that suit you. Our number is in Pakistan, so mention your local time zone.</p>
<h2>When to see another professional</h2>
<p>For legal, medical, mental health or financial matters, also consult a qualified professional.</p>`,
    related: ["online-istikhara", "husband-wife-problems", "family-disputes"],
  },

  /* ---------------------------------------------------------------- guide and trust pages */
  {
    slug: "salat-al-istikhara",
    kind: "info",
    label: "How to Pray Istikhara",
    h1: "How to Pray Salat al-Istikhara Step by Step",
    urdu: "نمازِ استخارہ کا طریقہ",
    title: "How to Pray Istikhara: Steps and Dua | Istikhara Today",
    description:
      "Pray Salat al-Istikhara step by step: wudu, two rakats and the istikhara dua in Arabic with transliteration and meaning, plus answers to common questions.",
    image: img("06/salat-al-Istikhara.webp?v=2", "Salat al-Istikhara steps", 900),
    body: `
<p><strong>In short:</strong> make wudu, pray two voluntary rakats, then recite the istikhara dua and name your matter.</p>
<h2>The evidence</h2>
<p>Jabir ibn Abdullah رضي الله عنه reported that the Prophet ﷺ taught istikhara in all matters, and said to pray two rakats other than the obligatory prayer and then make this dua (${hadith}).</p>
<h2>Step by step</h2>
<ol>
<li>Make wudu and choose a time when voluntary prayer is allowed.</li>
<li>Make the intention in your heart to pray two rakats for istikhara.</li>
<li>In each rakat recite al-Fatiha and a portion of the Quran. Many scholars recommend al-Kafirun in the first and al-Ikhlas in the second, though the hadith does not require it.</li>
<li>Finish the prayer with salam.</li>
<li>Praise Allah, send blessings on the Prophet ﷺ and recite the dua.</li>
</ol>
<h2>The istikhara dua</h2>
<p class="dua urdu" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي بِهِ</p>
<h3>Transliteration</h3>
<p><em>Allahumma inni astakhiruka bi 'ilmika, wa astaqdiruka bi qudratika, wa as'aluka min fadlikal-'azim. Fa innaka taqdiru wa la aqdiru, wa ta'lamu wa la a'lamu, wa anta 'allamul-ghuyub. Allahumma in kunta ta'lamu anna hadhal-amra khayrun li fi dini wa ma'ashi wa 'aqibati amri, faqdurhu li wa yassirhu li thumma barik li fih. Wa in kunta ta'lamu anna hadhal-amra sharrun li fi dini wa ma'ashi wa 'aqibati amri, fasrifhu 'anni wasrifni 'anhu, waqdur liyal-khayra haythu kan, thumma ardini bih.</em></p>
<h3>Meaning</h3>
<p>"O Allah, I ask You for what is good by Your knowledge, and for ability by Your power, and I ask You from Your great bounty. You are able and I am not; You know and I do not; and You know all that is hidden. O Allah, if You know this matter to be good for my religion, my livelihood and my outcome, then decree it for me, make it easy and bless it for me. And if You know it to be bad for my religion, my livelihood and my outcome, then turn it away from me and turn me away from it, decree for me the good wherever it is, and make me content with it."</p>
<p>Name your matter where the dua says <em>"hadhal-amr"</em> (this matter).</p>
<!--audio-->
<h2>Common misunderstandings</h2>
<ul>
<li>A dream is not required.</li>
<li>It is not only for marriage.</li>
<li>It does not replace asking advice or checking facts.</li>
</ul>`,
    faqs: [
      ["What is the best time for istikhara?", "Any time voluntary prayer is allowed. Many prefer the last part of the night, which is a time for dua."],
      ["Can I read the dua from a paper or phone?", "Yes, if you have not memorised it yet."],
      ["Can women pray istikhara during their period?", "They do not pray the two rakats then, but they can make dua. They may pray the full istikhara afterwards."],
    ],
    related: ["online-istikhara", "istikhara-for-marriage", "wazaif-and-duas"],
  },
  {
    slug: "how-it-works",
    kind: "info",
    label: "How It Works",
    h1: "How to Get Istikhara Guidance From Us",
    title: "How It Works: Istikhara on WhatsApp | Istikhara Today",
    description:
      "Three simple steps to get istikhara guidance: message or call us, explain your matter and receive guidance. See what to share and what to expect.",
    body: `
<ol>
<li><strong>Contact us</strong> on WhatsApp or by phone. Ask about timing and any fee first.</li>
<li><strong>Explain your matter</strong> and what you need to decide.</li>
<li><strong>Receive guidance</strong>, duas and next steps.</li>
</ol>
<h2>What to expect</h2>
<p>We offer religious guidance and prayer. We do not promise outcomes, predict the future or make decisions for you.</p>
<p><a href="/contact/">Go to the contact page</a></p>`,
    related: ["online-istikhara", "faq"],
  },
  {
    slug: "faq",
    kind: "info",
    label: "FAQ",
    h1: "Istikhara and Rohani Ilaj: Common Questions",
    title: "Istikhara and Rohani Ilaj FAQ | Istikhara Today",
    description:
      "Answers to common questions about istikhara, dreams, repeating the prayer, rohani ilaj, privacy and how online guidance works.",
    body: `<p>Short answers to what people ask most.</p>`,
    faqs: [
      ["What does istikhara mean?", "Asking Allah for what is good."],
      ["Is istikhara compulsory?", "No. It is a Sunnah prayer."],
      ["Will I see a colour or a dream?", "Not necessarily. Do not treat colours or dreams as proof."],
      ["Does rohani ilaj replace medicine?", "No. Keep seeing your doctor and taking prescribed treatment."],
      ["How do I contact you?", "By phone or WhatsApp on +92 320 0455167."],
    ],
    related: ["salat-al-istikhara", "how-it-works"],
  },
  {
    slug: "about",
    kind: "info",
    label: "About Us",
    h1: "About Istikhara Today",
    title: "About Us | Istikhara Today",
    description:
      "Istikhara Today offers online istikhara guidance, rohani ilaj advice and Islamic consultation by phone and WhatsApp. Read what we do and what we avoid.",
    body: `
<p>Istikhara Today helps people seek guidance through istikhara, dua and Islamic advice, wherever they live.</p>
<h2>What we stand for</h2>
<ul>
<li>Guidance based on the Quran and Sunnah, with sources where we quote them.</li>
<li>No guarantees and no fear-based pressure.</li>
<li>Respect for your privacy and your right to decide.</li>
</ul>
<p>Read our <a href="/disclaimer/">disclaimer</a> to understand the limits of this service.</p>`,
    related: ["how-it-works", "contact"],
  },
  {
    slug: "contact",
    kind: "info",
    label: "Contact Us",
    h1: "Contact Us for Istikhara",
    urdu: "استخارہ کے لیے رابطہ کریں",
    title: "Contact for Istikhara on WhatsApp | Istikhara Today",
    description:
      "Contact Istikhara Today by phone or WhatsApp on +92 320 0455167 for istikhara guidance, rohani ilaj advice or Islamic consultation.",
    body: `
<p><strong>Call or WhatsApp:</strong> <a href="tel:+923200455167">+92 320 0455167</a> | <a href="https://wa.me/923200455167">Message on WhatsApp</a></p>
<h2>What to include in your message</h2>
<ul>
<li>Your first name and country.</li>
<li>The matter you need guidance on.</li>
<li>A suitable time to reply.</li>
</ul>`,
  },
  {
    slug: "privacy",
    kind: "info",
    label: "Privacy Policy",
    h1: "Privacy Policy",
    title: "Privacy Policy | Istikhara Today",
    description:
      "How Istikhara Today handles the information you share by phone or WhatsApp, what this website collects and how to ask for your details to be deleted.",
    body: `
<p>This website has no contact forms or user accounts.</p>
<h2>What you share with us</h2>
<p>When you call or message us, we receive your number and what you tell us. We use it to reply to you and give guidance. We do not sell it.</p>
<h2>Other services</h2>
<p>WhatsApp messages are also subject to WhatsApp's own privacy policy. Our hosting provider may record technical logs such as IP addresses to run and protect the site.</p>
<h2>Your choices</h2>
<p>You can ask us to delete the details you shared by messaging <a href="https://wa.me/923200455167">+92 320 0455167</a>.</p>`,
  },
  {
    slug: "terms",
    kind: "info",
    label: "Terms of Use",
    h1: "Terms of Use",
    title: "Terms of Use | Istikhara Today",
    description:
      "The terms for using the Istikhara Today website and guidance services: religious advice only, no guaranteed outcomes and your own responsibility to decide.",
    body: `
<ul>
<li>The content is general religious information.</li>
<li>No result or outcome is guaranteed.</li>
<li>You remain responsible for your own decisions.</li>
<li>Agree any fee clearly before a service begins.</li>
<li>Do not use the service to harm, control or accuse another person.</li>
</ul>`,
  },
  {
    slug: "disclaimer",
    kind: "info",
    label: "Disclaimer",
    h1: "Disclaimer",
    title: "Disclaimer | Istikhara Today",
    description:
      "Istikhara and rohani ilaj guidance does not replace medical, mental health, legal or financial advice, and no outcome is promised. Read the full disclaimer.",
    body: `
<p>Guidance on this website and in our messages is religious and general. It is not medical, mental health, legal or financial advice.</p>
<p>Healing and outcomes are from Allah. We promise none. In an emergency, or if you are at risk of harm, contact your local emergency services.</p>`,
  },
];
