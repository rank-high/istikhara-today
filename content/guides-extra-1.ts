// Additional humanized SEO guides (Posts 1-10): Istikhara Deep-Dives, Qurani Wazaif, and Rohani Care.
// All rulings and references are sourced from the Quran and primary Hadith collections, with no promised outcomes.
import type { Guide } from "./guides";

const ayah = (ref: string) =>
  `<a href="https://quran.com/${ref.replace(":", "/")}" target="_blank" rel="noopener noreferrer">Quran ${ref}</a>`;
const sunnah = (path: string, label: string) =>
  `<a href="https://sunnah.com/${path}" target="_blank" rel="noopener noreferrer">${label}</a>`;

export const guidesExtra1: Guide[] = [
  /* ============================================================================
   * PILLAR 1: ISTIKHARA DEEP-DIVES (#1 - #4)
   * ========================================================================== */
  {
    slug: "how-many-days-to-pray-istikhara",
    category: "istikhara-basics",
    title: "How Many Days Should You Pray Istikhara? (3, 7 or Once)",
    h1: "How Many Days Should You Pray Istikhara?",
    description:
      "Do you have to pray istikhara for seven days or is once enough? Learn what Sahih al-Bukhari teaches and when repeating the prayer is helpful.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Praying istikhara once is completely sufficient in the Sunnah. You may repeat it for three or seven days if you still feel undecided, but seven days is not a fixed requirement.",
    body: `
<h2>Where the seven-day idea comes from</h2>
<p>Many families in Pakistan, the UK and across South Asia grow up hearing that istikhara only counts if you pray it for seven nights in a row. When a job deadline or marriage decision arrives on a Tuesday morning, people panic and wonder if praying it once was wasted.</p>
<p>In the authentic hadith reported by Jabir ibn Abdullah رضي الله عنه (${sunnah("bukhari:1162", "Sahih al-Bukhari 1162")}), the Prophet ﷺ taught two voluntary rakats followed by the istikhara dua without setting a minimum number of days. A single sincere prayer fulfils the Sunnah.</p>
<p>The practice of repeating istikhara seven times comes from a narration attributed to Anas ibn Malik رضي الله عنه in Ibn al-Sunni's collection, which hadith scholars grade as weak. Even so, scholars across the four schools agree that repeating a permissible dua is fine when your heart is still weighing the decision.</p>
<h2>When praying once is enough</h2>
<ul>
<li>You have a tight deadline (such as accepting a job offer or university seat within 48 hours).</li>
<li>After gathering facts and doing <em>mashwara</em>, one path is clearly practical and ethical.</li>
<li>You feel calm handing the outcome to Allah after one sincere prayer.</li>
</ul>
<h2>When repeating for 3 to 7 days makes sense</h2>
<p>Repeating istikhara over several days can help when the decision is major—like a marriage proposal or relocating your family—and you are still waiting for references, meetings or paperwork. Think of those days as combining worship with careful checking, not waiting passively for a sign.</p>
<div class="tbl">
<table>
<thead><tr><th>Situation</th><th>Practical approach</th></tr></thead>
<tbody>
<tr><td>Urgent decision (24–48 hours)</td><td>Pray istikhara once, consult one trusted person, and proceed.</td></tr>
<tr><td>Major family or rishta decision</td><td>Pray once and repeat over 3–7 days while both families meet and verify details.</td></tr>
<tr><td>Already repeated 7+ times with anxiety</td><td>Pause, talk it through with a calm elder or scholar, and make a clear choice.</td></tr>
</tbody>
</table>
</div>
<h2>Do not turn repetition into hesitation</h2>
<p>Sometimes people repeat istikhara for weeks not out of piety, but out of fear of making a mistake. Istikhara is meant to relieve paralysis, not prolong it. If you still feel stuck, read <a href="/guides/what-to-do-when-istikhara-result-is-unclear/">what to do when the istikhara result feels unclear</a> or speak with us through our <a href="/online-istikhara/">online istikhara guidance</a>.</p>`,
    faqs: [
      ["Is my istikhara invalid if I only prayed it once?", "No. Praying two rakats and reciting the istikhara dua once fulfils the Sunnah taught in Sahih al-Bukhari 1162."],
      ["Can I pray istikhara more than once in the same day?", "Yes, outside the forbidden prayer times, if you feel the need to renew your dua. However, once with calm reflection is usually enough."],
      ["What if I miss a night during a 7-day istikhara?", "Nothing is broken or invalidated. Simply pray again whenever you wish."],
    ],
    service: "online-istikhara",
    related: ["best-time-for-istikhara", "what-to-do-when-istikhara-result-is-unclear", "what-is-istikhara"],
  },
  {
    slug: "istikhara-during-menstruation",
    category: "istikhara-basics",
    title: "Istikhara During Menstruation: Can You Read the Dua Only?",
    h1: "Can You Do Istikhara During Menstruation?",
    description:
      "Need to make an urgent decision during your period? Learn the scholarly view on reciting the istikhara dua without the two rakats and what to do next.",
    updated: "2026-12-03",
    minutes: 4,
    answer:
      "During menstruation a woman does not pray the two rakats, but scholars permit reciting the istikhara dua alone if the decision cannot wait. If the matter is not urgent, waiting until purity to pray both rakats is better.",
    body: `
<h2>Why women often ask this question</h2>
<p>Life rarely waits for a convenient week. A marriage proposal, a university admission offer or a work contract can land right during a woman's monthly cycle, leaving her unsure whether she can turn to Allah for istikhara at all.</p>
<p>The short answer brings relief: Allah's door of dua is never closed during menstruation. Only the formal ritual prayer (salah) is paused; supplication and dhikr remain completely permissible and rewarded.</p>
<h2>Two clear options depending on timing</h2>
<ol>
<li><strong>If the decision can wait a few days:</strong> Wait until your cycle ends, perform ghusl, and pray the full two rakats with the dua as taught in ${sunnah("bukhari:1162", "Sahih al-Bukhari 1162")}.</li>
<li><strong>If the decision is urgent:</strong> Sit calmly facing the qiblah if convenient, praise Allah, send salawat upon the Prophet ﷺ, and recite the <a href="/guides/how-istikhara-dua-word-by-word/">istikhara dua</a> directly—either in Arabic or in your own language—naming your exact decision.</li>
</ol>
<h2>What scholars say about reciting the dua alone</h2>
<p>Many jurists—including scholars from the Hanafi, Maliki, Shafi'i and Hanbali traditions—note that when a person is genuinely unable to pray the two rakats (due to menstruation or an immediate time constraint), making the istikhara supplication on its own is valid and encouraged. Dua is the heart of istikhara.</p>
<h2>Practical tips while deciding</h2>
<ul>
<li>You may read the dua from your phone or a printed sheet without touching a physical Mushaf.</li>
<li>Combine your dua with practical <em>mashwara</em> (consultation with parents, a mentor or a trusted friend).</li>
<li>Avoid rushing out of guilt; your worship through sincere dua during your cycle is honoured by Allah.</li>
</ul>`,
    faqs: [
      ["Can I read the istikhara dua from my phone during my period?", "Yes. Reading the dua from a phone screen or paper is permissible during menstruation."],
      ["Should I ask my mother or sister to pray the two rakats for me instead?", "They are welcome to make general dua for your well-being, but making the istikhara dua yourself is better because the decision is yours."],
    ],
    service: "online-istikhara",
    related: ["how-istikhara-dua-word-by-word", "can-someone-else-do-istikhara-for-you", "best-time-for-istikhara"],
  },
  {
    slug: "istikhara-for-job-and-study-abroad",
    category: "online-guidance",
    title: "Istikhara for a Job Offer, Career Change or Study Abroad",
    h1: "How to Use Istikhara for a Job Offer or Study Abroad",
    description:
      "Weighing a job offer, career switch or overseas degree? Learn how to pair Salat al-Istikhara with smart career checks and family consultation.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Research the role, salary, visa terms and long-term impact first, consult someone in that field, then pray istikhara about one clearly defined offer before signing.",
    body: `
<h2>Why career decisions feel heavier than ever</h2>
<p>Whether you are comparing two tech jobs in Manchester, deciding whether to leave a steady post in Lahore, or taking a student loan to study abroad, career choices carry real financial and family weight. Istikhara does not replace spreadsheets or career advice—it brings calm clarity after you have done your homework.</p>
<h2>Step 1: Verify the facts before you pray</h2>
<p>Before standing for two rakats, write down the concrete details of the opportunity so your intention is sharp:</p>
<ul>
<li><strong>Halal income check:</strong> Confirm the core business activity and your daily responsibilities are Islamically permissible.</li>
<li><strong>Total cost vs. return:</strong> For study abroad, calculate tuition, living costs, realistic post-study visa rules and family support—not just brochure promises.</li>
<li><strong>Growth and well-being:</strong> Ask how the schedule affects your prayers, health and family responsibilities.</li>
</ul>
<h2>Step 2: Do real mashwara in your industry</h2>
<p>The Quran praises believers whose affairs are decided through consultation (${ayah("42:38")}). Speak to at least two people who already work in that company, city or university. One honest 15-minute phone call with an alumnus often uncovers facts no website mentions.</p>
<h2>Step 3: Pray istikhara naming one option</h2>
<p>When you recite the istikhara dua, mention the specific choice at <em>hadhal-amr</em>—for example, "accepting the software role at Company X" or "enrolling in the MSc at University Y." If you have two offers, pray separately for each after comparing them side by side.</p>
<h2>How guidance usually shows up in career matters</h2>
<p>Rarely does a dream hand you a contract decision. More often, doors either open smoothly—references click, interviews feel honest, funding lines up—or repeated red flags appear, like unclear contract clauses or sudden reluctance from people who know the employer. Move forward with the soundest option and trust Allah with the outcome.</p>
<p>For personal support on a career or relocation choice, visit our <a href="/istikhara-for-business-career/">istikhara for business and career</a> page.</p>`,
    faqs: [
      ["Should I pray istikhara before applying or after receiving the job offer?", "You can pray before a major move like relocating or paying a university deposit, and again once a formal offer is on the table."],
      ["What if I get rejected after praying istikhara for a job?", "Remember the second half of the istikhara dua: you asked Allah to turn the matter away if it is not good for you, and to grant you contentment with something better."],
    ],
    service: "istikhara-for-business-career",
    related: ["istikhara-vs-dua-vs-mashwara", "what-to-do-when-istikhara-result-is-unclear", "what-is-istikhara"],
  },
  {
    slug: "istikhara-for-business-and-property",
    category: "online-guidance",
    title: "Istikhara for Buying a House, Car or Starting a Business",
    h1: "Istikhara for Buying Property or Starting a Business",
    description:
      "Planning to buy a home, invest savings or launch a business partnership? Learn how to combine istikhara with legal, financial and partner checks.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Complete your legal, financial and partner due diligence first, avoid interest-based traps where possible, then pray istikhara about the specific purchase or partnership before committing.",
    body: `
<h2>Big financial decisions need both faith and paperwork</h2>
<p>Buying a family home, putting savings into a shop, or signing a partnership agreement with a relative are moments where optimism can blind us to small print. The Prophet ﷺ taught istikhara for every significant affair—and Islam equally commands writing down contracts clearly (${ayah("2:282")}).</p>
<h2>Checklist before praying istikhara on property or business</h2>
<ul>
<li><strong>Written terms:</strong> Never rely on verbal promises with friends or relatives. Put ownership shares, exit clauses and profit splits in writing.</li>
<li><strong>Independent inspection:</strong> Have a qualified surveyor, solicitor or accountant inspect the property title, debt obligations or company books.</li>
<li><strong>Worst-case buffer:</strong> Ask whether your family can survive financially if the business takes 12 months to break even.</li>
</ul>
<h2>Praying istikhara before signing</h2>
<p>Once the legal and financial picture is clear, pray two rakats of <a href="/salat-al-istikhara/">Salat al-Istikhara</a> and ask Allah to bring the deal to completion if it brings barakah for your religion, livelihood and family—and to turn it away cleanly if hidden harm lies behind it.</p>
<h2>Respecting red flags as part of the answer</h2>
<p>If a seller suddenly refuses a title check or a prospective partner gets offended when you ask for a written contract, do not ignore those facts while waiting for a spiritual feeling. Clear practical warning signs are often the very way Allah protects your savings.</p>
<p>Remember: religious consultation is not financial or legal advice. Always pair spiritual guidance with licensed professionals. Explore our <a href="/istikhara-for-business-career/">business and career guidance</a> if you want to talk a decision through.</p>`,
    faqs: [
      ["Can I pray istikhara before investing in a business with a relative?", "Yes—and it is especially wise to pair istikhara with a clear written agreement so family ties stay protected."],
      ["Does istikhara guarantee a business will profit?", "No. Istikhara asks Allah for what is best for your faith and life, not a guaranteed financial return. Honest planning and lawful effort remain essential."],
    ],
    service: "istikhara-for-business-career",
    related: ["istikhara-for-job-and-study-abroad", "istikhara-vs-dua-vs-mashwara", "what-to-do-when-istikhara-result-is-unclear"],
  },

  /* ============================================================================
   * PILLAR 2: QURANI WAZAIF & DAILY RECITATION (#5 - #8)
   * ========================================================================== */
  {
    slug: "what-is-a-wazifa-in-islam",
    category: "qurani-wazaif-and-duas",
    title: "What Is a Wazifa in Islam? Authentic vs. Unverified Claims",
    h1: "What Is a Wazifa in Islam?",
    description:
      "Understand what a wazifa really means in Islam, how to tell authentic Qurani wazaif and Sunnah dhikr apart from unverified internet formulas.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "In everyday Islamic usage, a wazifa simply means a regular daily habit of Quran recitation, dhikr or Prophetic dua. Authentic wazaif come from the Quran and Sunnah—never from secretive formulas or guaranteed-outcome promises.",
    body: `
<h2>The simple meaning of wazifa</h2>
<p>In Arabic and Urdu, the word <em>wazifa</em> means an assigned daily portion or regular routine. Classical scholars used the term for a believer's consistent daily adhkar—such as reciting Ayat al-Kursi after obligatory prayers, saying <em>SubhanAllah</em>, <em>Alhamdulillah</em> and <em>Allahu Akbar</em> 33 times, or reading morning and evening supplications.</p>
<p>Over time, social media and pamphlet culture turned the word into something unrecognizable: rigid rituals claiming that reciting a verse an exact strange number of times at midnight will force a specific worldly result within three days. That is not the Prophetic way.</p>
<h2>How to tell an authentic wazifa from an unverified one</h2>
<div class="tbl">
<table>
<thead><tr><th>Authentic Sunnah Wazifa / Dhikr</th><th>Unverified Claim to Avoid</th></tr></thead>
<tbody>
<tr><td>Cites a clear Quran verse or authenticated Hadith</td><td>Gives no source or relies on "secret" numbers</td></tr>
<tr><td>Focuses on closeness to Allah, barakah and patience</td><td>Claims fixed worldly outcomes in a set number of days</td></tr>
<tr><td>Easy to keep alongside daily prayers and work</td><td>Requires bizarre conditions or isolating yourself</td></tr>
<tr><td>Never asks for money to "unlock" a verse</td><td>Charges fees for "special permission" to recite Quran</td></tr>
</tbody>
</table>
</div>
<h2>Why consistency matters more than extreme counts</h2>
<p>The Prophet ﷺ said that the deeds most beloved to Allah are those done consistently, even if they are small (${sunnah("bukhari:6464", "Sahih al-Bukhari 6464")}). Reading ten verses of the Quran with understanding and ten minutes of sincere istighfar every single day transforms a person's heart far more than exhausting yourself for one night and burning out.</p>
<h2>Start with what the Prophet ﷺ actually taught</h2>
<p>You never need anyone's paid permission to recite the Book of Allah. Begin with authentic morning and evening adhkar, daily istighfar, and sending salawat upon the Prophet ﷺ. Visit our <a href="/wazaif-and-duas/">wazaif and duas</a> page for sourced daily practices.</p>`,
    faqs: [
      ["Do I need special ijazah (permission) to read Quranic duas?", "No. Every Muslim has direct permission from Allah and His Messenger ﷺ to recite the Quran and authentic Prophetic duas."],
      ["Are specific counts like 33 or 100 from the Sunnah?", "Yes, certain counts are authentically reported—such as 33 times Tasbih after salah (Sahih Muslim 597) and 100 times SubhanAllahi wa bihamdihi (Sahih al-Bukhari 6405). Outside reported counts, any consistent number is fine without inventing strict rules."],
    ],
    service: "wazaif-and-duas",
    related: ["ayat-al-kursi-and-four-quls-routine", "surah-yaseen-waqiah-mulk-daily-routine", "qurani-duas-for-rizq-and-debt-relief"],
  },
  {
    slug: "surah-yaseen-waqiah-mulk-daily-routine",
    category: "qurani-wazaif-and-duas",
    title: "Surah Yaseen, Surah Waqiah & Surah Mulk: Authentic Virtues",
    h1: "Surah Yaseen, Surah Waqiah & Surah Mulk in a Daily Routine",
    description:
      "Learn what authentic hadith say about Surah al-Mulk, Surah Yaseen and Surah al-Waqiah, and how to build a calm daily Quran habit you can actually keep.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Surah al-Mulk has strong authentic narrations about intercession and recitation before sleep. Surah Yaseen and Surah al-Waqiah are deeply beloved Quranic chapters, though many popular narrations about specific worldly promises are graded weak—recite them for Allah's pleasure and guidance.",
    body: `
<h2>Why honesty about hadith sources matters</h2>
<p>Many Muslim households lovingly recite Surah Yaseen in the morning, Surah al-Waqiah after Maghrib, and Surah al-Mulk before sleeping. Reciting any chapter of the Quran is an act of immense reward—ten good deeds for every letter (${sunnah("tirmidhi:2910", "Jami at-Tirmidhi 2910")}). At the same time, scholars teach us to be honest about which specific virtues are authentically established and which are weakly narrated.</p>
<h2>1. Surah al-Mulk (Chapter 67)</h2>
<p>Surah al-Mulk has strong, well-authenticated narrations. The Prophet ﷺ said there is a surah of thirty verses in the Quran that intercedes for its reciter until they are forgiven (${sunnah("tirmidhi:2891", "Jami at-Tirmidhi 2891")}), and he ﷺ would not sleep until he recited Surah al-Sajdah and Surah al-Mulk (${sunnah("tirmidhi:2892", "Jami at-Tirmidhi 2892")}). Reading it before bed takes about five minutes.</p>
<h2>2. Surah Yaseen (Chapter 36)</h2>
<p>Surah Yaseen is one of the most moving chapters on resurrection, mercy and gratitude. Many widely shared narrations calling it "the heart of the Quran" or promising that every wish is fulfilled by reading it at Fajr are graded weak by major hadith critics. You should still love and recite Surah Yaseen—simply do so for its message and Allah's reward rather than treating it as a transactional formula.</p>
<h2>3. Surah al-Waqiah (Chapter 56)</h2>
<p>Surah al-Waqiah reminds the heart about the Hereafter and Allah's provision. The famous narration linking nightly recitation of Surah al-Waqiah to never experiencing poverty is graded weak by most hadith scholars, though some righteous predecessors practised reading it regularly. Pairing its recitation with honest work, charity and gratitude is a wholesome habit.</p>
<h2>A realistic 15-minute daily Quran schedule</h2>
<ul>
<li><strong>After Fajr (5 minutes):</strong> Read 1–2 pages of the Quran sequentially with a translation you understand.</li>
<li><strong>Evening (5 minutes):</strong> Recite Ayat al-Kursi, the last two verses of Surah al-Baqarah, and the Three Quls.</li>
<li><strong>Before sleep (5 minutes):</strong> Recite Surah al-Mulk calmly before putting your phone away.</li>
</ul>
<p>Want help building a manageable daily routine? Read our <a href="/quran-and-dua-guidance/">Quran and dua guidance</a>.</p>`,
    faqs: [
      ["Can I listen to Surah al-Mulk on audio if I am very tired?", "Listening attentively to the Quran is rewarded, though reciting it yourself with your tongue—even slowly from a Mushaf or app—is better."],
      ["Is it wrong to read Surah al-Waqiah every night?", "Not at all. Reading any surah of the Quran nightly is virtuous as long as you do not claim an unauthenticated promise as certain."],
    ],
    service: "quran-and-dua-guidance",
    related: ["what-is-a-wazifa-in-islam", "ayat-al-kursi-and-four-quls-routine", "short-morning-evening-adhkar-list"],
  },
  {
    slug: "ayat-al-kursi-and-four-quls-routine",
    category: "qurani-wazaif-and-duas",
    title: "Ayat al-Kursi & the Four Quls: Morning and Evening Routine",
    h1: "Ayat al-Kursi and the Four Quls: Daily Sunnah Routine",
    description:
      "A clear, sourced guide to reciting Ayat al-Kursi and the Four Quls after prayers, morning and evening, and before sleep as taught in the Sunnah.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Recite Ayat al-Kursi after every fard prayer and before sleep, and recite Surah al-Ikhlas, al-Falaq and an-Nas three times each morning, evening and at bedtime (blowing into your palms and wiping over your body before sleep).",
    body: `
<h2>The simplest protection routine in the Sunnah</h2>
<p>When people feel uneasy at home, anxious at night or worried about their children, they often search for complicated remedies. Yet the Prophet ﷺ gave the ummah a short, deeply authenticated daily shield made of verses almost every Muslim already knows by heart.</p>
<h2>1. Ayat al-Kursi (Surah al-Baqarah 2:255)</h2>
<p>The Prophet ﷺ called Ayat al-Kursi the greatest verse in the Book of Allah (${sunnah("muslim:810", "Sahih Muslim 810")}). Two times are especially emphasised in authentic narrations:</p>
<ul>
<li><strong>After each of the five obligatory prayers:</strong> Reciting it once after every fard salah takes less than 30 seconds (${sunnah("nasai:9928", "Sunan an-Nasa'i / al-Kubra")}).</li>
<li><strong>Before going to sleep:</strong> The hadith of Abu Hurayrah رضي الله عنه in ${sunnah("bukhari:2311", "Sahih al-Bukhari 2311")} reports that whoever recites Ayat al-Kursi upon lying down has a guardian from Allah throughout the night.</li>
</ul>
<h2>2. The Three Quls (Al-Ikhlas, Al-Falaq, An-Nas)</h2>
<p>Aisha رضي الله عنها reported that every night when the Prophet ﷺ went to bed, he cupped his palms together, blew gently into them, recited Surah al-Ikhlas (112), Surah al-Falaq (113) and Surah an-Nas (114), and wiped his hands over as much of his body as he could reach—starting with his head and face—doing this three times (${sunnah("bukhari:5017", "Sahih al-Bukhari 5017")}).</p>
<p>He ﷺ also told Abdullah ibn Khubayb رضي الله عنه to recite them three times every morning and evening, saying they would suffice him in all matters (${sunnah("abudawud:5082", "Sunan Abi Dawud 5082")}).</p>
<h2>3. Surah al-Kafirun (the fourth Qul)</h2>
<p>Reciting Surah al-Kafirun (109) before sleep is narrated in ${sunnah("abudawud:5055", "Sunan Abi Dawud 5055")} as a declaration of pure monotheism (<em>tawhid</em>) to end the day.</p>
<h2>Teaching children this habit</h2>
<p>Reciting these short surahs aloud with young children at bedtime takes three minutes and gives them a lifelong sense of calm and connection to Allah. For more on calm spiritual care at home, read <a href="/guides/how-to-do-self-ruqyah-at-home/">how to perform self-ruqyah at home</a>.</p>`,
    faqs: [
      ["Should I recite the Four Quls once or three times?", "Once after each fard prayer (for the Three Quls), and three times each in the morning, evening, and before sleep."],
      ["Can I recite them for my young child who cannot read yet?", "Yes. Parents may recite the Three Quls and Ayat al-Kursi gently over young children before sleep, just as the Prophet ﷺ sought Allah's refuge for al-Hasan and al-Husayn."],
    ],
    service: "quran-and-dua-guidance",
    related: ["how-to-do-self-ruqyah-at-home", "short-morning-evening-adhkar-list", "what-is-a-wazifa-in-islam"],
  },
  {
    slug: "qurani-duas-for-rizq-and-debt-relief",
    category: "qurani-wazaif-and-duas",
    title: "Qurani Wazaif for Rizq, Barakah and Debt Relief (Sourced)",
    h1: "Authentic Duas and Quranic Habits for Rizq and Debt Relief",
    description:
      "Struggling with bills, debt or tight income? Learn authentic Prophetic duas for halal rizq and debt relief paired with istighfar and practical steps.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Turn to Allah with authentic Prophetic duas for lawful provision and debt relief, maintain daily istighfar and gratitude, and combine your prayers with honest budgeting and skilled work.",
    body: `
<h2>Financial pressure tests the heart</h2>
<p>When rent is due, prices keep rising or debt weighs on your chest, it is easy to feel desperate—and desperate people are often targeted by fake online promises of overnight wealth. Islam honours both sincere reliance on Allah (<em>tawakkul</em>) and steady, lawful effort.</p>
<h2>1. The Prophetic dua for halal rizq and debt</h2>
<p>Ali ibn Abi Talib رضي الله عنه taught a man burdened by debt the words the Prophet ﷺ taught him (${sunnah("tirmidhi:3563", "Jami at-Tirmidhi 3563")}):</p>
<p lang="ar" dir="rtl">اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ</p>
<p><strong>Transliteration:</strong> <em>Allahummakfini bi-halalika 'an haramika, wa aghnini bi-fadlika 'amman siwak.</em></p>
<p><strong>Meaning:</strong> "O Allah, suffice me with Your lawful provision so that I have no need of the unlawful, and enrich me by Your bounty so that I have no need of anyone besides You."</p>
<h2>2. Morning dua after Fajr</h2>
<p>Umm Salamah رضي الله عنها reported that after the Fajr prayer the Prophet ﷺ would say (${sunnah("ibnmajah:925", "Sunan Ibn Majah 925")}):</p>
<p lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا</p>
<p><strong>Meaning:</strong> "O Allah, I ask You for beneficial knowledge, good lawful provision, and deeds that are accepted."</p>
<h2>3. Regular istighfar and maintaining family ties</h2>
<ul>
<li><strong>Istighfar (seeking forgiveness):</strong> In Surah Nuh (${ayah("71:10")}), Allah connects sincere forgiveness with rain, wealth, children and blessing. Say <em>Astaghfirullah</em> calmly throughout your commute or chores.</li>
<li><strong>Silah rahmi (kindness to relatives):</strong> The Prophet ﷺ taught that whoever wishes for expansion in provision and blessing in lifespan should maintain ties of kinship (${sunnah("bukhari:2067", "Sahih al-Bukhari 2067")}).</li>
<li><strong>Charity within your means:</strong> Even a small regular sadaqah softens worry and invites barakah.</li>
</ul>
<h2>Pair dua with clear financial action</h2>
<p>Spiritual habits work alongside—not instead of—practical discipline: list every debt on paper, speak honestly with creditors about payment plans, avoid riba-based quick loans, and seek free debt advice if you live in the UK (such as Citizens Advice or StepChange). For career decisions, see <a href="/guides/istikhara-for-job-and-study-abroad/">istikhara for job and career</a>.</p>`,
    faqs: [
      ["Is there a guaranteed wazifa that clears debt in 3 days?", "No. Allah decides when and how relief arrives. Authentic duas give strength, clarity and barakah while you take lawful financial steps."],
      ["Which surah or dhikr is best for barakah in income?", "Consistency in the five daily prayers, daily istighfar, the morning dua for halal rizq, and honest dealing in your work are the strongest foundations in the Quran and Sunnah."],
    ],
    service: "wazaif-and-duas",
    related: ["what-is-a-wazifa-in-islam", "istikhara-for-job-and-study-abroad", "short-morning-evening-adhkar-list"],
  },

  /* ============================================================================
   * PILLAR 3: ROHANI ILAJ / SUNNAH SPIRITUAL CARE (Part 1: #9 - #10)
   * ========================================================================== */
  {
    slug: "rohani-ilaj-in-islam-sunnah-guide",
    category: "rohani-care-and-ruqyah",
    title: "Rohani Ilaj in Islam: What Sunnah Spiritual Care Really Is",
    h1: "Rohani Ilaj in Islam: Authentic Sunnah Spiritual Care",
    description:
      "What does rohani ilaj mean in authentic Islam? Learn how Quranic recitation, Prophetic dua and calm counsel support the heart alongside medical care.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "In authentic Islam, rohani ilaj means caring for the heart and soul through Quran recitation, Prophetic duas, Sunnah ruqyah, repentance and tawakkul—always alongside proper medical or professional help when needed.",
    body: `
<h2>Reclaiming a good phrase from bad practices</h2>
<p>Across Pakistan, India and British-Asian communities, people use the Urdu phrase <em>rohani ilaj</em> (spiritual care) whenever life feels heavy—sleepless nights, sudden family tension, persistent worry or unexplained distress. Unfortunately, that phrase has also been abused by self-styled healers who frighten families, blame relatives without proof, and charge large sums for superstitious rituals.</p>
<p>Authentic Islamic spiritual care looks nothing like that. It is calm, transparent, rooted in the Quran and Sunnah, and never pits faith against medicine.</p>
<h2>What authentic rohani care includes</h2>
<ul>
<li><strong>The Quran as guidance and mercy:</strong> Allah describes the Quran as a healing and mercy for the believers (${ayah("17:82")})—healing the heart from despair, envy, arrogance and spiritual numbness.</li>
<li><strong>Prophetic Ruqyah (Ruqyah Shariah):</strong> Reciting clear verses of the Quran and authentic Prophetic supplications in plain Arabic, relying solely on Allah.</li>
<li><strong>Restoring daily worship:</strong> Rebuilding the five prayers, morning and evening adhkar, sincere tawbah and gratitude.</li>
<li><strong>Practical counsel (<em>mashwara</em>):</strong> Talking through family stress, grief or major life choices with a grounded scholar or trusted advisor.</li>
</ul>
<h2>What authentic rohani care never does</h2>
<ol>
<li>It never tells you to stop seeing your doctor, therapist or prescribed medication. The Prophet ﷺ explicitly instructed believers to seek medical treatment (${sunnah("abudawud:3855", "Sunan Abi Dawud 3855")}).</li>
<li>It never accuses an in-law, neighbour or colleague of harming you. Suspecting people without proof breaks families and violates ${ayah("49:12")}.</li>
<li>It never promises a guaranteed cure or uses fear to pressure you into paying money.</li>
</ol>
<h2>Start at home with calm worship</h2>
<p>The best spiritual care begins with your own tongue and your own home. Learn <a href="/guides/how-to-do-self-ruqyah-at-home/">how to do self-ruqyah at home</a>, or reach out through our <a href="/quran-and-dua-guidance/">Quran and dua guidance</a> page if you want calm, sourced advice.</p>`,
    faqs: [
      ["Does rohani ilaj replace seeing a doctor or counsellor?", "Never. Islam teaches taking every lawful medical and practical means while turning to Allah in dua and Quranic recitation."],
      ["How can I tell if someone offering rohani ilaj is trustworthy?", "A trustworthy guide speaks calmly, cites the Quran and Sunnah openly, never accuses relatives, never uses fear, and never promises guaranteed outcomes."],
    ],
    service: "quran-and-dua-guidance",
    related: ["how-to-do-self-ruqyah-at-home", "duas-for-anxiety-and-peace-of-heart", "how-to-choose-a-trustworthy-online-istikhara-service"],
  },
  {
    slug: "how-to-do-self-ruqyah-at-home",
    category: "rohani-care-and-ruqyah",
    title: "How to Perform Self-Ruqyah (Ruqyah Shariah) at Home",
    h1: "How to Perform Self-Ruqyah at Home (Sunnah Guide)",
    description:
      "A step-by-step guide to Sunnah self-ruqyah at home using Surah al-Fatihah, Ayat al-Kursi, the Three Quls and Prophetic duas, with clear sources.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Self-ruqyah is simply reciting authentic Quranic verses—such as al-Fatihah, Ayat al-Kursi, the last two verses of al-Baqarah and the Three Quls—along with Prophetic duas while placing full trust in Allah.",
    body: `
<h2>Why reciting ruqyah yourself is best</h2>
<p>Many people assume ruqyah must be performed by someone else. In fact, the Prophet ﷺ regularly recited ruqyah over himself, and scholars encourage every Muslim to learn this simple Sunnah. You know your own pain best, your humility before Allah is direct, and it protects you from depending on strangers.</p>
<h2>Three conditions of valid Ruqyah Shariah</h2>
<p>Classical scholars (including Ibn Hajar in <em>Fath al-Bari</em>) summarize three clear rules for valid ruqyah:</p>
<ol>
<li>It must use only the words of Allah (the Quran), His Names and Attributes, or authentic Prophetic supplications.</li>
<li>It must be spoken in clear, understandable language (no gibberish, symbols or mysterious chants).</li>
<li>You must firmly believe that the verses themselves have no independent power—only Allah grants relief and protection.</li>
</ol>
<h2>Simple step-by-step self-ruqyah routine</h2>
<p>Make wudu if you are able, sit in a quiet room, and recite with steady presence of heart:</p>
<ul>
<li><strong>Surah al-Fatihah (1:1–7):</strong> Recite once or three times, reflecting on <em>"You alone we worship, and You alone we ask for help"</em> (${sunnah("bukhari:5736", "Sahih al-Bukhari 5736")}).</li>
<li><strong>Ayat al-Kursi (2:255):</strong> Recite once calmly.</li>
<li><strong>Last two verses of Surah al-Baqarah (2:285–286):</strong> The Prophet ﷺ said whoever recites them at night, they will suffice him (${sunnah("bukhari:5009", "Sahih al-Bukhari 5009")}).</li>
<li><strong>Surah al-Ikhlas, al-Falaq and an-Nas:</strong> Recite each three times, blow gently into your palms, and wipe over your head, face and body (${sunnah("bukhari:5017", "Sahih al-Bukhari 5017")}).</li>
<li><strong>Prophetic dua for ease and recovery:</strong> Place your right hand where you feel discomfort, say <em>Bismillah</em> three times, and recite seven times: <em>"A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir"</em> ("I seek refuge in Allah and His power from the evil of what I feel and fear", ${sunnah("muslim:2202", "Sahih Muslim 2202")}).</li>
</ul>
<h2>Keep perspective and care for your health</h2>
<p>Self-ruqyah brings peace to the heart, and it sits side by side with regular sleep, nutrition, and seeing a qualified doctor for physical or mental health symptoms. Also read our guide on <a href="/guides/duas-for-anxiety-and-peace-of-heart/">Quranic duas for anxiety and peace of heart</a>.</p>`,
    faqs: [
      ["Can I recite ruqyah over water and drink it?", "Many scholars permit reciting the Quran calmly over clean drinking water and drinking from it, while remembering that relief comes from Allah alone."],
      ["How often should I do self-ruqyah?", "Keep it simple and sustainable—once in the morning and once before sleep as part of your regular adhkar."],
    ],
    service: "quran-and-dua-guidance",
    related: ["rohani-ilaj-in-islam-sunnah-guide", "ayat-al-kursi-and-four-quls-routine", "sunnah-duas-for-shifa-and-recovery"],
  },
];
