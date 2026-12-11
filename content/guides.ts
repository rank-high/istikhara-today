// Guides (blog). Each guide is one page at /guides/<slug>/. Categories are hub pages at /guides/<category>/.
// Original wording, written for this site. Sources are cited where a ruling or hadith is mentioned.
import { guidesExtra1 } from "./guides-extra-1";
import { guidesExtra2 } from "./guides-extra-2";

export type Category = {
  slug: string;
  label: string;
  h1: string;
  description: string;
  intro: string;
  service: string; // service page this hub leads to
};

export type Guide = {
  slug: string;
  category: string;
  title: string; // <title> (without brand)
  h1: string;
  description: string;
  updated: string; // ISO date
  minutes: number;
  answer: string; // short direct answer shown at the top
  body: string;
  faqs?: [question: string, answer: string][];
  service?: string; // service page slug this guide supports
  related?: string[];
};

const hadith =
  '<a href="https://sunnah.com/bukhari:1162" target="_blank" rel="noopener noreferrer">Sahih al-Bukhari 1162</a>';
const ayah = (ref: string) =>
  `<a href="https://quran.com/${ref.replace(":", "/")}" target="_blank" rel="noopener noreferrer">Quran ${ref}</a>`;

export const categories: Category[] = [
  {
    slug: "istikhara-basics",
    label: "Istikhara Basics",
    h1: "Istikhara Basics: Meaning, Method and Rulings",
    description: "Clear, sourced answers on what istikhara is, the Arabic dua word by word, best prayer times, how many days to pray and scholarly rulings.",
    intro: "Start here if you are new to istikhara. These guides explain the meaning, the dua, the timing and the rulings in plain language.",
    service: "online-istikhara",
  },
  {
    slug: "istikhara-results",
    label: "Results and Signs",
    h1: "Istikhara Results: Dreams, Signs and Next Steps",
    description: "What to expect after praying istikhara: whether a dream is required, how ease and obstacles appear, and what to do when results feel unclear.",
    intro: "People often worry about how to read an istikhara result. These guides separate what the Sunnah says from common myths.",
    service: "online-istikhara",
  },
  {
    slug: "marriage-and-rishta",
    label: "Marriage and Rishta",
    h1: "Marriage and Rishta Guidance",
    description: "Practical and Sunnah-based guidance for choosing between rishta proposals, pasand ki shadi, marriage duas and asking the right questions before nikah.",
    intro: "Marriage is among the biggest decisions in a life. These guides combine istikhara, consultation and plain good sense.",
    service: "istikhara-for-marriage",
  },
  {
    slug: "online-guidance",
    label: "Online Guidance",
    h1: "Online Istikhara and Islamic Guidance: What to Know",
    description: "How to judge a trustworthy online istikhara service, how ethical Islamic consultation works, and how istikhara differs from dua and mashwara.",
    intro: "Guidance online can help, and it can also be misused. These guides help you tell the difference.",
    service: "islamic-consultation",
  },
  {
    slug: "qurani-wazaif-and-duas",
    label: "Qurani Wazaif & Duas",
    h1: "Qurani Wazaif, Masnoon Duas and Daily Prayers",
    description: "Sourced Qurani wazaif, Tahajjud, Salat al-Hajah, Ayat al-Kursi, and morning-evening adhkar from the Quran and authentic Sunnah.",
    intro: "Authentic daily Quran recitation, Prophetic duas and voluntary prayers—explained cleanly with primary sources and zero unverified claims.",
    service: "wazaif-and-duas",
  },
  {
    slug: "rohani-care-and-ruqyah",
    label: "Rohani Care & Ruqyah",
    h1: "Rohani Ilaj, Self-Ruqyah and Spiritual Peace",
    description: "Sunnah spiritual care (rohani ilaj), self-ruqyah at home, and Prophetic duas for anxiety and shifa alongside proper medical care.",
    intro: "Calm, authentic Islamic spiritual care rooted in the Quran and Sunnah—supporting peace of heart alongside licensed medical and practical care.",
    service: "quran-and-dua-guidance",
  },
];

