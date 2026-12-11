# SEO Audit & Implementation Report — Istikhara Today (`istikharatoday.com`)

**Prepared:** December 11, 2026  
**Website:** [https://istikharatoday.com/](https://istikharatoday.com/)  
**Brand / Lead Scholar:** Istikhara Today — Scholar Haider Shah  
**Primary Markets:** Pakistan (Lahore), United Kingdom (Manchester), and Worldwide Muslim Diaspora  
**Implementation Status:** All 11 in-code SEO tasks completed and QA-verified locally (pending push to `main` for Hostinger live deploy and external free-tool verification).

---

## 1. Executive Summary

A full technical, analytics, on-page, content, and live-SERP SEO audit was performed on `istikharatoday.com` (Next.js `16.4.6` static export). While the site already had strong foundational engineering—including static HTML rendering, HTTPS/HSTS, Brotli/Gzip compression, canonical trailing slashes, a 58-URL XML sitemap, `llms.txt`, and an automated Google Ads compliance guard—our inspection uncovered **1 Critical**, **5 High**, **4 Medium**, and **1 Low** verified SEO/analytics issues holding back organic visibility, SERP click-through rate (CTR), and conversion measurement.

All **11 code-level SEO tasks** have been implemented safely without altering visual design or breaking existing functionality, and validated via ESLint, TypeScript (`tsc --noEmit`), Google Ads compliance checks (`check-claims.mjs`), production static export (`next build`), broken-link/sitemap verification (`check-links.mjs`), and HTML output inspection.

> **Important Note on Organic Rankings:** Technical and on-page SEO fixes do not cause instant overnight ranking jumps. Once deployed and re-crawled by Google, ranking and impression improvements typically develop over **2 to 8+ weeks** (and 2 to 6 months on competitive head terms). No ranking gains are claimed in this report; instead, a **verified December 11, 2026 live SERP baseline** is recorded below for objective 14-day and 30-day comparison via Google Search Console.

---

## 2. Website Architecture Summary (Verified)

| Layer | Verified Implementation |
| :--- | :--- |
| **Framework** | Next.js `16.4.6`, React `19.3.0`, TypeScript `5`, App Router |
| **Rendering** | 100% Static Site Generation (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) |
| **Indexable Footprint** | **58 canonical URLs** in `sitemap.xml` (`1` Home, `10` Service pages, `9` Info/Legal pages, `1` Guides hub, `6` Category hubs, `31` Guide articles) |
| **Hosting & Deployment** | Hostinger shared hosting (Apache + Hostinger CDN) via GitHub Actions FTP deploy (`.github/workflows/deploy.yml`) + custom `public/.htaccess` |
| **Compliance & QA Guards** | `prebuild`: `scripts/check-claims.mjs` (blocks misleading/prohibited claims); `postbuild`: `scripts/check-links.mjs` (verifies links, assets, trailing slashes, and sitemap URLs); manual `scripts/indexnow.mjs` |
| **AI & Search Assets** | `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, Google verification HTML, Bing verification XML, IndexNow key |
| **Conversion Channels** | Direct WhatsApp PK (`+92 302 9290111`), WhatsApp UK (`07865 735327`), Phone Calls, and client-side WhatsApp pre-fill forms (`IstikharaForm`, `QuickContactForm`) |

---

## 3. Audit Methodology

1. **Full Codebase Inspection:** Inspected `next.config.ts`, `app/` routes, `components/`, `lib/`, `content/*.ts`, `public/.htaccess`, `scripts/`, and `.github/workflows/deploy.yml`.
2. **Live Production HTTP & HTML Audit:** Verified status codes, redirect chains (`http://`, `www.`, `/index.html`, `/blog/`, `/404`, withdrawn images `410 Gone`), response headers (`X-Robots-Tag`, `HSTS`, `Cache-Control`), live `robots.txt`, `sitemap.xml`, metadata, Open Graph/Twitter cards, and JSON-LD output.
3. **Live SERP & Competitor Benchmarking (Dec 11, 2026):** Audited live Google search results across branded, UK/Pakistan commercial, and informational queries to document verified baseline visibility and content gaps.
4. **Post-Implementation QA Verification:** Ran ESLint, TypeScript type-checking, compliance guard, Next.js static export, internal link graph analysis, and built HTML tag verification across `out/`.

---

## 4. Confirmed Audit Findings & Implemented Fixes

| # | Severity | Issue (Verified Before) | Fix Implemented | Affected Files |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Critical** | **Broken GTM Initialization:** `GTM-P3W5R3DD` loaded without `gtm.start` / `event: 'gtm.js'` push (called `gtag('js')` instead) and lacked `<noscript>` fallback. | Added `window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })` right after Consent Mode v2 default + added GTM `<noscript>` iframe. | `app/layout.tsx` |
| **2** | **High** | **Dangling JSON-LD `@id` Graph on 50+ Pages:** `Organization` (`/#org`) was only emitted on Homepage; all 10 Service pages, `/about/`, `/contact/`, and 31 Guides referenced an undefined `/#org`. Category hubs lacked `hasPart`. | Created `lib/schema.ts` emitting `Organization` + `WebSite` sitewide in `app/layout.tsx`, removed duplicate nodes from `app/page.tsx`, and added `hasPart` + `isPartOf` to Category `CollectionPage` & `Article` schemas. | `lib/schema.ts`, `app/layout.tsx`, `app/page.tsx`, `app/guides/page.tsx`, `app/guides/[slug]/page.tsx` |
| **3** | **High** | **Severe Thin Content on 7/10 Commercial Pages & Footer SERP Snippet Leak:** 7 service pages had only 101–156 words; `/how-it-works/` 57w, `/contact/` 63w, `/faq/` 7w body. Live Google SERPs displayed repetitive footer text (`istikharatoday.com logo...`) on 5/6 branded results. | Added `data-nosnippet` to `Footer`, `CookieBanner`, and `AnnouncementBar`. Expanded all 10 service pages and core trust pages with Quran/Sunnah references, UK (Manchester) & Pakistan (Lahore) relevance, checklists, and 3–10 FAQs (100% compliant with `check-claims.mjs`). | `content/pages.ts`, `components/Footer.tsx`, `components/CookieBanner.tsx`, `components/AnnouncementBar.tsx` |
| **4** | **High** | **Missing Custom 404 Page:** Broken URLs returned HTTP 404 + `noindex`, but rendered Next.js's generic unbranded 404 with Homepage `<title>` and zero navigation recovery links. | Created branded `app/not-found.tsx` with `Page Not Found | Istikhara Today` title, `robots: noindex, follow`, Urdu subtitle, and links to top services and guides. | `app/not-found.tsx` |
| **5** | **High** | **Open Graph Stripping & OG/Twitter Image Mismatch:** Child pages stripped `og:locale` and `1200×630` image dimensions; 5 service pages emitted square `600×600` WebP for OG vs wide `1200×630` JPG for Twitter. | Built `lib/metadata.ts` (`buildMetadata()`) ensuring consistent `og:locale="en_GB"`, `1200×630` share image dimensions/alt, and matching Twitter cards across all routes. Fixed 162-char guide description, 111-char hub descriptions, and title brand consistency. | `lib/metadata.ts`, `app/page.tsx`, `app/[slug]/page.tsx`, `app/guides/page.tsx`, `app/guides/[slug]/page.tsx`, `content/guides.ts`, `content/guides-extra-2.ts`, `content/pages.ts` |
| **6** | **High** | **Homepage H1 Missing Primary Keywords:** Homepage `<h1>` lacked `Online Istikhara` / `Islamic Guidance`. | Updated Homepage `<h1>` to `Online Istikhara & Islamic Guidance` and clarified Lahore (Pakistan), Manchester (UK), and worldwide consultation in hero copy. | `components/HomeSections.tsx` |
| **7** | **Medium** | **14 of 31 Guides (45%) Missing from Autolinker:** 4 newer guides had only 1 contextual inbound link. | Added targeted regex rules for all 14 uncovered guides in `lib/autolink.ts` (preserving `MAX_LINKS = 6`). Minimum contextual inbound links per guide rose from **1 to 3–6**. | `lib/autolink.ts` |
| **8** | **Medium** | **Direct WhatsApp & Call CTAs Untracked in `dataLayer`:** Only forms pushed events. | Created lightweight, PII-free `components/ClickTracker.tsx` tracking `whatsapp_click` and `phone_call` with `contact_office` (`pk`/`uk`), `contact_placement`, and `page_path`. | `components/ClickTracker.tsx`, `app/layout.tsx` |
| **9** | **Medium** | **Performance, Image Sizing, Cache & Session CLS:** `512×512` logo (`43.1 KB`) used at `44px`; `700`/`800` images declared `900×900`; `.jpg` missing from `.htaccess` cache; `AnnouncementBar` caused hydration CLS & ESLint error. | Generated optimized `144×144` `istikhara-logo-sm.webp` (**43.1 KB → 5.8 KB**, 86.5% smaller) for Header/Footer; aligned image attributes (`700×700`, `800×800`); added `jpe?g`/`image/jpeg` cache to `.htaccess`; refactored `AnnouncementBar` with `useSyncExternalStore` + pre-paint `.hide-announce` CSS class. | `public/uploads/2021/04/istikhara-logo-sm.webp`, `lib/content.ts`, `components/Header.tsx`, `components/Footer.tsx`, `components/HomeSections.tsx`, `components/AnnouncementBar.tsx`, `app/globals.css`, `public/.htaccess` |
| **10** | **Medium** | **Outdated Privacy Policy Disclosure:** `/privacy/` omitted `IstikharaForm` and GTM Consent Mode v2 cookies despite `CookieBanner` linking to it. | Updated `/privacy/` with accurate disclosures for both browser-only WhatsApp forms, `localStorage`/`sessionStorage`, and GTM Consent Mode v2. | `content/pages.ts` |
| **11** | **Low** | **Non-Standard `Host:` Directive in `robots.txt`:** Yandex-only line ignored by Google. | Removed `host` from `app/robots.ts` for clean Google Search Central output. | `app/robots.ts` |

---

## 5. Before / After Verified Measurements

### A. Automated Build, Code & Link Graph Metrics (100% Verified)

| Metric | Before | After |
| :--- | :--- | :--- |
| **ESLint (`npm run lint`)** | 1 error (`AnnouncementBar.tsx`) | **0 errors, 0 warnings** |
| **TypeScript (`tsc --noEmit`)** | Not run locally | **0 errors** |
| **Compliance Guard (`check-claims.mjs`)** | Passed | **Passed (37 files)** |
| **Static Build & Link Check** | 0 broken links | **64/64 routes built · 60 HTML checked · 0 broken links · 0 sitemap errors** |
| **Header/Footer Logo File Size** | `43.1 KB` (`512×512`) | **`5.8 KB` (`144×144`) — 86.5% reduction** |
| **Pages with Valid `@id: /#org` Node** | 1 / 58 (Homepage only) | **58 / 58 (100% sitewide)** |
| **Pages with `og:locale` + `1200×630` + Matching Twitter Image** | Partial / mismatched on subpages | **58 / 58 (100% consistent)** |
| **Guides Covered by Contextual Autolinker** | 17 / 31 (55%) | **31 / 31 (100%)** |
| **Minimum Contextual Inbound Links per Guide** | 1 | **3** (4 previously weak guides lifted to 3–4; 5 lifted to 4–6) |

### B. Commercial & Core Page Depth (Body Words / FAQs — Excludes Sidebar & Cards)

| URL | Before | After | Change |
| :--- | :---: | :---: | :---: |
| `/online-istikhara/` | 304w · 4 FAQs | **471w · 5 FAQs** | +55% words (+UK/PK desk section) |
| `/istikhara-for-marriage/` | 215w · 3 FAQs | **425w · 4 FAQs** | +98% words |
| `/istikhara-for-love-marriage/` | 226w · 3 FAQs | **404w · 4 FAQs** | +79% words |
| `/istikhara-for-business-career/` | 156w · 2 FAQs | **318w · 3 FAQs** | +104% words |
| `/waiting-for-a-rishta/` | 111w · 1 FAQ | **298w · 3 FAQs** | +168% words |
| `/wazaif-and-duas/` | 125w · 1 FAQ | **290w · 3 FAQs** | +132% words |
| `/family-disputes/` | 102w · 1 FAQ | **284w · 3 FAQs** | +178% words |
| `/marriage-guidance/` | 125w · 1 FAQ | **283w · 3 FAQs** | +126% words |
| `/islamic-consultation/` | 101w · 0 FAQs | **283w · 3 FAQs** | +180% words + 3 FAQs |
| `/quran-and-dua-guidance/` | 115w · 2 FAQs | **266w · 3 FAQs** | +131% words |
| `/how-it-works/` | 57w · 0 FAQs | **198w · 2 FAQs** | +247% words |
| `/contact/` | 63w | **176w** | +179% words |
| `/faq/` | 7w · 5 FAQs | **39w intro · 10 FAQs** | +100% FAQs |
| `/privacy/` | 128w (outdated) | **309w (accurate)** | Discloses Form & Consent Mode v2 |

### C. Core Web Vitals & Search Console Metrics (Requires External Verification)

| Metric | Status | Action Needed |
| :--- | :--- | :--- |
| **Mobile & Desktop PSI / LCP / INP / CLS** | **Not Audited — Requires Verification** | Run `pagespeed.web.dev` before & after Hostinger deploy and save values in `SEO-COMMAND-CENTER.html`. |
| **GSC Impressions / Clicks / Indexed Count** | **Not Audited — Requires Verification** | Verify property in Google Search Console and record Day-1 baseline. |
| **Backlink Profile & Referring Domains** | **Not Audited — Requires Verification** | Review GSC Links report / external backlink tool after connecting GSC. |

---

## 6. Verified Live SERP Baseline Snapshot (December 11, 2026)

| Query | Intent | Target URL | Dec 11 Baseline (Verified) | Key Live Competitors |
| :--- | :--- | :--- | :--- | :--- |
| `"istikhara today"` / `istikharatoday.com` | Branded | `/` + 5 URLs | **#1–#6 (6 URLs indexed)** *(footer snippet leak fixed in code)* | Own brand |
| `"online istikhara" UK Pakistan` | Commercial | `/` | **#8 (Page 1)** | `dawateislami.net`, `madanischolar.com`, `istikharaonline.pk` |
| `online istikhara` | Commercial | `/online-istikhara/` | **Not in Top 6** | `dawateislami.net`, `istikhara.app`, `ahtishamkazmi.com` |
| `online istikhara uk` | Commercial | `/online-istikhara/` | **Not in Top 6** | `siratguidance.store`, `madanischolar.com`, `istikharahome.com` |
| `online istikhara pakistan` | Commercial | `/online-istikhara/` | **Not in Top 6** | `dawateislami.net`, `roshnicentre.com`, `ahtishamkazmi.com` |
| `istikhara for marriage online` | Commercial | `/istikhara-for-marriage/` | **Not in Top 6** | `dawateislami.net`, `istikhara.app`, `roshnicentre.com` |
| `istikhara for love marriage` | Commercial | `/istikhara-for-love-marriage/` | **Not in Top 5** | `seekersguidance.org`, `yaqeeninstitute.org`, `professorrahat.com` |
| `how to pray istikhara step by step` | Informational | `/salat-al-istikhara/` | **Not in Top 5** | `islamic-relief.org`, `yaqeeninstitute.org`, `dar-us-salam.com` |
| `do you need a dream after istikhara` | Informational | `/guides/do-you-need-a-dream-after-istikhara/` | **Not in Top 5** | `seekersguidance.org`, `yaqeeninstitute.org`, YouTube |

*(Search volumes & keyword difficulty require Google Keyword Planner / GSC verification and are intentionally not fabricated.)*

---

## 7. Remaining Issues, External Dependencies & Risk Assessment

### External Actions Required After Deploying to Production (`git push`)
1. **Deploy Changes:** Pushing to `main` triggers `.github/workflows/deploy.yml` (Hostinger FTP mirror of `out/`). Note: `SEO-COMMAND-CENTER.html` and `SEO-AUDIT-AND-IMPLEMENTATION-REPORT.md` sit in the repo root and are **not** uploaded to Hostinger `public_html`.
2. **Google Search Console (`T-12`):** Connect free GSC account (do **not** delete existing `public/google14c8e85f235de2c9.html`), submit `https://istikharatoday.com/sitemap.xml`, and click *Request Indexing* on the homepage and top updated service pages.
3. **Bing Webmaster Tools & IndexNow (`T-12`):** Connect free Bing Webmaster Tools (preserve `public/BingSiteAuth.xml`), then run `npm run indexnow` after deploy.
4. **GTM / GA4 & PageSpeed Verification (`T-13`):** Verify `GTM-P3W5R3DD` firing and `contact_click` / `istikhara_form_submit` events via `tagassistant.google.com`. Run `pagespeed.web.dev` on Mobile & Desktop and record scores in `SEO-COMMAND-CENTER.html`.
5. **Hostinger 2-Hop Redirect (`http://www.istikharatoday.com/`):** Currently hops `http://www` → `301 https://www` → `301 https://non-www` (minor). Check Hostinger hPanel Force HTTPS order if single-hop perfection is desired.
6. **Genuine Client Reviews (`T-14`):** `content/reviews.ts` remains intentionally empty until real clients grant written permission (preserving ethical & Google Ads compliance).
7. **Unused Component (`components/ServiceCards.tsx`):** Identified as dead code (not imported anywhere); preserved untouched to avoid unnecessary file deletion without client review.

### Risk Assessment
- **Low Risk of Regression:** All edits stayed inside existing static SSG architecture, kept all URLs and `.htaccess` redirects intact, preserved `scripts/check-claims.mjs` compliance, and passed full `lint`, `tsc`, `build`, and `check-links` QA.
- **Compliance Safety:** Religious guidance disclaimers and non-guarantee boundaries were preserved across every expanded page to protect Google Ads & organic trust eligibility.

---

## 8. 30-Day Organic Growth Roadmap

- **Week 1 (Deploy, Index & Baseline):** Push changes to Hostinger, submit sitemap in GSC & Bing, run `npm run indexnow`, validate 3 URLs in Google Rich Results Test, and capture Day-1 GSC + PageSpeed baselines.
- **Week 2 (Monitoring & Snippet QA):** Confirm in GSC that updated service pages are re-indexed and Google snippets now show main body copy instead of footer boilerplate; verify GA4 WhatsApp & form conversion events in Realtime; gather 3–5 authentic client reviews with written permission.
- **Week 3 (Targeted Content Expansion):** Pull GSC "Page 2" queries (positions 11–20) and publish 2–4 deep guides (800–1,200 words) targeting UK/Pakistan intent (e.g., dedicated *Online Istikhara UK* & *Online Istikhara Pakistan* guides or expanded bilingual Urdu/Roman Urdu FAQ sections on top guides).
- **Week 4 (Authority & 30-Day Client Review):** Build legitimate brand profiles (e.g., YouTube/Instagram/Facebook Islamic guidance channels + ethical Muslim community listings) and add verified `sameAs` links to `lib/schema.ts`. Compare Day-30 vs Day-1 GSC impressions, clicks, and average positions inside `SEO-COMMAND-CENTER.html` for the client's 30-day review.
