// Additional humanized SEO guides (Posts 11-20): Rohani Care (cont.), Masnoon Prayers/Duas, and Marriage & Family Duas.
// All references are sourced from the Quran and primary Hadith collections, with no promised outcomes or medical claims.
import type { Guide } from "./guides";

const ayah = (ref: string) =>
  `<a href="https://quran.com/${ref.replace(":", "/")}" target="_blank" rel="noopener noreferrer">Quran ${ref}</a>`;
const sunnah = (path: string, label: string) =>
  `<a href="https://sunnah.com/${path}" target="_blank" rel="noopener noreferrer">${label}</a>`;

export const guidesExtra2: Guide[] = [
  /* ============================================================================
   * PILLAR 3: ROHANI CARE (Part 2: #11 - #12)
   * ========================================================================== */
  {
    slug: "duas-for-anxiety-and-peace-of-heart",
    category: "rohani-care-and-ruqyah",
    title: "Quranic Duas for Anxiety, Stress and a Heavy Heart",
    h1: "Authentic Duas for Anxiety, Stress and Peace of Heart",
    description:
      "Feeling overwhelmed, restless or weighed down by worry? Read authentic Prophetic duas and Quranic reminders for calm alongside practical care.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Turn to authentic Prophetic duas for anxiety and grief—such as 'Allahumma inni a'udhu bika minal-hammi wal-hazan' and Yunus's dua—while also caring for your sleep, support network and medical health.",
    body: `
<h2>Worry is not a sign of weak faith</h2>
<p>Even the Prophets felt deep grief and pressure. Ya'qub عليه السلام wept until his eyes turned white with sorrow (${ayah("12:84")}), and Musa عليه السلام asked Allah to expand his chest when facing a heavy task (${ayah("20:25")}). Feeling anxious does not mean you have failed as a believer—it means you are human and need both Allah's comfort and sensible care.</p>
<h2>1. The Prophetic dua for anxiety and grief</h2>
<p>Anas ibn Malik رضي الله عنه reported that the Prophet ﷺ frequently made this dua (${sunnah("bukhari:6369", "Sahih al-Bukhari 6369")}):</p>
<p lang="ar" dir="rtl">اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ</p>
<p><strong>Meaning:</strong> "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debt and being overpowered by people."</p>
<h2>2. The dua of Prophet Yunus عليه السلام</h2>
<p>In moments of tight distress, Allah reminds us of the words of Yunus عليه السلام (${ayah("21:87")}):</p>
<p lang="ar" dir="rtl">لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ</p>
<p><strong>Transliteration:</strong> <em>La ilaha illa anta subhanaka inni kuntu minaz-zalimin.</em></p>
<p><strong>Meaning:</strong> "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."</p>
<h2>3. Short grounding dhikr when your mind races</h2>
<ul>
<li><strong>"Hasbunallahu wa ni'mal-wakil"</strong> ("Allah is sufficient for us, and He is the best Disposer of affairs", ${ayah("3:173")}).</li>
<li><strong>"Ya Hayyu ya Qayyum, bi-rahmatika astaghith"</strong> ("O Ever-Living, O Sustainer, in Your mercy I seek relief", ${sunnah("tirmidhi:3524", "Jami at-Tirmidhi 3524")}).</li>
<li><strong>Slow Quran recitation:</strong> Allah says, <em>"Unquestionably, by the remembrance of Allah hearts find rest"</em> (${ayah("13:28")}).</li>
</ul>
<h2>When to speak with a doctor or therapist</h2>
<p>Duas steady the soul, and professional healthcare treats the body and nervous system. If anxiety or low mood lasts for weeks, disrupts sleep, or makes daily life feel unmanageable, please speak to your GP or a qualified counsellor—seeking medical help is encouraged in Islam, never a lack of trust in Allah.</p>`,
    faqs: [
      ["Can I make dua in English or Urdu when I am too stressed to recall Arabic?", "Yes. Allah understands every language and every unspoken tear. Say what is in your heart honestly."],
      ["Does reciting these duas replace therapy or medication?", "No. Duas and medical or psychological care support each other; never stop prescribed treatment without your doctor's guidance."],
    ],
    service: "quran-and-dua-guidance",
    related: ["rohani-ilaj-in-islam-sunnah-guide", "how-to-do-self-ruqyah-at-home", "short-morning-evening-adhkar-list"],
  },
  {
    slug: "sunnah-duas-for-shifa-and-recovery",
    category: "rohani-care-and-ruqyah",
    title: "Sunnah Duas When Visiting the Sick & Seeking Shifa",
    h1: "Authentic Sunnah Duas for Shifa and Visiting the Sick",
    description:
      "Learn the authentic Prophetic duas to recite for yourself or a loved one who is unwell, paired with proper medical treatment and patience.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "When visiting someone unwell or seeking recovery, recite authentic Prophetic duas such as 'Adhhibil-ba's Rabbannas' and 'As'alullaha al-'Azim' seven times, while following qualified medical advice.",
    body: `
<h2>Faith and medicine walk together</h2>
<p>When a parent is in hospital or you are waiting on test results, helplessness can feel crushing. The Prophet ﷺ showed us how to bring comfort to the sick: visit gently, speak hopeful words, make sincere dua, and take lawful medical treatment (${sunnah("abudawud:3855", "Sunan Abi Dawud 3855")}).</p>
<h2>1. The Prophet's ﷺ dua for healing</h2>
<p>Aisha رضي الله عنها reported that when someone fell ill, the Prophet ﷺ would wipe over them gently with his right hand and say (${sunnah("bukhari:5743", "Sahih al-Bukhari 5743")}):</p>
<p lang="ar" dir="rtl">أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا</p>
<p><strong>Transliteration:</strong> <em>Adhhibil-ba's Rabbannas, ishfi wa Antash-Shafi, la shifa'a illa shifa'uka, shifa'an la yughadiru saqama.</em></p>
<p><strong>Meaning:</strong> "Remove the harm, O Lord of humankind, and heal, for You are the Healer. There is no healing except Your healing—a healing that leaves behind no illness."</p>
<h2>2. Repeating the dua of comfort seven times</h2>
<p>Ibn Abbas رضي الله عنهما reported that the Prophet ﷺ taught saying seven times beside someone who is ill (${sunnah("abudawud:3106", "Sunan Abi Dawud 3106")}):</p>
<p lang="ar" dir="rtl">أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ</p>
<p><strong>Meaning:</strong> "I ask Allah the Mighty, Lord of the Mighty Throne, to heal you."</p>
<h2>3. Short words of reassurance</h2>
<p>Upon entering a sickroom, the Prophet ﷺ would also say: <em>"La ba'sa, tahurun in sha Allah"</em> ("No harm—may it be a purification, if Allah wills", ${sunnah("bukhari:3616", "Sahih al-Bukhari 3616")}). Keep visits short, calm and uplifting so the patient can rest.</p>
<h2>A clear reminder</h2>
<p>Dua is an act of worship and mercy, not a substitute for hospital care or prescribed medicine. Always follow your doctor's treatment plan while asking Allah for ease and recovery.</p>`,
    faqs: [
      ["Can I recite these duas for a sick parent who lives in another country?", "Yes. Making sincere dua for someone in their absence is strongly rewarded in the Sunnah (Sahih Muslim 2732)."],
      ["Is it permissible to recite Surah al-Fatihah for someone who is unwell?", "Yes. Reciting Surah al-Fatihah calmly as Sunnah ruqyah is authentically established in Sahih al-Bukhari 5736."],
    ],
    service: "quran-and-dua-guidance",
    related: ["how-to-do-self-ruqyah-at-home", "rohani-ilaj-in-islam-sunnah-guide", "duas-for-anxiety-and-peace-of-heart"],
  },

  /* ============================================================================
   * PILLAR 4: MASNOON PRAYERS, DUAS & ADHKAR (#13 - #16)
   * ========================================================================== */
  {
    slug: "how-to-pray-tahajjud-and-duas",
    category: "qurani-wazaif-and-duas",
    title: "Tahajjud Prayer: How to Pray, Best Time & Duas",
    h1: "How to Pray Tahajjud: Time, Method and Heartfelt Duas",
    description:
      "Want to start praying Tahajjud? Learn how to calculate the last third of the night, how many rakats to pray, and how to make sincere dua.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Tahajjud is a voluntary night prayer prayed in sets of two rakats after Isha—ideally after sleeping and during the last third of the night before Fajr—followed by heartfelt dua and Witr if not yet prayed.",
    body: `
<h2>Why Tahajjud feels different from any other prayer</h2>
<p>When the house is quiet, notifications have stopped and the world is asleep, standing before Allah for even ten minutes changes how you carry your worries. The Prophet ﷺ told us that our Lord descends to the lowest heaven in the last third of every night and asks: <em>"Who is calling upon Me that I may answer him?"</em> (${sunnah("bukhari:1145", "Sahih al-Bukhari 1145")}).</p>
<h2>How to calculate the last third of the night</h2>
<ol>
<li>Check today's <strong>Maghrib</strong> time and tomorrow's <strong>Fajr</strong> time in your city.</li>
<li>Count the total hours between Maghrib and Fajr, then divide by three.</li>
<li>Subtract that third from Fajr time. For example, if Maghrib is at 6:00 PM and Fajr is at 6:00 AM (12 hours), the last third starts at <strong>2:00 AM</strong>.</li>
</ol>
<p>Even waking up 20 minutes before Fajr counts as the last third of the night—you do not need to stay awake for hours.</p>
<h2>Step-by-step method for beginners</h2>
<ul>
<li>Make wudu and pray <strong>two voluntary rakats</strong> calmly, reciting any surahs you know.</li>
<li>You may pray 2, 4, 6 or 8 rakats in pairs of two (${sunnah("bukhari:990", "Sahih al-Bukhari 990")}). Start with just 2 rakats so you build a habit you can sustain.</li>
<li>Pause in sujood (prostration) and after salam to speak to Allah honestly in Arabic, Urdu or English.</li>
<li>If you have not prayed Witr yet, conclude your night prayer with Witr.</li>
</ul>
<h2>Pairing Tahajjud with Istikhara</h2>
<p>If you are facing a major life choice, waking up 20 minutes before Fajr to pray two rakats of <a href="/salat-al-istikhara/">Salat al-Istikhara</a> combines two deeply blessed Sunnah acts in one quiet sitting. See also <a href="/guides/best-times-for-dua-in-islam/">best times when dua is accepted</a>.</p>`,
    faqs: [
      ["Do I have to sleep before praying Tahajjud?", "Classical scholars say praying after sleeping is the ideal form of Tahajjud, while praying voluntary night prayer (Qiyam al-Layl) before sleeping is also rewarded if you fear you will not wake up."],
      ["Can I pray Tahajjud if I already prayed Witr after Isha?", "Yes. You can still pray voluntary two-rakat prayers in the night without repeating Witr (Jami at-Tirmidhi 470)."],
    ],
    service: "wazaif-and-duas",
    related: ["best-times-for-dua-in-islam", "best-time-for-istikhara", "salat-al-hajah-method-and-dua"],
  },
  {
    slug: "salat-al-hajah-method-and-dua",
    category: "qurani-wazaif-and-duas",
    title: "Salat al-Hajah (Prayer of Need): Method and Scholarly View",
    h1: "Salat al-Hajah (Prayer of Need): How to Pray and Sources",
    description:
      "Learn how Muslims pray two voluntary rakats before making dua for a need, what scholars say about Salat al-Hajah, and how it differs from Istikhara.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Turning to Allah through two voluntary rakats followed by praise, salawat and sincere dua is well-established in Islam. Scholars differ on the grading of the specific 'Salat al-Hajah' narration, though praying two rakats before asking Allah for a lawful need is widely encouraged.",
    body: `
<h2>What is Salat al-Hajah?</h2>
<p><em>Salat al-Hajah</em> (often called <em>Namaz-e-Hajat</em> in Urdu) means praying two voluntary rakats when you have an urgent, lawful need—whether passing an exam, finding halal work, settling a debt or hoping for ease in a family matter—and then turning to Allah in dua.</p>
<h2>Honest note on the hadith sources</h2>
<p>A well-known narration in ${sunnah("tirmidhi:479", "Jami at-Tirmidhi 479")} mentions performing wudu well, praying two rakats, praising Allah, sending blessings upon the Prophet ﷺ, and asking Allah for one's need. Many hadith scholars note weakness in that specific chain of narration, while Hanafi, Shafi'i and other jurists still encourage praying two general voluntary rakats before making dua because the Quran itself says: <em>"Seek help through patience and prayer"</em> (${ayah("2:45")}) and the Prophet ﷺ hurried to prayer whenever a matter distressed him (${sunnah("abudawud:1319", "Sunan Abi Dawud 1319")}).</p>
<h2>How to pray two rakats for a need</h2>
<ol>
<li>Perform wudu carefully and choose any time outside the forbidden prayer times.</li>
<li>Pray two voluntary rakats with calm focus.</li>
<li>After salam, praise Allah (<em>Alhamdulillah</em>) and send salawat upon the Prophet ﷺ.</li>
<li>Ask Allah clearly for your lawful need—in Arabic or your own language—and conclude with salawat and <em>Ameen</em>.</li>
</ol>
<h2>Salat al-Hajah vs. Salat al-Istikhara</h2>
<div class="tbl">
<table>
<thead><tr><th>Prayer</th><th>When to pray it</th></tr></thead>
<tbody>
<tr><td><strong>Salat al-Istikhara</strong></td><td>When you are unsure whether a choice is good for you and want Allah's guidance on which way to go.</td></tr>
<tr><td><strong>Prayer of Need (Hajah)</strong></td><td>When you already know a matter is halal and good, and you are asking Allah to make it easy.</td></tr>
</tbody>
</table>
</div>
<p>Read <a href="/guides/istikhara-vs-dua-vs-mashwara/">how istikhara, dua and mashwara work together</a> to keep both prayers in balance.</p>`,
    faqs: [
      ["Which surahs should I recite in Salat al-Hajah?", "There is no mandatory surah after al-Fatihah. Recite any surahs you know well so your heart stays focused."],
      ["Can I pray Salat al-Hajah and Istikhara on the same day?", "Yes. Pray two rakats of Istikhara when weighing a choice, and turn to voluntary prayer and dua whenever you need Allah's help."],
    ],
    service: "wazaif-and-duas",
    related: ["how-to-pray-tahajjud-and-duas", "best-times-for-dua-in-islam", "istikhara-vs-dua-vs-mashwara"],
  },
  {
    slug: "best-times-for-dua-in-islam",
    category: "qurani-wazaif-and-duas",
    title: "Best Times When Dua Is Accepted in Islam (With Sources)",
    h1: "Six Blessed Times for Making Dua in Islam",
    description:
      "Discover the authentically reported times when dua is especially encouraged in Islam—from the last third of the night to sujood and Friday afternoon.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Authentic hadith highlight special times for dua: the last third of the night, during sujood, between adhan and iqamah, the special hour on Friday, while fasting and breaking fast, and when rain falls.",
    body: `
<h2>Allah hears every dua, at every hour</h2>
<p>First, never hold back a dua waiting for a special clock time. Allah says: <em>"When My servants ask you concerning Me—indeed I am near. I respond to the call of the supplicant when he calls upon Me"</em> (${ayah("2:186")}). At the same time, the Prophet ﷺ pointed out specific moments of extra mercy so believers could treasure them.</p>
<h2>1. The last third of the night</h2>
<p>In ${sunnah("bukhari:1145", "Sahih al-Bukhari 1145")}, the Prophet ﷺ described the final third of every night before Fajr as a time when Allah asks who is calling upon Him to answer them. Even five quiet minutes before Fajr can become the anchor of your week.</p>
<h2>2. In sujood (prostration)</h2>
<p><em>"The closest a servant comes to his Lord is while he is prostrating, so increase in supplication"</em> (${sunnah("muslim:482", "Sahih Muslim 482")}).</p>
<h2>3. Between the adhan and the iqamah</h2>
<p>The Prophet ﷺ said: <em>"A supplication made between the adhan and the iqamah is not rejected"</em> (${sunnah("abudawud:521", "Sunan Abi Dawud 521")}). Use those quiet 5–10 minutes before congregational or home prayer instead of scrolling your phone.</p>
<h2>4. The special hour on Friday (Jumu'ah)</h2>
<p>There is an hour on Friday in which no Muslim asks Allah for something good except that He grants it (${sunnah("bukhari:935", "Sahih al-Bukhari 935")}). Many scholars identify the final hour before Maghrib on Friday as one of the strongest windows.</p>
<h2>5. While fasting and at iftar</h2>
<p>The supplication of a fasting person until they break their fast is among the duas specially mentioned in ${sunnah("tirmidhi:3598", "Jami at-Tirmidhi 3598")}.</p>
<h2>6. When rain falls and while travelling</h2>
<p>Narrations in ${sunnah("abudawud:2540", "Sunan Abi Dawud 2540")} and ${sunnah("tirmidhi:1905", "Jami at-Tirmidhi 1905")} highlight rainfall and lawful travel as moments to pause and ask Allah for good.</p>
<h2>How Allah answers dua</h2>
<p>Remember the Prophet's ﷺ teaching: Allah answers every sincere dua in one of three ways—granting what you asked, turning away an equal harm, or storing a greater reward for you in the Hereafter. Knowing that protects the heart from impatience.</p>`,
    faqs: [
      ["Why does it sometimes feel like my dua has not been answered?", "Allah answers with complete wisdom—sometimes immediately, sometimes later when you are ready, and sometimes by protecting you from harm you never saw."],
      ["Should I begin and end my dua in a particular way?", "Yes. Praising Allah and sending salawat upon the Prophet ﷺ at the beginning and end of dua is a well-known Sunnah etiquette (Jami at-Tirmidhi 3477)."],
    ],
    service: "wazaif-and-duas",
    related: ["how-to-pray-tahajjud-and-duas", "short-morning-evening-adhkar-list", "best-time-for-istikhara"],
  },
  {
    slug: "short-morning-evening-adhkar-list",
    category: "qurani-wazaif-and-duas",
    title: "Essential Morning and Evening Adhkar (Short Daily List)",
    h1: "A 5-Minute Morning and Evening Adhkar Routine",
    description:
      "Too busy for a 40-minute booklet? Start with this authentic 5-minute morning and evening adhkar list from Sahih al-Bukhari, Muslim and Abu Dawud.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Start with a five-minute Sunnah core after Fajr and after Asr: Ayat al-Kursi (once), the Three Quls (three times each), Sayyidul Istighfar (once), Bismillahilladhi la yadurru (three times), and Allahumma 'afini (three times).",
    body: `
<h2>Why small, steady adhkar beat long lists you quit</h2>
<p>Many people buy a thick dua booklet, read it enthusiastically for two mornings, and then drop it completely because work, school runs and commutes get in the way. The Sunnah is designed for real life: start with five authentic items you can read in five minutes every single day.</p>
<h2>When to read them</h2>
<ul>
<li><strong>Morning adhkar:</strong> Between Fajr prayer and sunrise (and if missed, later in the morning).</li>
<li><strong>Evening adhkar:</strong> Between Asr and Maghrib (or shortly after Maghrib if busy).</li>
</ul>
<h2>Your 5-minute authentic core</h2>
<ol>
<li><strong>Ayat al-Kursi (2:255):</strong> Once each morning and evening.</li>
<li><strong>Surah al-Ikhlas, al-Falaq and an-Nas:</strong> Three times each (${sunnah("abudawud:5082", "Sunan Abi Dawud 5082")}).</li>
<li><strong>Protection from sudden harm (3 times):</strong> <em>"Bismillahilladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim"</em> (${sunnah("abudawud:5088", "Sunan Abi Dawud 5088")}).</li>
<li><strong>Well-being in body and faith (3 times):</strong> <em>"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa Anta"</em> (${sunnah("abudawud:5090", "Sunan Abi Dawud 5090")}).</li>
<li><strong>Sayyidul Istighfar (Chief of Forgiveness, once):</strong> The Prophet ﷺ taught this comprehensive dua for forgiveness morning and evening (${sunnah("bukhari:6306", "Sahih al-Bukhari 6306")}).</li>
</ol>
<h2>One tip to never forget</h2>
<p>Attach your adhkar to something you already do every day—right after Fajr before opening your phone, and during your evening tea or commute. Pair this with our <a href="/guides/ayat-al-kursi-and-four-quls-routine/">Ayat al-Kursi and Four Quls guide</a>.</p>`,
    faqs: [
      ["Can I recite morning and evening adhkar while walking or commuting?", "Yes. Dhikr does not require wudu or sitting on a prayer mat—you can recite calmly while commuting or working."],
      ["What if I forget until after sunrise or after Maghrib?", "Read them as soon as you remember. Keeping the habit alive matters most."],
    ],
    service: "wazaif-and-duas",
    related: ["ayat-al-kursi-and-four-quls-routine", "what-is-a-wazifa-in-islam", "best-times-for-dua-in-islam"],
  },

  /* ============================================================================
   * PILLAR 5: MARRIAGE, RISHTA & FAMILY DUAS (#17 - #20)
   * ========================================================================== */
  {
    slug: "duas-for-good-rishta-and-spouse",
    category: "marriage-and-rishta",
    title: "Authentic Quranic Duas While Waiting for a Good Rishta",
    h1: "Authentic Quranic Duas for a Good Spouse and Rishta",
    description:
      "Waiting for the right marriage proposal? Read authentic Quranic duas like Surah al-Qasas 28:24 and Surah al-Furqan 25:74 with calm practical advice.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Two of the strongest Quranic duas while seeking a righteous spouse are Prophet Musa's dua (Quran 28:24) and the believers' dua for coolness of the eyes (Quran 25:74), paired with honest family effort and patience.",
    body: `
<h2>When waiting starts to feel heavy</h2>
<p>Delays in marriage proposals can wear down even the most patient person—especially when relatives ask intrusive questions at every wedding or family dinner. Remember that a delayed nikah is not a punishment, and rushing into an incompatible match out of pressure causes far deeper pain than waiting with dignity.</p>
<h2>1. The dua of Prophet Musa عليه السلام (${ayah("28:24")})</h2>
<p lang="ar" dir="rtl">رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ</p>
<p><strong>Transliteration:</strong> <em>Rabbi inni lima anzalta ilayya min khayrin faqir.</em></p>
<p><strong>Meaning:</strong> "My Lord, indeed I am, for whatever good You would send down to me, in need."</p>
<p>After Musa عليه السلام made this humble dua in Madyan, Allah provided him shelter, honest work and a righteous marriage. It is short enough to repeat in sujood every day.</p>
<h2>2. The believers' dua for family peace (${ayah("25:74")})</h2>
<p lang="ar" dir="rtl">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</p>
<p><strong>Meaning:</strong> "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous."</p>
<h2>3. Practical steps alongside dua</h2>
<ul>
<li><strong>Let trusted people know:</strong> Tell sincere family friends, masjid committees or reputable matchmakers what you are looking for.</li>
<li><strong>Focus on character over checklists:</strong> The Prophet ﷺ advised prioritizing religious commitment and good character (${sunnah("bukhari:5090", "Sahih al-Bukhari 5090")}).</li>
<li><strong>Guard your emotional well-being:</strong> Avoid anyone who claims a "curse" is blocking your rishta and asks for money to remove it.</li>
</ul>
<p>For compassionate support while you wait, visit our <a href="/waiting-for-a-rishta/">waiting for a rishta guidance</a> page or read <a href="/guides/questions-to-ask-before-accepting-a-rishta/">ten questions to ask before accepting a rishta</a>.</p>`,
    faqs: [
      ["Is there a specific wazifa that brings a proposal in 21 days?", "No. Marriage is part of Allah's decree and timing. Consistent Quranic dua, good character and proactive halal searching are the Prophetic way."],
      ["Should I pray istikhara before a proposal even arrives?", "Istikhara is prayed for a specific decision or person. While waiting, make general dua such as Quran 28:24 and 25:74."],
    ],
    service: "waiting-for-a-rishta",
    related: ["questions-to-ask-before-accepting-a-rishta", "istikhara-between-two-proposals", "pasand-ki-shadi-convincing-parents-halal-way"],
  },
  {
    slug: "pasand-ki-shadi-convincing-parents-halal-way",
    category: "marriage-and-rishta",
    title: "Love Marriage (Pasand ki Shadi) & Winning Parents' Trust",
    h1: "Love Marriage in Islam: How to Win Parents' Trust Respectfully",
    description:
      "Hoping for a halal love marriage (pasand ki shadi) while parents hesitate? Learn respectful steps, duas, and how to involve elders without breaking ties.",
    updated: "2026-12-03",
    minutes: 6,
    answer:
      "Approach pasand ki shadi openly and cleanly: keep interactions halal, pray istikhara honestly, listen to your parents' real concerns without shouting, and invite a respected elder or scholar to help both families talk.",
    body: `
<h2>Islam allows personal choice—and honours parents</h2>
<p>In Islam, marriage is neither forced upon a son or daughter nor hidden behind secretive relationships. When two adults wish to marry for the right reasons, the healthiest path is bringing both families into an honest, respectful conversation early.</p>
<h2>Why parents often say no at first</h2>
<p>Before reacting with anger, pause and listen to what sits underneath a parent's refusal. Often it is fear rather than cruelty:</p>
<ul>
<li>Fear that you are rushing without checking character, family stability or financial readiness.</li>
<li>Worry about cultural differences, language or living far away.</li>
<li>Hurt feelings at hearing about the relationship late or through someone else.</li>
</ul>
<h2>Five respectful steps that actually help</h2>
<ol>
<li><strong>Keep your own conduct clean:</strong> Pause private, unregulated messaging and show maturity through your actions and prayers.</li>
<li><strong>Pray istikhara with an open heart:</strong> Ask Allah to bring the nikah together only if it is truly good for your faith and life—not merely because you feel attached.</li>
<li><strong>Prepare real answers:</strong> Be ready to discuss living arrangements, career stability, faith compatibility and how both families will be respected.</li>
<li><strong>Involve a calm bridge-builder:</strong> A respected uncle, aunt, family friend or local imam can introduce the other family warmly and take tension out of the first meeting.</li>
<li><strong>Give parents time to process:</strong> First reactions are rarely final reactions. Steady respect over weeks wins far more trust than ultimatums.</li>
</ol>
<h2>Avoid manipulative shortcuts</h2>
<p>Never pay anyone claiming they can "soften" or "control" your parents' minds through secret rituals. Hearts belong to Allah alone. Read our <a href="/istikhara-for-love-marriage/">istikhara for love marriage</a> page if you want calm, halal guidance on speaking with your family.</p>`,
    faqs: [
      ["Is love marriage (pasand ki shadi) permissible in Islam?", "Yes. Mutual consent and personal compatibility are part of Islamic marriage, provided the courtship stays within halal boundaries and respects the rules of nikah."],
      ["What if my parents reject someone purely over caste or cultural background?", "Respond with patience and good manners, ask a respected scholar or elder to speak gently with them about Islamic priorities (character and deen), and keep making sincere dua."],
    ],
    service: "istikhara-for-love-marriage",
    related: ["duas-for-good-rishta-and-spouse", "questions-to-ask-before-accepting-a-rishta", "istikhara-vs-dua-vs-mashwara"],
  },
  {
    slug: "duas-for-husband-wife-love-and-harmony",
    category: "marriage-and-rishta",
    title: "Duas and Practical Steps for Husband-Wife Harmony",
    h1: "Islamic Duas and Practical Habits for a Calmer Marriage",
    description:
      "Going through tension in married life? Combine authentic Quranic duas for mercy and love with realistic communication habits for couples.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Allah placed love (mawaddah) and mercy (rahmah) at the heart of marriage (Quran 30:21). Pair sincere dua—like Quran 25:74 and seeking refuge from anger—with calm private conversations, fair boundaries and sincere apologies.",
    body: `
<h2>Every marriage has rough seasons</h2>
<p>Financial strain, exhaustion with young children, or living in an extended household can turn small misunderstandings into cold silence. The Quran describes marriage as a place of <em>sakinah</em> (tranquillity), <em>mawaddah</em> (affection) and <em>rahmah</em> (mercy) (${ayah("30:21")})—and mercy matters most on the days when affection feels tested.</p>
<h2>Authentic duas for your home</h2>
<ul>
<li><strong>For comfort in one another (${ayah("25:74")}):</strong> <em>"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun"</em> ("Our Lord, grant us from our spouses and children comfort to our eyes").</li>
<li><strong>When anger rises:</strong> Say <em>"A'udhu billahi minash-shaytanir-rajim"</em> (${sunnah("bukhari:3282", "Sahih al-Bukhari 3282")}), sit down, and pause the argument for 20 minutes before saying words you cannot take back.</li>
<li><strong>Making dua for your spouse by name:</strong> Ask Allah privately to bless your spouse's health, patience and heart—it softens your own heart immediately.</li>
</ul>
<h2>Four practical habits that protect a marriage</h2>
<ol>
<li><strong>Never argue in front of parents or children:</strong> Keep private disagreements private so outsiders do not take sides or hold grudges long after you have forgiven each other.</li>
<li><strong>Speak about one issue at a time:</strong> Avoid bringing up mistakes from three years ago during a discussion about today.</li>
<li><strong>Protect small daily kindnesses:</strong> Thanking each other for ordinary chores, greeting with <em>Assalamu alaikum</em>, and eating together without phones rebuilds warmth faster than grand gestures.</li>
<li><strong>Seek neutral help early:</strong> If the same argument repeats for months, speak with a qualified marriage counsellor or wise scholar before resentment hardens.</li>
</ol>
<p>Note: If there is physical, verbal or financial abuse, safety comes first—reach out immediately to trusted family and local support services. For calm Islamic counsel, visit our <a href="/marriage-guidance/">marriage guidance</a> page.</p>`,
    faqs: [
      ["Which surah brings peace to a home?", "Reciting Surah al-Baqarah regularly at home is specifically praised in Sahih Muslim 780 for bringing blessing and tranquillity into a household."],
      ["Can dua alone fix a marriage without changing behaviour?", "Dua softens hearts and opens doors, while Islam also calls both spouses to act with fairness, gentleness and accountability."],
    ],
    service: "marriage-guidance",
    related: ["resolving-family-disputes-islamic-way", "duas-for-anxiety-and-peace-of-heart", "istikhara-vs-dua-vs-mashwara"],
  },
  {
    slug: "resolving-family-disputes-islamic-way",
    category: "marriage-and-rishta",
    title: "Resolving Family & Sibling Disputes the Islamic Way",
    h1: "Resolving Family and Sibling Disputes in Islam",
    description:
      "Facing conflict with siblings, parents or in-laws over inheritance or misunderstandings? Learn Islamic principles of sulh (reconciliation) and healthy boundaries.",
    updated: "2026-12-03",
    minutes: 5,
    answer:
      "Islam emphasizes maintaining kinship (silah rahmi), fair reconciliation (sulh, Quran 49:9), avoiding gossip or suspicion, and bringing in a neutral, respected mediator when emotions run high.",
    body: `
<h2>Why family disputes hurt so deeply</h2>
<p>Disagreements with strangers fade quickly; disagreements with brothers, sisters, parents or in-laws linger for years and divide entire households. Often they start over inheritance, caregiving duties for elderly parents, or one careless remark repeated out of context.</p>
<h2>Core Islamic principles for reconciliation (Sulh)</h2>
<ul>
<li><strong>Make peace with justice:</strong> Allah commands believers to reconcile between disputing parties with fairness and equity (${ayah("49:9")}).</li>
<li><strong>Cut off rumour and suspicion:</strong> Verify what was actually said before reacting (${ayah("49:6")}), and do not allow third parties to carry hurtful gossip between rooms.</li>
<li><strong>Keep ties of kinship alive:</strong> The Prophet ﷺ taught that the true upholder of kinship is not the one who merely reciprocates kindness, but the one who reconnects even when ties are strained (${sunnah("bukhari:5991", "Sahih al-Bukhari 5991")}).</li>
</ul>
<h2>Practical steps to move from deadlock to peace</h2>
<ol>
<li><strong>Take the first small step:</strong> A brief, dignified <em>Assalamu alaikum</em> on Eid or checking in during illness breaks years of ice without needing to win every old argument.</li>
<li><strong>Separate money from emotion:</strong> For inheritance or shared property disputes, consult a qualified Islamic scholar for the Shariah shares and a solicitor for legal paperwork so fairness is clear to everyone.</li>
<li><strong>Use a neutral mediator:</strong> Choose one calm elder or scholar respected by both sides—someone who listens equally and does not gossip.</li>
<li><strong>Healthy boundaries are allowed:</strong> Keeping politeness and basic kinship ties does not mean tolerating ongoing abuse or financial exploitation.</li>
</ol>
<p>If your family wants a calm, neutral voice to talk through a disagreement, visit our <a href="/family-disputes/">family disputes guidance</a> page or book an <a href="/islamic-consultation/">Islamic consultation</a>.</p>`,
    faqs: [
      ["Is it sinful to keep respectful distance from a relative who causes constant harm?", "You should avoid cutting ties completely (such as greeting on Eid or praying for their good), while maintaining calm, healthy boundaries to protect your own family's peace."],
      ["Can Islamic consultation resolve a legal inheritance dispute?", "Religious consultation helps clarify Islamic principles and calm family tensions, while binding estate divisions should also be handled by a qualified legal professional."],
    ],
    service: "family-disputes",
    related: ["duas-for-husband-wife-love-and-harmony", "istikhara-vs-dua-vs-mashwara", "duas-for-anxiety-and-peace-of-heart"],
  },
];
