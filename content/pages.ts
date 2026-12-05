// All page copy for the site. Each entry becomes one page at /<slug>/.

export type Page = {
  slug: string;
  kind: "service" | "info";
  updated: string; // YYYY-MM-DD; change only when this page's content changes (sitemap lastmod)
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
    updated: "2026-12-03",
    kind: "service",
    label: "Online Istikhara",
    h1: "Online Istikhara: Guidance as You Make a Decision",
    urdu: "آن لائن استخارہ",
    title: "Online Istikhara Service & Guidance | Istikhara Today",
    description:
      "Online istikhara guidance for marriage, work, family and other decisions. Learn what istikhara is, what to send us and how to get started on WhatsApp.",
    image: img("07/istikharatoday.com.webp?v=3", "Online istikhara guidance for home, marriage and job decisions"),
    body: `
<p><strong>Online istikhara</strong> helps you seek Allah's guidance on a decision when you cannot meet a knowledgeable person face to face. You contact us by phone or WhatsApp, explain your matter, and receive religious advice to consider.</p>
<h2>What istikhara is and why the Prophet ﷺ taught it</h2>
<p>Istikhara means asking Allah for what is good. The Prophet ﷺ taught his companions to pray istikhara in their affairs just as he taught them a surah of the Quran: two units of voluntary prayer followed by a specific dua (${hadith}).</p>
<p>Istikhara is not fortune telling and does not reveal the unseen. It is a prayer in which a believer asks Allah for what is good.</p>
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
<p>You do not need a dream for istikhara to count. Many people reflect on how matters unfold and on advice from people they trust. We cannot tell you what the outcome will be. The final decision stays with you.</p>`,
    faqs: [
      ["Is a dream required after istikhara?", "No. The hadith of istikhara does not mention a dream. Think about how matters unfold and combine this with good advice."],
      ["Can someone else do istikhara for me?", "The Prophet ﷺ taught it to the person who has the decision to make, so pray it yourself. Others can advise you and make dua for you."],
      ["Can I repeat istikhara?", "Yes. You may repeat it if you still feel unsure. There is no fixed number of times in the hadith of istikhara."],
      ["Is online istikhara free?", "Ask us about any fee on WhatsApp before you start. Praying your own istikhara costs nothing."],
    ],
    related: ["salat-al-istikhara", "istikhara-for-marriage", "istikhara-for-business-career"],
  },
  {
    slug: "istikhara-for-marriage",
    updated: "2026-12-03",
    kind: "service",
    label: "Istikhara for Marriage",
    h1: "Istikhara for Marriage and Rishta Proposals",
    urdu: "شادی کے لیے استخارہ",
    title: "Istikhara for Marriage & Rishta Guidance | Istikhara Today",
    description:
      "Deciding on a rishta? Learn how istikhara for marriage works, what details to share, how to weigh the outcome and what to do when family members disagree.",
    body: `
<p><strong>Istikhara for marriage</strong> (shadi ke liye istikhara) is for the moment when a proposal is on the table and you want Allah's guidance before saying yes or no.</p>
<h2>Why seek istikhara before nikah</h2>
<p>Marriage shapes your faith, your home and your children. The Quran describes it as a source of tranquillity, with love and mercy between husband and wife (${ayah("30:21")}). In istikhara you ask Allah for what is good for you.</p>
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
<p>Listen to the reason behind the objection. Some concerns are serious and some are about custom. Both bride and groom must consent for a nikah to be valid, and nobody should be forced into marriage.</p>`,
    faqs: [
      ["How long should I wait after istikhara?", "There is no fixed period. Continue your enquiries, repeat the prayer if you wish and decide when the picture is clear."],
      ["Should both families do istikhara?", "Anyone with a part in the decision may pray it. The two people marrying should pray it for themselves."],
      ["What if I have two proposals?", "Pray istikhara about one clearly named option at a time, and compare character and religion honestly."],
    ],
    related: ["istikhara-for-love-marriage", "waiting-for-a-rishta", "salat-al-istikhara"],
  },
  {
    slug: "istikhara-for-love-marriage",
    updated: "2026-12-02",
    kind: "service",
    label: "Istikhara for Love Marriage",
    h1: "Istikhara for a Love Marriage, Done the Halal Way",
    urdu: "پسند کی شادی کے لیے استخارہ",
    title: "Istikhara for Love Marriage (Pasand ki Shadi)",
    description:
      "Istikhara for love marriage: seek Allah's guidance on a pasand ki shadi, speak to your parents with respect and keep every step within Islamic limits.",
    image: img("07/LOVE-MARRIAGE-01.webp?v=3", "Istikhara for love marriage"),
    body: `
<p>Wanting to marry a particular person is natural. <strong>Istikhara for love marriage</strong> is a prayer asking Allah for what is good for your faith and your life.</p>
<h2>Is love marriage allowed in Islam?</h2>
<p>Choosing the person you wish to marry is permitted when the relationship stays within Islamic limits and the nikah meets its conditions, including the consent of both people and the proper role of the guardian (wali). Rulings on the details differ between schools, so ask a scholar about your case.</p>
<h2>Guidance before you speak to your parents</h2>
<p>Pray istikhara first. Then gather honest information: the person's character, readiness and family situation. Try to have a calm, prepared conversation.</p>
<h2>When your family is against it</h2>
<ul>
<li>Ask what exactly worries them and answer it with facts.</li>
<li>Bring in a respected relative or scholar as a mediator.</li>
<li>Give them time and keep your manners, even when you disagree.</li>
</ul>
<h2>A Quranic dua about marriage</h2>
<p>A Quranic dua for a good home is: <em>"Our Lord, grant us from among our spouses and offspring comfort to our eyes"</em> (${ayah("25:74")}).</p>
<h2>What we do not do</h2>
<p>We do not offer anything meant to control another person's mind or force their consent. A nikah must be freely chosen. Accept that istikhara may turn you away from a match you wanted: <em>"perhaps you dislike a thing and it is good for you"</em> (${ayah("2:216")}).</p>`,
    faqs: [
      ["Can istikhara make someone agree to marry me?", "No. Istikhara is a prayer for what is good. It does not control another person."],
      ["Does the other person need to know?", "Istikhara is your own prayer. Marriage itself needs the other person's free and informed consent."],
      ["What if the result seems negative?", "Take it seriously, get advice and do not force the matter. Ask Allah to give you something better and contentment with it."],
    ],
    related: ["istikhara-for-marriage", "waiting-for-a-rishta", "family-disputes"],
  },
  {
    slug: "istikhara-for-business-career",
    updated: "2026-12-02",
    kind: "service",
    label: "Business and Career Istikhara",
    h1: "Istikhara for Career, Business and Money Choices",
    urdu: "کاروبار اور نوکری کے لیے استخارہ",
    title: "Istikhara for Business, Job and Property Decisions",
    description:
      "Istikhara for a job offer, business partnership, property purchase or study abroad. Seek guidance and pair it with sensible checks before you commit.",
    image: img("07/istikhara-for-job-01.webp?v=4", "Istikhara guidance for job decisions"),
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
<p>The Quran speaks about being mindful of Allah and relying on Him (${ayah("65:2-3")}). This is a matter of faith, not a financial forecast. Make your effort and take proper advice.</p>`,
    faqs: [
      ["Can istikhara tell me if an investment will profit?", "No. It is not a prediction. Take qualified financial advice and never invest money you cannot afford to lose."],
      ["Should I do istikhara for every small choice?", "It is meant for permissible matters where you must choose. You do not need it for whether to do something already obligatory or forbidden."],
    ],
    related: ["online-istikhara", "wazaif-and-duas", "islamic-consultation"],
  },
  {
    slug: "quran-and-dua-guidance",
    updated: "2026-11-30",
    kind: "service",
    label: "Quran and Dua Guidance",
    h1: "Guidance on Quran Recitation and Daily Duas",
    urdu: "قرآن اور دعا سے متعلق رہنمائی",
    title: "Quran and Dua Guidance Online | Istikhara Today",
    description:
      "Religious guidance on Quran recitation, daily duas and morning and evening adhkar by phone or WhatsApp. This is faith based advice, not medical treatment.",
    image: img("07/quran-and-dua.webp", "Hand holding the Quran", 900),
    body: `
<p>Many people turn to the Quran and to dua in difficult times. We offer religious guidance on what to read and how to build a daily habit.</p>
<h2>What we can help with</h2>
<ul>
<li>Choosing surahs and duas to read regularly.</li>
<li>Understanding the meaning of what you recite.</li>
<li>Building a routine around the five daily prayers.</li>
</ul>
<h2>A simple daily routine</h2>
<p>Pray the five daily prayers, recite Ayat al-Kursi (${ayah("2:255")}), read Surah al-Falaq and an-Nas, and keep the morning and evening adhkar.</p>
<h2>What this is not</h2>
<p>This is not medical or psychological treatment. See a qualified doctor or mental health professional about any symptom, and do not stop prescribed medicine. In an emergency, contact your local emergency services.</p>`,
    faqs: [
      ["Can I read these duas myself?", "Yes. Any Muslim can recite them. You do not need our permission or service to do so."],
      ["Do you promise any result?", "No. We do not promise any outcome."],
    ],
    related: ["wazaif-and-duas", "salat-al-istikhara", "islamic-consultation"],
  },
  {
    slug: "waiting-for-a-rishta",
    updated: "2026-12-02",
    kind: "service",
    label: "Waiting for a Rishta",
    h1: "Waiting for the Right Rishta: Patience, Dua and Practical Steps",
    urdu: "رشتے کے انتظار میں رہنمائی",
    title: "Waiting for a Rishta: Islamic Guidance and Duas",
    description:
      "Waiting for the right rishta? Read practical and spiritual advice, Quranic duas for a good spouse and calm guidance for your family. No outcome is promised.",
    body: `
<p>Waiting for the right proposal is painful, and relatives' comments make it harder. A delay does not mean there is any fault in you.</p>
<h2>Practical reasons for delay</h2>
<ul>
<li>Expectations about income, looks, caste or location that rule out good people.</li>
<li>Proposals that are not followed up.</li>
<li>Family disagreement about what they want.</li>
</ul>
<h2>Worship and dua</h2>
<p>Keep your prayers, seek forgiveness often and make dua in your own words. The dua of Musa عليه السلام, asking Allah for whatever good He sends (${ayah("28:24")}), and the dua for comforting spouses (${ayah("25:74")}) are widely read.</p>
<h2>Family guidance</h2>
<p>Agree together on what truly matters: faith, character and kindness. Pray <a href="/istikhara-for-marriage/">istikhara</a> when a real proposal arrives.</p>`,
    faqs: [
      ["Is there a wazifa that guarantees marriage?", "No. Dua and effort are encouraged, but the timing belongs to Allah."],
    ],
    related: ["istikhara-for-marriage", "istikhara-for-love-marriage", "wazaif-and-duas"],
  },
  {
    slug: "marriage-guidance",
    updated: "2026-12-03",
    kind: "service",
    label: "Marriage Guidance",
    h1: "Islamic Guidance for Marriage Difficulties",
    urdu: "ازدواجی زندگی میں رہنمائی",
    title: "Marriage Guidance in Islam: Calmer Homes | Istikhara Today",
    description:
      "Islamic guidance for couples: common causes of disagreement, duas for love and mercy, calmer conversations and handling in-law tension. No outcome is promised.",
    image: img("07/istikhara-home-problems-01.webp?v=3", "Istikhara guidance for family and home decisions"),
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
      ["Can you help if only one of us wants to talk?", "Yes. One person can ask for guidance. We cannot promise any change in the other person."],
    ],
    related: ["family-disputes", "islamic-consultation", "wazaif-and-duas"],
  },
  {
    slug: "family-disputes",
    updated: "2026-12-02",
    kind: "service",
    label: "Family Disputes",
    h1: "Family Disagreements: An Islamic Approach",
    urdu: "خاندانی جھگڑوں کا حل",
    title: "Family Disputes and Reconciliation in Islam",
    description:
      "Islamic guidance on sibling, inheritance and parent-child disagreements, with duas and practical steps you can try towards reconciliation.",
    image: img("07/family-problems-01.webp?v=3", "Istikhara guidance for family disagreements"),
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
    related: ["marriage-guidance", "islamic-consultation", "online-istikhara"],
  },
  {
    slug: "wazaif-and-duas",
    updated: "2026-12-02",
    kind: "service",
    label: "Wazaif and Duas",
    h1: "Wazaif and Duas for Everyday Life",
    urdu: "قرآنی وظائف اور دعائیں",
    title: "Wazaif and Duas from the Quran and Sunnah",
    description:
      "Quranic duas many Muslims read about provision, family and wellbeing, with simple advice on building a daily routine. No result is promised.",
    body: `
<p>A <strong>wazifa</strong> is a regular recitation or dua. The ones listed here refer to the Quran and Sunnah. They are acts of worship, not formulas that force a result.</p>
<h2>Seeking forgiveness</h2>
<p>Many Muslims seek forgiveness often, reflecting on these verses (${ayah("71:10-12")}).</p>
<h2>Dua for marriage and family</h2>
<p><span class="urdu" lang="ar" dir="rtl">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</span> (${ayah("25:74")})</p>
<h2>A dua in times of illness</h2>
<p>The dua of Ayyub عليه السلام (${ayah("21:83")}), is read by many. It is not a treatment, so follow your doctor.</p>
<h2>Daily recitation</h2>
<p>Ayat al-Kursi and the last three surahs of the Quran.</p>
<h2>Keeping your routine consistent</h2>
<p>Choose a short routine, attach it to a daily prayer and understand what you are saying. Small and regular is better than long and abandoned.</p>`,
    faqs: [
      ["Do I need permission to read a wazifa?", "Quranic duas and authentic adhkar are open to every Muslim."],
    ],
    related: ["quran-and-dua-guidance", "waiting-for-a-rishta", "salat-al-istikhara"],
  },
  {
    slug: "islamic-consultation",
    updated: "2026-12-02",
    kind: "service",
    label: "Islamic Consultation",
    h1: "Talk Through Your Matter Online",
    urdu: "آن لائن اسلامی مشاورت",
    title: "Online Islamic Consultation | Istikhara Today",
    description:
      "Online Islamic consultation by phone or WhatsApp about marriage, family, work and spiritual concerns. Learn what we help with and how to book.",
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
    related: ["online-istikhara", "marriage-guidance", "family-disputes"],
  },

  /* ---------------------------------------------------------------- guide and trust pages */
  {
    slug: "salat-al-istikhara",
    updated: "2026-11-30",
    kind: "info",
    label: "How to Pray Istikhara",
    h1: "How to Pray Salat al-Istikhara Step by Step",
    urdu: "نمازِ استخارہ کا طریقہ",
    title: "How to Pray Istikhara: Steps and Dua | Istikhara Today",
    description:
      "Pray Salat al-Istikhara step by step: wudu, two rakats and the istikhara dua in Arabic with transliteration and meaning, plus answers to common questions.",
    image: img("06/salat-al-Istikhara.webp?v=3", "Salat al-Istikhara steps", 900),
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
    updated: "2026-11-30",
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
    updated: "2026-12-05",
    kind: "info",
    label: "FAQ",
    h1: "Istikhara: Common Questions",
    title: "Istikhara FAQ: Common Questions | Istikhara Today",
    description:
      "Answers to common questions about istikhara, dreams, repeating the prayer, privacy, contacting us and how online guidance works.",
    body: `<p>Short answers to what people ask most.</p>`,
    faqs: [
      ["What does istikhara mean?", "Asking Allah for what is good."],
      ["Is istikhara compulsory?", "No. It is a Sunnah prayer."],
      ["Will I see a colour or a dream?", "Not necessarily. Do not treat colours or dreams as proof."],
      ["Is your guidance medical advice?", "No. Keep seeing your doctor and taking prescribed medicine."],
      ["How do I contact you?", "By phone or WhatsApp on +92 302 9290111 (Lahore, Pakistan) or 07865 735327 (Manchester, United Kingdom)."],
    ],
    related: ["salat-al-istikhara", "how-it-works"],
  },
  {
    slug: "about",
    updated: "2026-12-03",
    kind: "info",
    label: "About Us",
    h1: "About Istikhara Today",
    title: "About Istikhara Today & Scholar Haider Shah",
    description:
      "Istikhara Today offers online istikhara guidance, dua guidance and Islamic consultation by phone and WhatsApp. Read what we do and what we avoid.",
    body: `
<p>Istikhara Today, led by Islamic scholar <strong>Haider Shah</strong>, helps people seek guidance through istikhara, dua and Islamic advice, wherever they live.</p>
<p>We serve individuals and families from our offices in <strong>Lahore, Pakistan</strong> and <strong>Manchester, United Kingdom</strong>, as well as online worldwide by phone and WhatsApp.</p>
<h2 id="scholar">Scholar Haider Shah &amp; our approach</h2>
<p>Every guide and consultation at Istikhara Today is reviewed under the supervision of <strong>Haider Shah</strong>. Our approach combines authentic references from the Quran and Sunnah (such as Sahih al-Bukhari for Salat al-Istikhara) with calm, practical consultation (<em>mashwara</em>) so you can weigh marriage, family, career and study decisions clearly.</p>
<h2>Editorial &amp; ethical standards</h2>
<ul>
<li><strong>Primary Islamic sources:</strong> We cite the Quran and authentic Hadith collections wherever we quote a prayer, dua or ruling.</li>
<li><strong>Honest boundaries:</strong> We make no claim about any future outcome and never use fear-based pressure, occult claims or superstitious promises.</li>
<li><strong>Respect for your agency:</strong> Istikhara is an act of worship whose outcome rests with Allah alone. You remain free to make your own informed decision alongside family advice and professional medical, legal or financial counsel where needed.</li>
<li><strong>Clear communication:</strong> We respond in English, Urdu and Roman Urdu, and confirm timing and any applicable fee before any consultation begins.</li>
</ul>
<p>Read our <a href="/how-it-works/">how it works</a> guide, explore our <a href="/guides/">istikhara guides</a>, or review our <a href="/disclaimer/">disclaimer</a> to understand the limits of religious guidance.</p>`,
    related: ["how-it-works", "contact"],
  },
  {
    slug: "contact",
    updated: "2026-12-05",
    kind: "info",
    label: "Contact Us",
    h1: "Contact Us for Istikhara",
    urdu: "استخارہ کے لیے رابطہ کریں",
    title: "Contact for Istikhara on WhatsApp | Istikhara Today",
    description:
      "Contact Haider Shah at Istikhara Today by phone or WhatsApp on +92 302 9290111 (Lahore, Pakistan) or 07865 735327 (Manchester, United Kingdom).",
    body: `
<p><strong>Scholar:</strong> Haider Shah</p>
<p><strong>Pakistan (Lahore, Pakistan) — Call or WhatsApp:</strong> <a href="tel:+923029290111">+92 302 9290111</a> | <a href="https://wa.me/923029290111">Message on WhatsApp (PK)</a></p>
<p><strong>United Kingdom (Manchester, United Kingdom) — Call or WhatsApp:</strong> <a href="tel:+447865735327">07865 735327</a> (from outside the UK: +44 7865 735327) | <a href="https://wa.me/447865735327">Message on WhatsApp (UK)</a></p>
<h2>What to include in your message</h2>
<ul>
<li>Your first name and country.</li>
<li>The matter you need guidance on.</li>
<li>A suitable time to reply.</li>
</ul>`,
  },
  {
    slug: "privacy",
    updated: "2026-12-05",
    kind: "info",
    label: "Privacy Policy",
    h1: "Privacy Policy",
    title: "Privacy Policy | Istikhara Today",
    description:
      "How Istikhara Today handles the information you share by phone or WhatsApp, what this website collects and how to ask for your details to be deleted.",
    body: `
<p>This website has no user accounts. The "Send us a message" form in the footer does not store or send your details to us. It opens WhatsApp with your message ready to send, and only what you send from WhatsApp reaches us.</p>
<h2>What you share with us</h2>
<p>When you call or message us, we receive your number and what you tell us. We use it to reply to you and give guidance. We do not sell it.</p>
<h2>Other services</h2>
<p>WhatsApp messages are also subject to WhatsApp's own privacy policy. Our hosting provider may record technical logs such as IP addresses to run and protect the site.</p>
<h2>Your choices</h2>
<p>You can ask us to delete the details you shared by messaging <a href="https://wa.me/923029290111">+92 302 9290111</a> (Pakistan) or <a href="https://wa.me/447865735327">07865 735327</a> (UK).</p>`,
  },
  {
    slug: "refund-policy",
    updated: "2026-12-02",
    kind: "info",
    label: "Refund Policy",
    h1: "Refund Policy: All Payments Are Final",
    title: "Refund Policy: All Payments Are Final | Istikhara Today",
    description:
      "Istikhara Today does not offer refunds. Fees are told to you before you pay, and all payments are final. Read the policy before you pay for a consultation.",
    body: `
<p><strong>In short:</strong> we do not offer refunds. Every fee is told to you before you pay, and a payment is final once it is made. Last updated: 2 December 2026.</p>
<h2>Why we do not refund</h2>
<ul>
<li>Our service is religious guidance and advice. Once it has been given, it cannot be taken back.</li>
<li>We never promise an outcome. Istikhara is a prayer for guidance, and the result is with Allah. An outcome that is not what you hoped for is not a reason for a refund.</li>
<li>Time is spent on your matter from the moment you ask us to begin.</li>
</ul>
<h2>What you know before you pay</h2>
<ul>
<li>We tell you the fee, and what you will receive, before you pay anything.</li>
<li>Nothing is charged without your agreement. You are free to ask questions or to decide not to proceed before you pay.</li>
<li>Free guidance is available on this website: read <a href="/salat-al-istikhara/">how to pray istikhara</a> and our <a href="/guides/">guides</a> first if you wish.</li>
</ul>
<h2>Before you decide to pay</h2>
<p>Please read this policy, our <a href="/terms/">Terms of Use</a> and our <a href="/disclaimer/">Disclaimer</a>. By paying, you confirm that you understand and accept that all payments are final.</p>
<h2>Where the law gives you rights</h2>
<p>This policy does not remove any right you have under the consumer law of your country. If the law where you live requires a refund in your situation, we will follow it.</p>
<h2>Keep your details safe</h2>
<p>Never send card numbers, passwords or identity documents in a message. Pay only through the method we give you in the conversation.</p>
<h2>Questions</h2>
<p>If anything is unclear, <a href="/contact/">contact us</a> before you pay.</p>`,
  },
  {
    slug: "terms",
    updated: "2026-12-02",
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
<li>Agree any fee clearly before a service begins. All payments are final, as set out in our <a href="/refund-policy/">refund policy</a>.</li>
<li>Do not use the service to harm, control or accuse another person.</li>
</ul>`,
  },
  {
    slug: "disclaimer",
    updated: "2026-12-03",
    kind: "info",
    label: "Disclaimer",
    h1: "Disclaimer",
    title: "Religious Guidance Disclaimer | Istikhara Today",
    description:
      "We share general religious knowledge only and make no claims about any outcome. Views are for information, not endorsement. Read the full disclaimer.",
    body: `
<p>Istikhara Today respects all religious beliefs and practices. What we publish and say in our messages is general religious knowledge, shared in good faith from the Quran and Sunnah. It is not a ruling on your own case.</p>
<h2>No claims about outcomes</h2>
<p>We make no claim about any specific result. Istikhara and dua are acts of worship, and the outcome is with Allah. We do not predict the future, and we do not promise healing, marriage, work, money or any other outcome.</p>
<h2>Different views are not endorsements</h2>
<p>Scholars and schools of thought sometimes differ. Where we mention more than one view, we do so for information. It does not mean that we endorse any one position over another.</p>
<h2>Use your own informed judgment</h2>
<p>We encourage you to study, reflect and decide for yourself. Please consult qualified religious leaders on matters of faith, and qualified professionals on medical, mental health, legal and financial matters. Our guidance is never a replacement for them.</p>
<h2>Payments</h2>
<p>Any fee is told to you before you pay, and all payments are final. See our <a href="/refund-policy/">refund policy</a>.</p>
<h2>In an emergency</h2>
<p>If you or someone else is at risk of harm, contact your local emergency services straight away.</p>`,
  },
];
