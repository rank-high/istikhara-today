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
    updated: "2026-12-11",
    kind: "service",
    label: "Online Istikhara",
    h1: "Online Istikhara: Guidance for Pakistan, UK & Worldwide",
    urdu: "آن لائن استخارہ",
    title: "Online Istikhara Service (PK & UK) | Istikhara Today",
    description:
      "Online istikhara guidance for Pakistan, UK and worldwide on marriage, work and family decisions. Consult Scholar Haider Shah by phone or WhatsApp.",
    image: img("07/istikharatoday.com.webp?v=3", "Online istikhara guidance for home, marriage and job decisions"),
    body: `
<p><strong>Online istikhara</strong> helps you seek Allah's guidance on a permissible decision when you cannot meet a knowledgeable scholar face to face. Whether you are in Pakistan, the United Kingdom, Europe, North America or the Gulf, you can contact Istikhara Today by phone or WhatsApp, explain your matter calmly, and receive Quran-and-Sunnah-grounded religious advice to consider.</p>
<h2>What istikhara is and why the Prophet ﷺ taught it</h2>
<p>Istikhara means asking Allah for what is good (<em>khayr</em>). The Prophet ﷺ taught his companions to pray istikhara in all their affairs just as he taught them a surah of the Quran: two units of voluntary prayer followed by a specific dua (${hadith}).</p>
<p>Istikhara is not fortune telling and does not reveal the unseen. It is a sincere act of worship in which a believer hands a decision to Allah while combining prayer with careful research and trusted advice (<em>mashwara</em>).</p>
<h2>Online istikhara for Pakistan, the UK and overseas</h2>
<p>Many individuals and families living in <strong>Lahore, Karachi, Islamabad</strong> or across the UK in <strong>Manchester, London, Birmingham and Bradford</strong> need a calm, honest Islamic sounding board in a language they feel comfortable speaking.</p>
<ul>
<li><strong>Pakistan desk (Lahore, PKT):</strong> Direct phone and WhatsApp support in Urdu, Roman Urdu and English.</li>
<li><strong>UK desk (Manchester, GMT/BST):</strong> Dedicated UK mobile and WhatsApp number (07865 735327) convenient for British Muslims and European time zones.</li>
<li><strong>Worldwide consultations:</strong> Overseas callers from the USA, Canada, UAE, Saudi Arabia and Australia can message on WhatsApp with their local time zone.</li>
</ul>
<h2>How our online istikhara works</h2>
<ol>
<li><strong>Contact us</strong> on WhatsApp or by phone and ask about timing and any fee before you start.</li>
<li><strong>Share your matter</strong> in your own words, in Urdu, Roman Urdu or English.</li>
<li><strong>Receive guidance</strong>, with authentic duas to read, clear Islamic principles and practical points to think about.</li>
</ol>
<p>The Sunnah is for you to pray istikhara yourself. We strongly encourage you to pray it using our <a href="/salat-al-istikhara/">step-by-step Salat al-Istikhara guide</a>, while Scholar Haider Shah advises you, answers your questions and makes dua for you.</p>
<h2>Decisions people bring to us</h2>
<ul>
<li><a href="/istikhara-for-marriage/">Marriage and rishta proposals (shadi ke liye istikhara)</a></li>
<li><a href="/istikhara-for-love-marriage/">Love marriage (pasand ki shadi)</a></li>
<li><a href="/istikhara-for-business-career/">Jobs, business partnerships, property and study abroad</a></li>
<li><a href="/family-disputes/">Family disagreements and reconciliation</a></li>
</ul>
<h2>What you need to send</h2>
<ul>
<li>Your first name and the specific question or decision you are weighing.</li>
<li>A short background: who is involved and what has happened so far.</li>
<li>Your city or country, preferred language and any deadline for your decision.</li>
</ul>
<p>Share only what is needed. Never send bank details, passwords or identity documents.</p>
<h2>How the guidance is explained</h2>
<p>You do not need a dream for istikhara to count. Many people reflect on how matters unfold, whether doors open smoothly or keep meeting clear obstacles, and what wise people advise. We never predict the future or promise any outcome. The final decision always stays with you.</p>`,
    faqs: [
      ["Is a dream required after istikhara?", "No. The hadith of istikhara does not mention a dream. Think about how matters unfold and combine this with good advice."],
      ["Can someone else do istikhara for me?", "The Prophet ﷺ taught it to the person who has the decision to make, so pray it yourself. Others can advise you and make dua for you."],
      ["Can I contact Istikhara Today from the UK or abroad?", "Yes. We have a UK WhatsApp and phone desk (Manchester, 07865 735327) and a Pakistan desk (Lahore, +92 302 9290111), serving Muslims worldwide."],
      ["Can I repeat istikhara?", "Yes. You may repeat it if you still feel unsure. There is no fixed number of times in the hadith of istikhara."],
      ["Is online istikhara free?", "Ask us about any fee on WhatsApp before you start. Praying your own istikhara costs nothing, and all guides on this website are free."],
    ],
    related: ["salat-al-istikhara", "istikhara-for-marriage", "istikhara-for-business-career"],
  },
  {
    slug: "istikhara-for-marriage",
    updated: "2026-12-11",
    kind: "service",
    label: "Istikhara for Marriage",
    h1: "Istikhara for Marriage and Rishta Proposals",
    urdu: "شادی کے لیے استخارہ",
    title: "Istikhara for Marriage & Rishta | Istikhara Today",
    description:
      "Deciding on a rishta? Learn how istikhara for marriage works, what details to share, how to weigh the outcome and what to do when family members disagree.",
    body: `
<p><strong>Istikhara for marriage</strong> (<em>shadi ke liye istikhara</em>) is for the decisive moment when a rishta proposal is on the table and you want Allah's guidance before saying yes or no. Whether it is an arranged family proposal or someone you met through community channels in Pakistan, the UK or abroad, combining sincere prayer with honest enquiry brings clarity.</p>
<h2>Why seek istikhara before nikah</h2>
<p>Marriage shapes your faith, your daily peace and your future family. The Quran describes marriage as a sign of Allah meant to bring tranquillity, love and mercy between husband and wife (${ayah("30:21")}). Because we only see the surface of another person or family, istikhara admits our limited knowledge and asks Allah to decree the match only if it is good for our religion, livelihood and long-term outcome (${hadith}).</p>
<h2>Details helpful to prepare before you decide</h2>
<ul>
<li>First names of both people and how the rishta proposal came about.</li>
<li>What you have already verified about the person's character, prayer habits, honesty and temperament.</li>
<li>Key practical compatibility points: living arrangements, work, finances and family expectations.</li>
<li>Your main question, hesitation or concern so you can name it clearly in your dua and consultation.</li>
</ul>
<h2>How to read the outcome calmly</h2>
<p>After praying two rakats and reciting the istikhara dua, notice whether practical steps move forward with ease or repeatedly stall for clear, concrete reasons. Pay attention to whether your heart settles once facts are verified. Do not rely on one dream, a colour or an anxious mood alone. Weigh prayer alongside real evidence about character and religion.</p>
<h2>Istikhara and mashwara together</h2>
<p>Istikhara asks Allah; <em>mashwara</em> (consultation) asks wise, trustworthy people (${ayah("3:159")}). Speak discreetly to people who actually know the other family—neighbours, colleagues or respected community elders. Meet within Islamic limits and ask direct, respectful questions about values, responsibilities and future goals.</p>
<h2>When families disagree over a rishta</h2>
<p>Listen carefully to the real reason behind a parent's or relative's hesitation. Some concerns reflect genuine wisdom about character or stability, while others stem from cultural pressure or assumptions. In Islam, both bride and groom must give free, informed consent for a nikah to be valid, and nobody should be pressured or forced into marriage.</p>
<h2>How Scholar Haider Shah can support you</h2>
<p>You should always pray your own marriage istikhara first. If you would like a calm Islamic consultation in English, Urdu or Roman Urdu to talk through family concerns, compare two proposals, or choose authentic Quranic duas, you can reach our Pakistan or UK WhatsApp desk. We share honest religious guidance with no promises about any outcome.</p>`,
    faqs: [
      ["How long should I wait after marriage istikhara?", "There is no fixed waiting period in the Sunnah. Continue your enquiries, repeat the prayer if needed and decide once the facts are clear."],
      ["Should both families do istikhara?", "Anyone with a genuine part in the decision may pray it, including parents, while the bride and groom should each pray istikhara for themselves."],
      ["What if I have two marriage proposals?", "Pray istikhara about one clearly named proposal at a time, and compare religion, character and compatibility honestly."],
      ["Does a bad dream mean I must reject the rishta?", "No. Dreams are not a requirement or legal proof in istikhara. Always weigh verified facts, family counsel and ease of affairs together."],
    ],
    related: ["istikhara-for-love-marriage", "waiting-for-a-rishta", "salat-al-istikhara"],
  },
  {
    slug: "istikhara-for-love-marriage",
    updated: "2026-12-11",
    kind: "service",
    label: "Istikhara for Love Marriage",
    h1: "Istikhara for a Love Marriage, Done the Halal Way",
    urdu: "پسند کی شادی کے لیے استخارہ",
    title: "Istikhara for Love Marriage | Istikhara Today",
    description:
      "Istikhara for love marriage (pasand ki shadi): seek Allah's guidance, speak to parents with respect and keep every step within authentic Islamic limits.",
    image: img("07/LOVE-MARRIAGE-01.webp?v=3", "Istikhara for love marriage"),
    body: `
<p>Wanting to marry a particular person is a natural human feeling. <strong>Istikhara for love marriage</strong> (<em>pasand ki shadi ke liye istikhara</em>) is a sincere prayer asking Allah whether marrying that specific person is truly good for your faith, your peace and your future—and asking Him for strength to accept whichever path He chooses for you.</p>
<h2>Is love marriage allowed in Islam?</h2>
<p>Choosing the person you wish to marry is permissible in Islam when the interaction remains within halal boundaries and the nikah fulfills its proper conditions, including the free consent of both spouses and the appropriate role of the guardian (<em>wali</em>). Because detailed fiqh rulings can vary slightly across scholarly schools, ask a qualified scholar about your exact situation rather than relying on rumours.</p>
<h2>Why istikhara matters even more when emotions are strong</h2>
<p>When you already feel attached to someone, it is easy to overlook warning signs about anger, honesty, religious practice or long-term compatibility. Praying Salat al-Istikhara (${hadith}) invites you to step back, set personal desire aside for a few minutes and genuinely say: <em>"O Allah, if this match is good for my deen and life, make it easy; if not, turn it away and make me content."</em></p>
<h2>Guidance before you speak to your parents</h2>
<ul>
<li>Pray istikhara yourself first and ask Allah for wisdom and softness in family conversations.</li>
<li>Gather clear, honest facts about the person's character, livelihood, family background and readiness for marriage.</li>
<li>Choose a calm moment to speak respectfully with your parents—never through ultimatums or secrecy.</li>
</ul>
<h2>When your family is against a pasand ki shadi</h2>
<ul>
<li>Listen patiently to what worries them and address specific concerns with calm facts.</li>
<li>Involve a respected elder, relative or local imam who can mediate fairly without escalating conflict.</li>
<li>Give parents time to process the news while keeping your manners and ties of kinship intact (${ayah("17:23")}).</li>
</ul>
<h2>A Quranic dua for a righteous spouse</h2>
<p>A widely recited Quranic dua for a blessed home is: <em>"Our Lord, grant us from among our spouses and offspring comfort to our eyes"</em> (${ayah("25:74")}). Combine this with regular prayer and patience.</p>
<h2>What we never do</h2>
<p>We do not offer anything meant to control another person's mind, force a parent's approval or override anyone's free will. A valid nikah must be freely chosen. Be open to the possibility that istikhara turns you away from a match you wanted: <em>"perhaps you dislike a thing and it is good for you"</em> (${ayah("2:216")}).</p>`,
    faqs: [
      ["Can istikhara make someone agree to marry me?", "No. Istikhara is a prayer asking Allah for what is best for you. It does not control another person's will or feelings."],
      ["Does the other person need to know I prayed istikhara?", "No. Istikhara is your private prayer to Allah. Marriage itself, however, requires both people's free and informed consent."],
      ["What if my parents refuse a love marriage proposal?", "Stay respectful, understand their reasons honestly, involve a wise mediator if helpful, and keep making dua for clarity and ease."],
      ["What if the result seems negative?", "Take clear obstacles seriously, consult trusted people and do not force the matter. Ask Allah for something better and peace of heart."],
    ],
    related: ["istikhara-for-marriage", "waiting-for-a-rishta", "family-disputes"],
  },
  {
    slug: "istikhara-for-business-career",
    updated: "2026-12-11",
    kind: "service",
    label: "Business and Career Istikhara",
    h1: "Istikhara for Career, Business and Money Choices",
    urdu: "کاروبار اور نوکری کے لیے استخارہ",
    title: "Business & Career Istikhara | Istikhara Today",
    description:
      "Istikhara for a job offer, business partnership, property purchase or study abroad. Seek Islamic guidance and pair it with sensible due diligence.",
    image: img("07/istikhara-for-job-01.webp?v=4", "Istikhara guidance for job decisions"),
    body: `
<p>Work, business and financial choices affect your whole household for years. <strong>Istikhara for business</strong>, a job switch, property purchase or moving abroad asks Allah for barakah and clarity alongside your own careful research and professional checks.</p>
<h2>Job offers and career changes</h2>
<p>Before accepting a new role or leaving a stable position, verify that the work itself is halal, review the written contract, check working hours and understand the long-term growth path. Once you have real facts in front of you, pray Salat al-Istikhara (${hadith}) naming that specific job offer and observe how smoothly negotiations and next steps unfold.</p>
<h2>Business partnerships and new ventures</h2>
<p>Many disputes between friends and relatives begin because business terms were left verbal. Before signing or investing:</p>
<ul>
<li>Put every term in writing: capital shares, daily responsibilities, profit and loss splits, and exit rules (${ayah("2:282")}).</li>
<li>Check your partner's track record with past clients, suppliers and commitments.</li>
<li>Start with manageable risk and never invest emergency funds you cannot afford to lose.</li>
</ul>
<p>Istikhara supports sound judgment; it never replaces written contracts or financial due diligence.</p>
<h2>Buying or selling property</h2>
<p>Whether you are buying a house in the UK, a plot in Pakistan or commercial space, verify title deeds independently through a qualified property lawyer or conveyancer. Be cautious of high-pressure sales tactics demanding urgent cash deposits before documents are checked.</p>
<h2>Moving or studying abroad</h2>
<p>Relocating for a degree or work visa involves major costs and family separation. Check official government visa rules, calculate realistic living expenses, verify university or employer credibility, consult your family, and pray istikhara on the concrete option.</p>
<h2>Rizq, effort and tawakkul</h2>
<p>The Quran reminds believers to remain mindful of Allah and place their trust in Him (${ayah("65:2-3")}). Tawakkul means tying your camel first—doing thorough homework, taking qualified legal or financial advice, and then relying on Allah for provision and barakah. Our online consultation provides religious guidance only, never investment predictions or financial advice.</p>`,
    faqs: [
      ["Can istikhara tell me if an investment will profit?", "No. Istikhara is a prayer for guidance, not a financial forecast. Always take qualified financial advice and manage risk carefully."],
      ["Can I pray istikhara when choosing between two job offers?", "Yes. Compare salary, halal nature, growth and family impact first, then pray istikhara for one clearly named offer at a time."],
      ["Should I do istikhara for every small daily choice?", "Istikhara is meant for permissible matters where you must make a meaningful choice. You do not need it for obligatory duties or forbidden acts."],
    ],
    related: ["online-istikhara", "wazaif-and-duas", "islamic-consultation"],
  },
  {
    slug: "quran-and-dua-guidance",
    updated: "2026-12-11",
    kind: "service",
    label: "Quran and Dua Guidance",
    h1: "Guidance on Quran Recitation and Daily Duas",
    urdu: "قرآن اور دعا سے متعلق رہنمائی",
    title: "Quran and Dua Guidance Online | Istikhara Today",
    description:
      "Religious guidance on Quran recitation, Sunnah spiritual care, daily duas and morning-evening adhkar by phone or WhatsApp. Faith advice, not medical care.",
    image: img("07/quran-and-dua.webp", "Hand holding the Quran", 700),
    body: `
<p>In seasons of stress, grief or uncertainty, turning back to the Book of Allah and authentic Prophetic duas steadies the heart. <em>"Unquestionably, by the remembrance of Allah hearts are assured"</em> (${ayah("13:28")}). At Istikhara Today, we provide calm, structured <strong>Quran and dua guidance</strong> rooted strictly in authentic sources—without superstition, fear or unverified rituals.</p>
<h2>What our Quran and dua guidance covers</h2>
<ul>
<li>Choosing authentic surahs and Masnoon duas suited to your daily schedule.</li>
<li>Understanding the translation and meaning of what you recite so worship stays mindful rather than mechanical.</li>
<li>Building a realistic daily routine anchored around the five obligatory prayers.</li>
<li>Learning authentic Sunnah self-ruqyah and protection adhkar you can recite yourself at home.</li>
</ul>
<h2>A simple, sustainable Sunnah daily routine</h2>
<p>Consistency matters more than overwhelming lists. A balanced daily foundation open to every Muslim includes:</p>
<ol>
<li><strong>Five daily prayers on time:</strong> The core anchor of spiritual peace and discipline.</li>
<li><strong>Ayat al-Kursi (${ayah("2:255")}):</strong> Recited after obligatory prayers and before sleeping.</li>
<li><strong>The Three Quls (Al-Ikhlas, Al-Falaq, An-Nas):</strong> Recited morning, evening and before sleep for Allah's protection.</li>
<li><strong>Morning and evening adhkar:</strong> Brief Prophetic remembrances after Fajr and Asr asking for wellbeing, forgiveness and ease.</li>
<li><strong>Unhurried Quran recitation:</strong> Even ten minutes daily with translation builds deep familiarity with Allah's guidance.</li>
</ol>
<h2>Our boundaries: faith support, not medical treatment</h2>
<p>Quran recitation and dua are acts of worship and spiritual comfort. They are <strong>not</strong> a replacement for medical, psychological or psychiatric care. If you experience persistent physical illness, severe anxiety, low mood or sleep disruption, please consult a qualified doctor or licensed mental health professional and continue prescribed treatment. In an emergency, contact your local emergency services immediately.</p>`,
    faqs: [
      ["Can I read these Quranic verses and duas myself?", "Yes. Every Muslim can recite the Quran, self-ruqyah and authentic adhkar directly. You do not need permission from anyone to worship Allah."],
      ["How is this different from unverified spiritual remedies?", "We only share authentic verses from the Quran and verified Sunnah duas, with clear references, and we never use fear, amulets or outcome claims."],
      ["Do you promise any specific result?", "No. Dua is worship, and every outcome belongs solely to Allah."],
    ],
    related: ["wazaif-and-duas", "salat-al-istikhara", "islamic-consultation"],
  },
  {
    slug: "waiting-for-a-rishta",
    updated: "2026-12-11",
    kind: "service",
    label: "Waiting for a Rishta",
    h1: "Waiting for the Right Rishta: Patience, Dua and Practical Steps",
    urdu: "رشتے کے انتظار میں رہنمائی",
    title: "Waiting for a Rishta: Duas & Advice | Istikhara Today",
    description:
      "Waiting for the right rishta? Read practical and Islamic advice, Quranic duas for a good spouse and calm family guidance. No outcome is promised.",
    body: `
<p>Waiting months or years for the right marriage proposal can feel exhausting, especially when well-meaning relatives keep asking personal questions. Remember first that a delay in marriage is part of Allah's timing and wisdom—it is not a measure of your worth or faith.</p>
<h2>Common practical reasons proposals stall</h2>
<p>Alongside making dua, it helps to examine practical barriers honestly as a family:</p>
<ul>
<li>Narrow filters around caste, exact city, appearance or salary that automatically rule out kind, practising people.</li>
<li>Slow follow-up when a genuine enquiry arrives, or relying on only one informal contact.</li>
<li>Unspoken disagreements between parents and the person marrying about what matters most.</li>
<li>Fear caused by negative stories or rumours about "blockages" instead of taking steady, dignified steps.</li>
</ul>
<h2>Authentic Quranic duas while waiting for a good spouse</h2>
<p>Keep your five daily prayers steady, give charity as you are able, seek forgiveness often and pour out your heart to Allah in your own language. Two deeply loved Quranic duas are:</p>
<ul>
<li><strong>Dua of Prophet Musa عليه السلام (${ayah("28:24")}):</strong> <em>"My Lord, indeed I am, for whatever good You would send down to me, in need."</em></li>
<li><strong>Dua for a comforting home (${ayah("25:74")}):</strong> Asking Allah for spouses and offspring who are the coolness of our eyes.</li>
</ul>
<h2>Practical family steps that respect dignity</h2>
<p>Sit together calmly and write down three core priorities—faith, character and kindness—separating essentials from cultural extras. Broaden trustworthy channels through mosques, reputable community networks or respected family friends. When a concrete proposal arrives, pray <a href="/istikhara-for-marriage/">istikhara for marriage</a> and verify character carefully.</p>
<h2>How we can help</h2>
<p>If you or your parents want calm Islamic advice on navigating expectations, choosing authentic duas and staying hopeful without falling for superstitious claims, you can talk with Scholar Haider Shah by phone or WhatsApp. We offer honest religious guidance and make no promise about marriage timing.</p>`,
    faqs: [
      ["Is there a wazifa that guarantees marriage within a fixed number of days?", "No. Authentic dua and practical effort are strongly encouraged in Islam, but the exact timing of marriage belongs to Allah alone."],
      ["Should I pray istikhara before any proposal exists?", "Salat al-Istikhara is prayed for a specific decision or proposal. While waiting, make general dua and pray Tahajjud or Salat al-Hajah."],
      ["How do we deal with hurtful comments from relatives?", "Protect your peace politely, avoid internalising cultural pressure, and remind yourself that a rushed wrong match causes far more hardship than patient waiting."],
    ],
    related: ["istikhara-for-marriage", "istikhara-for-love-marriage", "wazaif-and-duas"],
  },
  {
    slug: "marriage-guidance",
    updated: "2026-12-11",
    kind: "service",
    label: "Marriage Guidance",
    h1: "Islamic Guidance for Marriage Difficulties",
    urdu: "ازدواجی زندگی میں رہنمائی",
    title: "Marriage Guidance in Islam: Calmer Homes | Istikhara Today",
    description:
      "Islamic guidance for couples: causes of marital conflict, duas for love and mercy, calmer conversations and handling in-law tension. No outcome is promised.",
    image: img("07/istikhara-home-problems-01.webp?v=3", "Istikhara guidance for family and home decisions"),
    body: `
<p>Every marriage goes through stressful seasons. Disagreements do not automatically mean a marriage has failed; what shapes a home is how husband and wife treat each other during conflict. The Quran places tranquillity, love and mercy at the centre of married life (${ayah("30:21")}) and commands spouses to live together with fairness and kindness (${ayah("4:19")}).</p>
<h2>Common sources of marital strain</h2>
<ul>
<li>Financial pressure, differing spending habits or unspoken expectations about household duties.</li>
<li>Extended-family and in-law boundaries where private matters are shared too widely.</li>
<li>Exhaustion, lack of quality time and harsh words spoken in moments of anger.</li>
<li>Unchecked suspicion or holding on to past mistakes instead of repairing trust.</li>
</ul>
<h2>Islamic habits for calmer conversations</h2>
<ul>
<li><strong>Speak when calm:</strong> Discuss one specific issue when both of you are rested, rather than raising ten old grievances in an argument.</li>
<li><strong>Guard your tongue:</strong> Describe your own feelings and needs clearly without insults, sarcasm or shaming each other's parents.</li>
<li><strong>Pause before escalation:</strong> If anger rises, follow the Prophetic advice to pause, sit down, make wudu and revisit the topic later.</li>
<li><strong>Make dua for each other:</strong> Recite ${ayah("25:74")} regularly and ask Allah to soften both hearts.</li>
</ul>
<h2>Fair arbitration and professional counselling</h2>
<p>When a couple cannot resolve recurring conflict alone, the Quran recommends bringing one fair, trustworthy arbiter from each family to seek reconciliation (${ayah("4:35")}). Speaking with a qualified Muslim marriage counsellor can also provide practical communication tools alongside Islamic guidance.</p>
<h2>Your safety always comes first</h2>
<p>Islam strictly forbids oppression and harm. If there is physical violence, threats or ongoing abuse, contact the police or local emergency services and reach out to a trusted person or support service immediately. No dua, wazifa or advice should ever be used to keep anyone in danger.</p>`,
    faqs: [
      ["Can you help if only one spouse wants to seek guidance?", "Yes. One person can ask for Islamic advice on patience, communication and boundaries. We cannot promise any change in the other person."],
      ["Do you provide legal advice on divorce or khula?", "No. We share general Islamic principles on marriage and reconciliation. For legal rights, custody or formal divorce procedures, consult a qualified family lawyer and local Shariah council."],
      ["Can dua and counselling work together?", "Yes. Turning to Allah in dua while learning healthier communication skills with a qualified counsellor is both Islamically sound and practical."],
    ],
    related: ["family-disputes", "islamic-consultation", "wazaif-and-duas"],
  },
  {
    slug: "family-disputes",
    updated: "2026-12-11",
    kind: "service",
    label: "Family Disputes",
    h1: "Family Disagreements: An Islamic Approach",
    urdu: "خاندانی جھگڑوں کا حل",
    title: "Family Disputes & Reconciliation | Istikhara Today",
    description:
      "Islamic guidance on sibling, inheritance and parent-child disagreements, with authentic duas and practical steps toward fair reconciliation (sulh).",
    image: img("07/family-problems-01.webp?v=3", "Istikhara guidance for family disagreements"),
    body: `
<p>Family tension hurts more than conflict with strangers because kinship ties are meant to be a source of mercy and support. Allah reminds us that the believers are brothers and commands us to make peace between them with justice (${ayah("49:10")}). Maintaining family ties (<em>silah rahmi</em>) starts with fairness, honesty and restraint at home.</p>
<h2>Sibling and inheritance disputes</h2>
<p>Property and estate disagreements are one of the most frequent causes of lifelong rifts between brothers and sisters. Inheritance shares are clearly defined in the Quran (${ayah("4:11-12")}), and denying any heir—especially daughters or sisters—their rightful share is a serious wrong. Have the estate reviewed transparently by both a qualified Islamic scholar and a licensed lawyer, and document all settlements clearly in writing.</p>
<h2>Parents, adult children and in-laws</h2>
<p>Islam gives parents a high station of honour, requiring children to speak with gentleness and care (${ayah("17:23")}). At the same time, parents strengthen family harmony when they listen fairly, avoid taking sides hastily and respect the healthy privacy of married children.</p>
<h2>Practical steps towards reconciliation (Sulh)</h2>
<ul>
<li><strong>Stop the gossip loop:</strong> Avoid repeating third-hand remarks or assuming bad intentions before verifying facts directly (${ayah("49:12")}).</li>
<li><strong>Choose a neutral mediator:</strong> Agree on one respected, impartial elder or scholar whom both sides trust.</li>
<li><strong>Take one dignified first step:</strong> A brief salam, message or Eid greeting can break years of silence without sacrificing self-respect.</li>
<li><strong>Make dua for guidance:</strong> Pray for fairness, softened hearts and barakah for everyone involved.</li>
</ul>
<h2>When healthy boundaries are necessary</h2>
<p>Reconciliation requires honesty, not accepting ongoing abuse or financial exploitation. If one side refuses dialogue or causes harm, keep your own speech fair, fulfil your clear Islamic duties, maintain safe boundaries and seek qualified legal or professional support where needed.</p>`,
    faqs: [
      ["What if the other side refuses to talk or reconcile?", "Keep your own conduct honest and dignified, leave the door open for polite salam, make dua for them, and protect your household from harm."],
      ["Can you calculate exact Islamic inheritance shares?", "We share general religious guidance on fairness and reconciliation. For formal estate division, consult a specialist Mufti and a qualified probate lawyer."],
      ["Does maintaining kinship mean tolerating disrespect or harm?", "No. Silah rahmi means keeping basic goodwill and fairness without enabling oppression; respectful boundaries are permitted in Islam."],
    ],
    related: ["marriage-guidance", "islamic-consultation", "online-istikhara"],
  },
  {
    slug: "wazaif-and-duas",
    updated: "2026-12-11",
    kind: "service",
    label: "Wazaif and Duas",
    h1: "Wazaif and Duas for Everyday Life",
    urdu: "قرآنی وظائف اور دعائیں",
    title: "Qurani Wazaif and Masnoon Duas | Istikhara Today",
    description:
      "Authentic Qurani wazaif and Masnoon duas from the Quran and Sunnah for provision, family, peace and protection, with sources. No outcome is promised.",
    body: `
<p>A <strong>wazifa</strong> simply means a regular daily routine of Quran recitation, dhikr or dua. Unfortunately, many unverified formulas circulate online promising instant outcomes. Every recitation listed here is drawn directly from the <strong>Quran and authentic Sunnah</strong>. Remember that wazaif are acts of worship and closeness to Allah—never mechanical spells that force a specific result.</p>
<h2>Seeking forgiveness (Istighfar) and provision (Rizq)</h2>
<p>Many Muslims keep a daily habit of sincere <em>istighfar</em> (<em>Astaghfirullah</em>), reflecting on the Quranic verses in Surah Nuh about seeking Allah's forgiveness and turning back to Him (${ayah("71:10-12")}). Pair regular dua for halal rizq with honest work, learning skills and responsible budgeting.</p>
<h2>Quranic dua for marriage and family harmony</h2>
<p><span class="urdu" lang="ar" dir="rtl">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</span> (${ayah("25:74")})</p>
<p>Meaning: <em>"Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us an example for the righteous."</em></p>
<h2>Prophetic dua in times of hardship or illness</h2>
<p>The Quranic dua of Prophet Ayyub عليه السلام (${ayah("21:83")}) and the dua of Prophet Yunus عليه السلام (${ayah("21:87")}) are recited by Muslims worldwide during trials and illness. Keep in mind that dua complements medical care and never replaces seeing a qualified doctor.</p>
<h2>Daily protection and peace of heart</h2>
<ul>
<li><strong>Ayat al-Kursi (${ayah("2:255")}):</strong> After each fard prayer and before sleep.</li>
<li><strong>Last two verses of Surah al-Baqarah (${ayah("2:285-286")}):</strong> Recited at night for sufficiency and mercy.</li>
<li><strong>Surah al-Ikhlas, al-Falaq and an-Nas:</strong> Morning, evening and bedtime protection.</li>
<li><strong>Short morning and evening adhkar:</strong> Authentic Sunnah remembrances for gratitude and safety.</li>
</ul>
<h2>How to keep your daily routine consistent</h2>
<p>Choose two or three authentic recitations you understand and attach them to Fajr, Maghrib or bedtime. The Prophet ﷺ taught that the deeds most beloved to Allah are those done consistently, even if small.</p>`,
    faqs: [
      ["Do I need special permission (ijazah) to read Quranic duas?", "No. Quranic verses and authentic Prophetic adhkar are open to every Muslim without needing anyone's permission."],
      ["Are specific counts required for a wazifa to work?", "Follow counts only where an authentic hadith mentions them (such as 33 times SubhanAllah, Alhamdulillah, Allahu Akbar after prayer). Avoid superstitious rules."],
      ["Can I recite these duas in English or Urdu?", "Reciting Quranic verses in Arabic is best, and you may make personal dua in Urdu, English or any language you understand."],
    ],
    related: ["quran-and-dua-guidance", "waiting-for-a-rishta", "salat-al-istikhara"],
  },
  {
    slug: "islamic-consultation",
    updated: "2026-12-11",
    kind: "service",
    label: "Islamic Consultation",
    h1: "Online Islamic Consultation: Talk Through Your Matter",
    urdu: "آن لائن اسلامی مشاورت",
    title: "Online Islamic Consultation | Istikhara Today",
    description:
      "Online Islamic consultation with Scholar Haider Shah by phone or WhatsApp for Pakistan, UK and worldwide: marriage, family, career and dua guidance.",
    body: `
<p>Sometimes reading articles is not enough—you need to talk a personal decision through calmly with someone grounded in Islamic ethics. Our <strong>online Islamic consultation</strong> connects you with Scholar <strong>Haider Shah</strong> by phone or WhatsApp, whether you live in Pakistan, the United Kingdom or anywhere else in the world.</p>
<h2>Topics we advise on</h2>
<ul>
<li><strong>Marriage and rishta decisions:</strong> Weighing proposals, comparing options, involving parents respectfully and understanding marriage istikhara.</li>
<li><strong>Family and household tension:</strong> Applying Islamic principles of patience, fairness and reconciliation (<em>sulh</em>).</li>
<li><strong>Career, business and study choices:</strong> Pairing Salat al-Istikhara with halal checks and practical consultation (<em>mashwara</em>).</li>
<li><strong>Daily worship and spiritual routine:</strong> Choosing authentic Quranic duas, morning-evening adhkar and clearing up misconceptions about dreams or signs.</li>
</ul>
<h2>How a consultation works</h2>
<ol>
<li>Send a short WhatsApp message to our Pakistan desk (Lahore, PKT) or UK desk (Manchester, GMT/BST) stating your country, preferred language (English, Urdu or Roman Urdu) and a brief summary of your question.</li>
<li>We confirm available call or messaging times and clearly state any applicable fee before anything begins.</li>
<li>During the consultation, we listen carefully, share relevant Quran and Sunnah references and outline calm, practical points for you to weigh.</li>
</ol>
<h2>Privacy and honest boundaries</h2>
<p>Share only the details necessary for your question—never send passwords, bank details or ID documents. Review our <a href="/privacy/">privacy policy</a> to see how messages are handled. We never claim to know the unseen, never use fear-based pressure and never promise any specific outcome.</p>
<h2>When to consult another professional</h2>
<p>Religious consultation supports your faith and decision-making, but it does not replace specialist expertise. For medical or mental health concerns, speak with a qualified doctor or therapist; for contracts, inheritance, visas or investments, consult a licensed lawyer or financial adviser.</p>`,
    faqs: [
      ["Which languages are available for online Islamic consultation?", "You can communicate in English, Urdu or Roman Urdu by WhatsApp message or phone call."],
      ["Are fees explained before the consultation starts?", "Yes. We confirm timing, what is included and any applicable fee clearly before you decide whether to proceed."],
      ["Can overseas Muslims in the UK, USA, Canada or Gulf book a session?", "Yes. Simply message our UK or Pakistan WhatsApp desk with your city and local time zone so we can arrange a convenient slot."],
    ],
    related: ["online-istikhara", "marriage-guidance", "family-disputes"],
  },

  /* ---------------------------------------------------------------- guide and trust pages */
  {
    slug: "salat-al-istikhara",
    updated: "2026-12-11",
    kind: "info",
    label: "How to Pray Istikhara",
    h1: "How to Pray Salat al-Istikhara Step by Step",
    urdu: "نمازِ استخارہ کا طریقہ",
    title: "How to Pray Istikhara: Steps and Dua | Istikhara Today",
    description:
      "Pray Salat al-Istikhara step by step: wudu, two rakats and the istikhara dua in Arabic with transliteration and meaning, plus answers to common questions.",
    image: img("06/salat-al-Istikhara.webp?v=3", "Salat al-Istikhara steps", 800),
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
    updated: "2026-12-11",
    kind: "info",
    label: "How It Works",
    h1: "How to Get Istikhara Guidance From Us",
    title: "How It Works: Istikhara on WhatsApp | Istikhara Today",
    description:
      "Three clear steps to get online istikhara guidance from Scholar Haider Shah: contact our PK or UK desk, share your decision and receive sourced advice.",
    body: `
<p>We keep our consultation process simple, transparent and respectful so you always know what to expect before you begin.</p>
<h2>Three simple steps</h2>
<ol>
<li><strong>Contact our Pakistan or UK desk</strong> on WhatsApp or by phone. Mention your country and preferred language (English, Urdu or Roman Urdu), and ask about timing and any fee first.</li>
<li><strong>Explain your matter clearly</strong>—whether it is a marriage proposal, career move, business choice or family disagreement. Share only what is needed to understand the situation.</li>
<li><strong>Receive calm Islamic guidance</strong>, including relevant Quran and Sunnah references, authentic duas to recite yourself and practical points to reflect on alongside family consultation (<em>mashwara</em>).</li>
</ol>
<h2>What to expect from Istikhara Today</h2>
<ul>
<li><strong>Encouragement to pray yourself:</strong> We teach you how to pray Salat al-Istikhara yourself using our free <a href="/salat-al-istikhara/">step-by-step guide</a>.</li>
<li><strong>Clear fees up front:</strong> Nothing is charged without your prior agreement, and all payments are final as explained in our <a href="/refund-policy/">refund policy</a>.</li>
<li><strong>Honest Islamic boundaries:</strong> We offer religious guidance and dua only. We never predict the future, never promise outcomes and never make personal decisions on your behalf.</li>
</ul>
<p>Ready to reach out? <a href="/contact/">Go to the contact page</a> to message our Lahore (Pakistan) or Manchester (UK) office.</p>`,
    faqs: [
      ["Do I have to pay just to ask a question about how it works?", "No. You can message us on WhatsApp to ask about timing, process and any applicable fee before deciding whether to start."],
      ["How fast do you reply across Pakistan and UK time zones?", "We reply as promptly as possible during Pakistan (PKT) and UK (GMT/BST) hours; please mention your local time zone if you are calling from overseas."],
    ],
    related: ["online-istikhara", "faq", "contact"],
  },
  {
    slug: "faq",
    updated: "2026-12-11",
    kind: "info",
    label: "FAQ",
    h1: "Istikhara: Frequently Asked Questions",
    title: "Istikhara FAQ: Common Questions | Istikhara Today",
    description:
      "Clear, sourced answers to common questions about istikhara, dreams, repeating the prayer, UK & Pakistan contact, fees, privacy and online guidance.",
    body: `
<p>Below are plain-language answers to the questions people ask most often about praying Salat al-Istikhara, understanding results without myths, and contacting Istikhara Today from Pakistan, the UK or abroad. For deeper reading, explore our <a href="/guides/">complete istikhara guides library</a>.</p>`,
    faqs: [
      ["What does istikhara mean?", "Istikhara means asking Allah for what is good. In practice it is two voluntary rakats of prayer followed by the Prophetic istikhara dua (Sahih al-Bukhari 1162)."],
      ["Is istikhara compulsory (wajib) or Sunnah?", "It is a strongly recommended Sunnah (mustahabb), not compulsory. You are not sinful for skipping it, though it is a valuable habit before important choices."],
      ["Will I see a dream or a specific colour after istikhara?", "Not necessarily. The authentic hadith does not mention dreams or colours. Pay attention to ease, verified facts, trusted advice and peace of heart."],
      ["Can someone else perform istikhara on my behalf?", "The Sunnah is for the person facing the decision to pray istikhara themselves. Parents, relatives and scholars can advise you and make dua for you."],
      ["How many days should I pray istikhara?", "There is no fixed number of days in the Sunnah. You may pray once or repeat it on following days if you still feel genuinely undecided."],
      ["Can women pray istikhara during menstruation?", "During menstruation a woman does not pray the two rakats of salah, but she may recite the istikhara dua and ask Allah for guidance, then pray the full salah afterwards if still deciding."],
      ["Which matters can I ask Istikhara Today about?", "Permissible life decisions including marriage proposals, pasand ki shadi, career or business choices, study abroad, family reconciliation and daily Quranic duas."],
      ["Is your guidance medical, legal or financial advice?", "No. It is religious guidance only. Always consult a qualified doctor, lawyer or financial adviser for medical, legal or financial matters."],
      ["Are fees explained up front and are refunds offered?", "Yes, any applicable fee is stated clearly before you pay. All payments are final and non-refundable—please read our Refund Policy before paying."],
      ["How do I contact Scholar Haider Shah from Pakistan, the UK or overseas?", "By phone or WhatsApp on +92 302 9290111 (Lahore, Pakistan) or 07865 735327 (Manchester, United Kingdom; +44 7865 735327 from abroad)."],
    ],
    related: ["salat-al-istikhara", "how-it-works", "online-istikhara"],
  },
  {
    slug: "about",
    updated: "2026-12-11",
    kind: "info",
    label: "About Us",
    h1: "About Istikhara Today",
    title: "About Scholar Haider Shah | Istikhara Today",
    description:
      "Istikhara Today, led by Scholar Haider Shah, offers online istikhara and Islamic guidance from Lahore (Pakistan) and Manchester (UK) by phone or WhatsApp.",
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
    updated: "2026-12-11",
    kind: "info",
    label: "Contact Us",
    h1: "Contact Us for Istikhara (Pakistan & UK)",
    urdu: "استخارہ کے لیے رابطہ کریں",
    title: "Contact for Istikhara (PK & UK) | Istikhara Today",
    description:
      "Contact Scholar Haider Shah at Istikhara Today by phone or WhatsApp: +92 302 9290111 (Lahore, Pakistan) or 07865 735327 (Manchester, UK).",
    body: `
<p>Reach Scholar <strong>Haider Shah</strong> and the Istikhara Today team directly by phone or WhatsApp, or use the pre-filled Online Istikhara Form below to open WhatsApp with your details ready to send.</p>
<h2>Direct contact offices</h2>
<p><strong>Pakistan Desk — Lahore, Pakistan (PKT):</strong> <a href="tel:+923029290111">+92 302 9290111</a> | <a href="https://wa.me/923029290111">Message on WhatsApp (PK)</a></p>
<p><strong>United Kingdom Desk — Manchester, UK (GMT/BST):</strong> <a href="tel:+447865735327">07865 735327</a> (from outside the UK: +44 7865 735327) | <a href="https://wa.me/447865735327">Message on WhatsApp (UK)</a></p>
<h2>Languages &amp; overseas enquiries</h2>
<p>You may message or call in <strong>English, Urdu or Roman Urdu</strong>. If you are contacting us from the USA, Canada, Europe, the Gulf or Australia, mention your city and local time zone so we can suggest a suitable reply or call window.</p>
<h2>What to include in your message</h2>
<ul>
<li>Your first name, city and country.</li>
<li>The specific decision or topic you need Islamic guidance on.</li>
<li>A suitable time window to reply, and any deadline you are working towards.</li>
</ul>
<p>For your safety, never send bank details, passwords or identity documents in any message. Review our <a href="/how-it-works/">how it works</a> and <a href="/privacy/">privacy policy</a> pages before starting.</p>`,
  },
  {
    slug: "privacy",
    updated: "2026-12-11",
    kind: "info",
    label: "Privacy Policy",
    h1: "Privacy Policy",
    title: "Privacy Policy | Istikhara Today",
    description:
      "How Istikhara Today handles WhatsApp messages, website forms, browser storage and optional analytics cookies under Consent Mode v2.",
    body: `
<p>Istikhara Today respects your privacy. This website has no user accounts, no login system and no backend database storing your personal messages. Last updated: 11 December 2026.</p>
<h2>Website forms &amp; WhatsApp</h2>
<p>Both the <strong>Online Istikhara Form</strong> and the footer <strong>Send us a message</strong> form work entirely inside your browser. Neither form sends or stores your details on this website's server. Submitting a form simply opens WhatsApp with your message pre-filled, and only what you choose to send inside WhatsApp reaches us.</p>
<h2>What you share by phone or WhatsApp</h2>
<p>When you call or message us, we receive your phone number and the details you choose to share. We use this information solely to reply and provide religious guidance. We never sell or rent your details to third parties.</p>
<h2>Cookies, browser storage &amp; optional analytics</h2>
<ul>
<li><strong>Essential browser storage:</strong> We store your cookie choice (<code lang="en">cookie-consent-v1</code> in localStorage) and whether you dismissed the top notice bar (<code lang="en">hide-announce</code> in sessionStorage) so the site respects your preferences.</li>
<li><strong>Optional analytics (Google Tag Manager &amp; Consent Mode v2):</strong> Analytics and advertising storage default to <strong>denied</strong> until you click <em>Accept all</em> in the cookie banner. If you choose <em>Essential only</em>, optional analytics cookies remain denied. Basic non-personal interaction events (such as which office button was clicked, without your name or message text) may be sent to Google Tag Manager only in line with your consent choice.</li>
</ul>
<h2>Other services &amp; server logs</h2>
<p>WhatsApp conversations are also governed by WhatsApp's own privacy policy. Our hosting provider (Hostinger) may keep standard technical access logs such as IP addresses to keep the website secure and reliable.</p>
<h2>Your choices &amp; deletion requests</h2>
<p>You can clear cookies or browser storage anytime in your browser settings to reset your consent choice. You may also ask us to delete messages you previously shared by contacting <a href="https://wa.me/923029290111">+92 302 9290111</a> (Pakistan) or <a href="https://wa.me/447865735327">07865 735327</a> (UK).</p>`,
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