const coreGuides: Guide[] = [
  /* ------------------------------------------------------------ istikhara basics */
  {
    slug: "what-is-istikhara",
    category: "istikhara-basics",
    title: "What Is Istikhara? Meaning, Purpose and Who Should Pray It",
    h1: "What Is Istikhara? Meaning, Purpose and Who Should Pray It",
    description:
      "Istikhara means asking Allah for what is best. Learn its meaning, why the Prophet ﷺ taught it, when to use it and what it is not.",
    updated: "2026-12-02",
    minutes: 5,
    answer:
      "Istikhara means asking Allah to guide you to what is best. In practice it is two voluntary rakats followed by a dua, prayed before a permissible decision.",
    body: `
<h2>The meaning of the word</h2>
<p>The Arabic root <em>kh-y-r</em> carries the idea of goodness and choice. <strong>Istikhara</strong> is the act of asking for the best option. In the Shariah it refers to a specific prayer and dua taught by the Prophet ﷺ.</p>
<h2>Where it comes from</h2>
<p>Jabir ibn Abdullah رضي الله عنه said the Prophet ﷺ taught the companions istikhara in all their affairs, as he taught them a surah of the Quran (${hadith}). That tells us two things: it is part of the Sunnah, and it is meant for everyday decisions, not only for marriage.</p>
<h2>Why a believer prays it</h2>
<p>We make plans with limited knowledge. Istikhara admits that limit. The dua says that Allah is able and we are not, that He knows and we do not. A person who prays it is handing the outcome to Allah while still doing their own part: thinking, asking, checking.</p>
<h2>What it is used for</h2>
<ul>
<li>Choosing whether to accept a marriage proposal.</li>
<li>Accepting a job, starting a business or moving to another city or country.</li>
<li>Buying a home or beginning a course of study.</li>
</ul>
<p>It is for matters that are <em>permissible</em>. It is not used to decide whether to do something obligatory or to avoid something forbidden.</p>
<h2>What it is not</h2>
<ul>
<li>It is not fortune telling and does not reveal the future.</li>
<li>It does not replace consultation, research or professional advice.</li>
<li>It does not require a dream or a visible sign.</li>
</ul>
<h2>Who should pray it</h2>
<p>The person who has the decision to make. Others can advise you and make dua for you, but the Sunnah is for you to ask Allah yourself. Read <a href="/guides/can-someone-else-do-istikhara-for-you/">can someone else do istikhara for you</a> for more on this.</p>
<h2>A simple way to use it</h2>
<ol>
<li>Write down the decision and the options.</li>
<li>Gather the facts and ask people who know the matter.</li>
<li>Pray two rakats and recite the dua (see <a href="/salat-al-istikhara/">how to pray istikhara step by step</a>).</li>
<li>Move toward the option that becomes easier and clearer, and trust Allah with the rest.</li>
</ol>`,
    faqs: [
      ["Is istikhara only for marriage?", "No. The hadith says it is for all affairs. Marriage is just the most common use."],
      ["Do I need to know Arabic?", "It is best to learn the dua in Arabic. Until you do, you may read it from a paper and then also ask in your own language."],
    ],
    service: "online-istikhara",
    related: ["how-istikhara-dua-word-by-word", "best-time-for-istikhara", "is-istikhara-sunnah-or-wajib"],
  },
  {
    slug: "how-istikhara-dua-word-by-word",
    category: "istikhara-basics",
    title: "Istikhara Dua Word by Word: Arabic, Meaning & Audio",
    h1: "The Istikhara Dua Explained Phrase by Phrase",
    description:
      "Read the istikhara dua in Arabic with transliteration and a phrase by phrase explanation, so you understand what you are asking for.",
    updated: "2026-12-02",
    minutes: 6,
    answer:
      "The istikhara dua asks Allah to decree a matter for you if it is good for your religion, livelihood and outcome, and to turn it away if it is not.",
    body: `
<p>The dua comes from the hadith in ${hadith}. Knowing the meaning makes the prayer feel less like a recitation and more like a conversation. The full text with audio is on our <a href="/salat-al-istikhara/">step-by-step istikhara guide</a>. Here we explain it in parts.</p>
<h2>Part 1: admitting our limits</h2>
<div class="dua" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ</div>
<p><em>Allahumma inni astakhiruka bi 'ilmika, wa astaqdiruka bi qudratika, wa as'aluka min fadlikal-'azim.</em></p>
<p>"O Allah, I ask You for the best through Your knowledge, I ask for ability through Your power, and I ask from Your great bounty."</p>
<h2>Part 2: who knows and who does not</h2>
<div class="dua" lang="ar" dir="rtl">فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ</div>
<p>"You are able and I am not. You know and I do not. You are the Knower of what is hidden." This is the heart of istikhara: humility before the One who knows the outcome.</p>
<h2>Part 3: naming the matter</h2>
<p>At this point you mention your decision, either in words or in your heart. The dua says <em>hadhal-amr</em>, "this matter", and you name it: for example, accepting a specific job or a specific proposal.</p>
<h2>Part 4: the request if it is good</h2>
<div class="dua" lang="ar" dir="rtl">اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ</div>
<p>"If You know this matter is good for my religion, my livelihood and the end of my affair, then decree it for me, make it easy for me, and bless me in it." Notice the three measures of good: <strong>faith, daily life and final outcome</strong>.</p>
<h2>Part 5: the request if it is not good</h2>
<div class="dua" lang="ar" dir="rtl">وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ</div>
<p>"If You know it is bad for me in those ways, turn it away from me and turn me away from it, decree for me the good wherever it is, and make me content with it." The last words ask for <em>contentment</em>, which is often harder than the decision itself.</p>
<h2>What to take from it</h2>
<ul>
<li>You are asking for the outcome to be <strong>good</strong>, not for a particular result.</li>
<li>You are prepared for either answer.</li>
<li>You ask Allah to make you at peace afterwards.</li>
</ul>`,
    faqs: [
      ["Can I say the dua in Urdu or English?", "Learn the Arabic where you can. If you cannot yet, you may read it from a paper, and you may also ask in your own language."],
      ["Where do I say the dua, before or after salam?", "The hadith says to pray two rakats and then say the dua, so most scholars say after the salam. Some scholars allow it before the salam."],
    ],
    service: "online-istikhara",
    related: ["what-is-istikhara", "best-time-for-istikhara"],
  },
  {
    slug: "best-time-for-istikhara",
    category: "istikhara-basics",
    title: "Best Time to Pray Istikhara: Night, After Isha or Any Time?",
    h1: "What Is the Best Time to Pray Istikhara?",
    description:
      "Istikhara can be prayed whenever voluntary prayer is allowed. Learn about the times to avoid and why the last part of the night is recommended for dua.",
    updated: "2026-12-02",
    minutes: 4,
    answer:
      "There is no fixed time. Pray istikhara whenever voluntary prayer is allowed. The last third of the night is a recommended time for any dua.",
    body: `
<h2>What the hadith says</h2>
<p>The istikhara hadith tells us to pray two rakats "other than the obligatory prayer" and then make the dua (${hadith}). It names no particular hour. So the rule is simple: any time a voluntary prayer is permitted.</p>
<h2>Times when voluntary prayer is not allowed</h2>
<ul>
<li>While the sun is rising.</li>
<li>When the sun is at its highest point, just before it starts to decline.</li>
<li>While the sun is setting.</li>
</ul>
<p>Scholars also discuss the periods after Fajr and after Asr. Opinions differ on whether istikhara may be prayed then, so if you are unsure, simply choose another time.</p>
<h2>Why many people choose the night</h2>
<p>The Prophet ﷺ said that in the last third of every night Allah descends to the lowest heaven and asks who is calling on Him so that He may answer (Sahih al-Bukhari 1145). Many people therefore pray istikhara and make their dua in that part of the night. It is a good choice, but it is not a condition.</p>
<h2>When you are in a hurry</h2>
<p>Some decisions cannot wait for the night. A job offer may expire in hours. In that case, pray at the first permitted time and make the dua with sincerity. Allah knows your situation.</p>
<h2>Tips for a calm istikhara</h2>
<ul>
<li>Make wudu and choose a quiet place.</li>
<li>Know your question before you start.</li>
<li>Set your phone aside for those few minutes.</li>
</ul>`,
    faqs: [
      ["Can I pray istikhara right after Isha?", "Yes. After the obligatory Isha prayer is a permitted time, so you can pray the two rakats then."],
      ["Does it have to be at night?", "No. Any time when voluntary prayer is allowed is valid."],
    ],
    service: "online-istikhara",
    related: ["what-is-istikhara", "how-istikhara-dua-word-by-word"],
  },
  {
    slug: "is-istikhara-sunnah-or-wajib",
    category: "istikhara-basics",
    title: "Is Istikhara Sunnah or Wajib? What the Scholars Say",
    h1: "Is Istikhara Compulsory or Sunnah?",
    description:
      "Istikhara is a recommended Sunnah, not an obligation. Learn what scholars say, and how it fits with consultation and effort.",
    updated: "2026-12-02",
    minutes: 4,
    answer:
      "Istikhara is a recommended Sunnah, not wajib. A person is not sinful for leaving it, but it is strongly encouraged for important decisions.",
    body: `
<h2>The short ruling</h2>
<p>Scholars describe istikhara as <em>mustahabb</em>, a recommended act. The Prophet ﷺ taught it to his companions (${hadith}), and that teaching shows its value. Nothing in the text makes it obligatory.</p>
<h2>Why it is strongly encouraged</h2>
<ul>
<li>It is a direct teaching of the Prophet ﷺ.</li>
<li>It removes the habit of deciding only on our own judgment.</li>
<li>It brings peace once the decision is made.</li>
</ul>
<h2>What should not be decided by istikhara</h2>
<p>Istikhara is not used for matters that are already ruled on. You do not pray istikhara to decide whether to pray, to pay zakat or to avoid a sin. These are settled. It is for open, permissible choices.</p>
<h2>Istikhara and effort go together</h2>
<p>Islam never asks us to drop effort. The Quran tells the Prophet ﷺ to consult believers in matters and then, once decided, to rely on Allah (${ayah("3:159")}). Istikhara, consultation and research are three parts of one process.</p>
<h2>Do not let it become a burden</h2>
<p>Some people feel anxious that they must do istikhara before every small choice. You do not. Use it for decisions that matter, and rely on Allah in the rest.</p>`,
    faqs: [
      ["Is it a sin to skip istikhara?", "No. It is a recommended Sunnah. It is still a good habit before major decisions."],
      ["Can I do istikhara for small things?", "Yes, if you wish. It is not required for small, everyday choices."],
    ],
    service: "online-istikhara",
    related: ["what-is-istikhara", "istikhara-vs-dua-vs-mashwara"],
  },
  {
    slug: "can-someone-else-do-istikhara-for-you",
    category: "istikhara-basics",
    title: "Can Someone Else Do Istikhara for You? Scholars & Rules",
    h1: "Can Someone Else Pray Istikhara on Your Behalf?",
    description:
      "The Sunnah is to pray istikhara yourself. Learn how parents, scholars and online guidance can help without replacing your own prayer.",
    updated: "2026-12-02",
    minutes: 5,
    answer:
      "The Sunnah is for the person with the decision to pray istikhara themselves. Others may make dua for you and advise you, but they do not replace your prayer.",
    body: `
<h2>What the hadith addresses</h2>
<p>In the hadith, the Prophet ﷺ speaks to the person who has "a matter" to decide, and the dua says "this matter is good for <em>me</em>" (${hadith}). The structure of the dua assumes that you are the one praying it.</p>
<h2>What others can do</h2>
<ul>
<li><strong>Make dua for you.</strong> Asking a believer to pray for you is always allowed and encouraged.</li>
<li><strong>Advise you.</strong> A knowledgeable person can help you think through facts and risks.</li>
<li><strong>Pray their own istikhara</strong> when they share the decision, such as parents for a child's marriage.</li>
</ul>
<h2>When parents or guardians are involved</h2>
<p>In a marriage, both the person marrying and the guardian have a stake. Each of them can pray istikhara about their own part of the decision. The two people marrying should pray for themselves.</p>
<h2>Where online guidance fits</h2>
<p>A service like ours does not replace your own prayer. We encourage you to pray it yourself, and we can explain how, advise you on your question, suggest duas and make dua for you. If someone tells you that they can do the istikhara for you and tell you the exact result, be careful.</p>
<h2>What to avoid</h2>
<ul>
<li>Anyone who claims to know the unseen outcome with certainty.</li>
<li>Any demand for large payment for a "result".</li>
<li>Any pressure to decide quickly.</li>
</ul>`,
    faqs: [
      ["What if I am unable to pray, for example due to illness?", "Make dua as you are able. Allah does not burden a person beyond their capacity. Ask a scholar about your situation."],
    ],
    service: "online-istikhara",
    related: ["what-is-istikhara", "how-to-choose-a-trustworthy-online-istikhara-service"],
  },

  /* ------------------------------------------------------------ results and signs */
  {
    slug: "do-you-need-a-dream-after-istikhara",
    category: "istikhara-results",
    title: "Do You Have to See a Dream After Istikhara?",
    h1: "Do You Need to See a Dream After Istikhara?",
    description:
      "A dream is not required after istikhara. Learn what the hadith says, how people usually recognise the answer and why colours and numbers are not proof.",
    updated: "2026-12-02",
    minutes: 5,
    answer:
      "No. The hadith of istikhara does not mention a dream. The answer usually shows in how the matter unfolds and in the ease or difficulty you find.",
    body: `
<h2>What the hadith actually says</h2>
<p>The Prophet ﷺ asks us to pray two rakats and make the dua, asking Allah to decree the matter if it is good, or to turn it away if it is not (${hadith}). There is no instruction to wait for a dream.</p>
<h2>How the answer is commonly understood</h2>
<ul>
<li><strong>Ease:</strong> doors open, people help, steps come together.</li>
<li><strong>Difficulty:</strong> obstacles keep appearing, and your heart grows uneasy for a clear reason.</li>
<li><strong>Peace of heart</strong> about one option after prayer and thought. This is a feeling, not a prediction.</li>
</ul>
<p>Scholars advise that you should proceed with what becomes easy and clear to you, and trust Allah that it is good.</p>
<h2>Colours, numbers and symbols</h2>
<p>Many stories say that a white dream means yes and a black dream means no. No text of the Quran or authentic Sunnah says this. Treat such rules as popular beliefs, not as proof. A dream can also come from your own thoughts and worries.</p>
<h2>When you do have a dream</h2>
<p>Good dreams may be a comfort, but do not base a major decision on a dream alone. If you want help understanding it, ask a knowledgeable person, and still weigh the facts.</p>
<h2>A better question to ask</h2>
<p>Instead of "Did I see a sign?", ask: "Which choice is better for my faith, my family and my future, according to what I know?" Then act, and ask Allah for contentment.</p>`,
    faqs: [
      ["What if I see nothing at all?", "That is normal. Continue with your research and consultation, and move ahead with the option that is clearer and easier."],
      ["Does a white or green dream mean yes?", "There is no authentic rule that links colours to answers. Do not rely on this."],
    ],
    service: "online-istikhara",
    related: ["what-to-do-when-istikhara-result-is-unclear", "what-is-istikhara"],
  },
  {
    slug: "what-to-do-when-istikhara-result-is-unclear",
    category: "istikhara-results",
    title: "Istikhara Result Unclear? What to Do Next",
    h1: "When the Istikhara Result Feels Unclear",
    description:
      "If nothing seems clear after istikhara, repeat the prayer, consult trusted people, check the facts and move forward with trust in Allah.",
    updated: "2026-12-02",
    minutes: 4,
    answer:
      "If it is still unclear, pray again if you wish, consult trusted people, gather facts, then choose the option that seems best and rely on Allah.",
    body: `
<h2>First, stay calm</h2>
<p>Feeling unsure after istikhara does not mean you did it wrongly. The dua asks Allah to make things easy or to turn them away. Sometimes this unfolds over days or weeks.</p>
<h2>Steps you can take</h2>
<ol>
<li><strong>Repeat the prayer.</strong> There is no limit in the hadith, so you may pray it again on another day.</li>
<li><strong>Consult.</strong> Speak to two or three people who are honest, informed and care about you (${ayah("3:159")}).</li>
<li><strong>Write the pros and cons.</strong> Include faith, family, money, health and long-term effects.</li>
<li><strong>Look at the practical side.</strong> Is there a deadline? What is the cost of waiting?</li>
<li><strong>Decide.</strong> Choose the option that is better on balance and put your trust in Allah.</li>
</ol>
<h2>Check your own state</h2>
<p>Fear, anger and strong desire can cloud judgment. If you have already decided in your heart, ask yourself whether you are really open to either answer. The dua asks Allah to turn the matter away if it is bad, and to make you content.</p>
<h2>After you decide</h2>
<p>If it goes well, thank Allah. If difficulties come, that does not prove your choice was wrong. Believers are tested in good and bad paths. Keep making dua, and keep doing what is right.</p>`,
    faqs: [
      ["How long should I wait for an answer?", "There is no set period. Consider any deadline you have, and combine istikhara with consultation and facts."],
    ],
    service: "online-istikhara",
    related: ["do-you-need-a-dream-after-istikhara", "istikhara-vs-dua-vs-mashwara"],
  },

  /* ------------------------------------------------------------ marriage and rishta */
  {
    slug: "istikhara-between-two-proposals",
    category: "marriage-and-rishta",
    title: "Two Good Proposals, One Decision: Using Istikhara Wisely",
    h1: "Choosing Between Two Marriage Proposals",
    description:
      "How to use istikhara, trusted mashwara consultation and practical compatibility criteria when choosing between two marriage proposals.",
    updated: "2026-12-02",
    minutes: 5,
    answer:
      "Compare both proposals on faith, character and compatibility first, then pray istikhara about one clearly named option at a time.",
    body: `
<h2>Start with what matters most</h2>
<p>The Prophet ﷺ advised marrying a person whose religion and character you are pleased with (Jami at-Tirmidhi 1084). Begin with that as your base, then look at practical fit: education, work, family, values, location and expectations.</p>
<h2>Write it down</h2>
<ul>
<li>List what you know about each person, from reliable sources.</li>
<li>Mark what you cannot yet confirm.</li>
<li>Note your non-negotiables and your flexible points.</li>
</ul>
<h2>Ask questions</h2>
<p>Within Islamic limits and with family involved, ask direct questions about expectations, living arrangements, finances and children. See our guide on <a href="/guides/questions-to-ask-before-accepting-a-rishta/">questions to ask before accepting a rishta</a>.</p>
<h2>Pray istikhara about one option at a time</h2>
<p>Name one proposal in the dua, for example, "marrying this person". Observe how matters unfold. Then you may do the same for the other. Avoid putting two options into one dua, since it blurs the question.</p>
<h2>Consult</h2>
<p>Speak to parents and to people who know each family. Istikhara asks Allah; mashwara asks wise people (${ayah("3:159")}). You need both.</p>
<h2>Respect both families</h2>
<p>Whichever you choose, decline the other politely and promptly. Treat the other family with kindness. Do not discuss their private details with others.</p>`,
    faqs: [
      ["Can I do istikhara for both at the same time?", "It is clearer to ask about one named option at a time."],
    ],
    service: "istikhara-for-marriage",
    related: ["questions-to-ask-before-accepting-a-rishta", "what-to-do-when-istikhara-result-is-unclear"],
  },
  {
    slug: "questions-to-ask-before-accepting-a-rishta",
    category: "marriage-and-rishta",
    title: "Ten Questions to Ask Before Accepting a Rishta",
    h1: "Ten Questions to Ask Before You Accept a Rishta",
    description:
      "A practical checklist of questions about faith, family, money and expectations to ask before saying yes to a marriage proposal.",
    updated: "2026-12-02",
    minutes: 5,
    answer:
      "Ask about faith practice, character, work and income, family roles, living arrangements, children, and how disagreements are handled, always within Islamic limits.",
    body: `
<p>These questions are best asked with family involved and within Islamic etiquette. They help you make a decision on facts, alongside <a href="/istikhara-for-marriage/">istikhara</a> and consultation.</p>
<h2>Faith and character</h2>
<ol>
<li>How do you practise your religion day to day, and what do you hope to improve?</li>
<li>How do you handle anger and disagreement?</li>
<li>What do you consider honest and dishonest in business and relationships?</li>
</ol>
<h2>Family and home</h2>
<ol start="4">
<li>Where will we live, and with whom?</li>
<li>What role will each family have in our decisions?</li>
<li>How do you see household duties and spending?</li>
</ol>
<h2>Work and money</h2>
<ol start="7">
<li>What is your work, and is the income halal and stable?</li>
<li>Do you have any debts or large financial duties?</li>
</ol>
<h2>The future</h2>
<ol start="9">
<li>How many children do you hope for, and how will they be raised?</li>
<li>What are your goals for the next five years, including study, work and travel?</li>
</ol>
<h2>Check the answers</h2>
<p>Do not rely on answers alone. Ask people who know the person and their family. Look for consistency between words and conduct. If something worries you, raise it politely and give them a chance to explain.</p>
<h2>Warning signs worth taking seriously</h2>
<ul>
<li>Refusing to answer reasonable questions.</li>
<li>Pressure to decide quickly or to keep things secret from family.</li>
<li>Stories that change when asked again.</li>
</ul>
<p>Both bride and groom must agree freely. Nobody should be forced into marriage.</p>`,
    service: "istikhara-for-marriage",
    related: ["istikhara-between-two-proposals"],
  },

  /* ------------------------------------------------------------ online guidance */
  {
    slug: "how-to-choose-a-trustworthy-online-istikhara-service",
    category: "online-guidance",
    title: "How to Choose a Trustworthy Online Istikhara Service",
    h1: "How to Choose a Trustworthy Online Istikhara Service",
    description:
      "Warning signs and good signs when choosing online istikhara guidance: honest claims, clear fees, sources and respect for your privacy.",
    updated: "2026-12-02",
    minutes: 6,
    answer:
      "Choose a service that promises no outcomes, states its fees up front, cites the Quran and Sunnah, respects your privacy and encourages you to pray yourself.",
    body: `
<p>Online guidance can be a real help for people who live far from a knowledgeable scholar. It can also be a place where people are misled. Use this checklist.</p>
<h2>Good signs</h2>
<ul>
<li><strong>No guarantees.</strong> Nobody can promise an outcome. Istikhara is a prayer for guidance.</li>
<li><strong>Clear fees.</strong> The price and what you receive are stated before you pay, with a written refund policy.</li>
<li><strong>Sources.</strong> Rulings are tied to the Quran, Sunnah and named scholars.</li>
<li><strong>Encouragement to pray yourself.</strong> A good guide teaches you the method.</li>
<li><strong>Real identity.</strong> A named person or team, a contact method and a location.</li>
<li><strong>Privacy.</strong> A clear statement about how your messages are handled.</li>
</ul>
<h2>Warning signs</h2>
<ul>
<li>Claims such as "100% result", "instant solution" or "guaranteed".</li>
<li>Telling you that someone has cast a spell on you, without any basis.</li>
<li>Asking for large or repeated payments for "special" prayers.</li>
<li>Pressure to decide quickly or to keep things secret from your family.</li>
<li>Requests for passwords, bank details or identity documents.</li>
<li>Promises to control another person's mind or feelings.</li>
</ul>
<h2>Questions to ask before you pay</h2>
<ol>
<li>What exactly will I receive, and when?</li>
<li>What does it cost, and is there a refund policy?</li>
<li>What is your basis for the advice you give?</li>
<li>How will my details be used and kept?</li>
</ol>
<h2>What we do</h2>
<p>We offer religious guidance and duas, we tell you our terms before you start, and we do not promise results. Read our <a href="/how-it-works/">how it works</a>, <a href="/refund-policy/">refund policy</a> and <a href="/disclaimer/">disclaimer</a>.</p>`,
    faqs: [
      ["Is online istikhara valid?", "The prayer is yours and is valid wherever you pray it. Online guidance is advice and dua, not a substitute for your own istikhara."],
    ],
    service: "islamic-consultation",
    related: ["can-someone-else-do-istikhara-for-you", "istikhara-vs-dua-vs-mashwara"],
  },
  {
    slug: "istikhara-vs-dua-vs-mashwara",
    category: "online-guidance",
    title: "Istikhara vs Dua vs Mashwara: How the Three Work Together",
    h1: "Istikhara, Dua and Mashwara: How They Work Together",
    description:
      "Istikhara asks Allah for what is best, dua asks for any need, and mashwara asks wise people. Learn how to use all three in a decision.",
    updated: "2026-12-02",
    minutes: 4,
    answer:
      "Dua asks Allah for any need, istikhara asks Him to choose what is best between options, and mashwara asks wise people for advice. A good decision uses all three.",
    body: `
<h2>Dua</h2>
<p>Dua is asking Allah for anything: ease, health, provision, forgiveness. It needs no set form or time, and you can make it in any language.</p>
<h2>Istikhara</h2>
<p>Istikhara is a specific prayer and dua for a specific decision (${hadith}). You ask Allah to decree the matter if it is good for you, and to turn it away if it is not.</p>
<h2>Mashwara</h2>
<p>Mashwara is consultation. The Quran praises believers whose affairs are by mutual consultation (${ayah("42:38")}) and tells the Prophet ﷺ to consult them (${ayah("3:159")}).</p>
<h2>A table to compare them</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Dua</th><th>Istikhara</th><th>Mashwara</th></tr></thead>
<tbody>
<tr><td>Asks</td><td>Allah</td><td>Allah</td><td>Wise people</td></tr>
<tr><td>For</td><td>Any need</td><td>A choice between options</td><td>Facts and experience</td></tr>
<tr><td>Form</td><td>Free</td><td>Two rakats and a dua</td><td>Conversation</td></tr>
</tbody></table></div>
<h2>How to use all three</h2>
<ol>
<li>Make dua for ease and clarity.</li>
<li>Gather information and consult people you trust.</li>
<li>Pray istikhara on the specific decision.</li>
<li>Act on the clearest, easiest option and rely on Allah (${ayah("3:159")}).</li>
</ol>`,
    service: "islamic-consultation",
    related: ["what-is-istikhara", "is-istikhara-sunnah-or-wajib"],
  },
];

export const guides: Guide[] = [...coreGuides, ...guidesExtra1, ...guidesExtra2];

// Most useful guides, linked from every page sidebar to spread internal links.
export const popularSlugs = [
  "what-is-istikhara",
  "how-istikhara-dua-word-by-word",
  "do-you-need-a-dream-after-istikhara",
  "how-to-choose-a-trustworthy-online-istikhara-service",
];
export const popularGuides = (exclude?: string) =>
  popularSlugs.filter((s) => s !== exclude).map((s) => guides.find((g) => g.slug === s)).filter((g): g is Guide => Boolean(g));

// Curated topic-to-guide mapping so every service and core info page links to relevant guides.
const SERVICE_GUIDES: Record<string, string[]> = {
  "online-istikhara": [
    "what-is-istikhara",
    "how-many-days-to-pray-istikhara",
    "istikhara-during-menstruation",
    "can-someone-else-do-istikhara-for-you",
  ],
  "istikhara-for-marriage": [
    "istikhara-between-two-proposals",
    "questions-to-ask-before-accepting-a-rishta",
    "duas-for-good-rishta-and-spouse",
    "what-to-do-when-istikhara-result-is-unclear",
  ],
  "istikhara-for-love-marriage": [
    "pasand-ki-shadi-convincing-parents-halal-way",
    "questions-to-ask-before-accepting-a-rishta",
    "istikhara-between-two-proposals",
    "istikhara-vs-dua-vs-mashwara",
  ],
  "istikhara-for-business-career": [
    "istikhara-for-job-and-study-abroad",
    "istikhara-for-business-and-property",
    "qurani-duas-for-rizq-and-debt-relief",
    "istikhara-vs-dua-vs-mashwara",
  ],
  "quran-and-dua-guidance": [
    "rohani-ilaj-in-islam-sunnah-guide",
    "how-to-do-self-ruqyah-at-home",
    "ayat-al-kursi-and-four-quls-routine",
    "duas-for-anxiety-and-peace-of-heart",
  ],
  "waiting-for-a-rishta": [
    "duas-for-good-rishta-and-spouse",
    "questions-to-ask-before-accepting-a-rishta",
    "what-to-do-when-istikhara-result-is-unclear",
    "best-times-for-dua-in-islam",
  ],
  "marriage-guidance": [
    "duas-for-husband-wife-love-and-harmony",
    "resolving-family-disputes-islamic-way",
    "duas-for-anxiety-and-peace-of-heart",
    "istikhara-vs-dua-vs-mashwara",
  ],
  "family-disputes": [
    "resolving-family-disputes-islamic-way",
    "duas-for-husband-wife-love-and-harmony",
    "istikhara-vs-dua-vs-mashwara",
    "rohani-ilaj-in-islam-sunnah-guide",
  ],
  "wazaif-and-duas": [
    "what-is-a-wazifa-in-islam",
    "surah-yaseen-waqiah-mulk-daily-routine",
    "qurani-duas-for-rizq-and-debt-relief",
    "short-morning-evening-adhkar-list",
  ],
  "islamic-consultation": [
    "how-to-choose-a-trustworthy-online-istikhara-service",
    "istikhara-vs-dua-vs-mashwara",
    "rohani-ilaj-in-islam-sunnah-guide",
    "can-someone-else-do-istikhara-for-you",
  ],
  "salat-al-istikhara": [
    "how-istikhara-dua-word-by-word",
    "how-many-days-to-pray-istikhara",
    "best-time-for-istikhara",
    "istikhara-during-menstruation",
  ],
  "how-it-works": [
    "can-someone-else-do-istikhara-for-you",
    "how-to-choose-a-trustworthy-online-istikhara-service",
    "what-is-istikhara",
    "rohani-ilaj-in-islam-sunnah-guide",
  ],
};

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const guidesIn = (category: string) => guides.filter((g) => g.category === category);
export const guidesFor = (service: string) => {
  const mapped = SERVICE_GUIDES[service];
  if (mapped) return mapped.map(getGuide).filter((g): g is Guide => Boolean(g));
  return guides.filter((g) => g.service === service);
};
