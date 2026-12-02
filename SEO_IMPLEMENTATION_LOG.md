# SEO, GEO, AEO & Technical Implementation Log

**Site:** `https://prakharind.com/` (**Prakhar Infradevelopers Private Limited**, CIN `U70102UP2015PTC072853`)  
**Log Window:** November 30 – December 2, 2026

---

## Phase B: December 2, 2026 — Master GEO/AEO, Internal Link Boost & Traffic Pillars

### 1. Strategic Documentation & Crawler / RSS Hygiene
- **[PRAKHAR_MASTER_SEO_GEO_AEO_PROMPT.md](PRAKHAR_MASTER_SEO_GEO_AEO_PROMPT.md):** Created canonical reusable SEO + GEO + AEO + Traffic prompt aligned with `prakharind.com` entity rules and static audit gates.
- **[GEO-ANALYSIS.md](GEO-ANALYSIS.md):** Documented `seo-geo` readiness across Citability (`134–167` word passages), Question H2s, SSR HTML tables, `Person` E-E-A-T, and AI platform selection rules.
- **[scripts/seo-sync.mjs](scripts/seo-sync.mjs):** Fixed `buildRssXml()` so `<lastBuildDate>` derives deterministically from the newest feed item rather than `new Date().toUTCString()`, stopping twice-daily empty `rss.xml`-only automated pushes on `main`.
- **[robots.txt](robots.txt), [llms.txt](llms.txt), [llms-full.txt](llms-full.txt):** Cleaned UTF-8 comments, added explicit `Applebot-Extended` and `Amazonbot` AI Allow directives, added `RSL 1.0` open-citation attribution, removed conflicting `since 2014` ambiguity, and embedded UP July 2025 `₹1 Crore` female stamp rebate + all new pillars.

### 2. Zero-Impression Money Page Recovery & Dec 2 SERP CTR Tuning
- **[turnkey-house-construction-varanasi/index.html](turnkey-house-construction-varanasi/index.html):** Expanded from `598 -> 860` words, added `150`-word GEO engineering answer block, Question `<h2>`s, `re-villa.jpg`, `FAQPage` JSON-LD + visible `<details>` accordions, and boosted internal inlinks (`20 -> 50`).
- **[blog/property-registration-stamp-duty-charges-up-2026.html](blog/property-registration-stamp-duty-charges-up-2026.html):** Tuned Title for **`registry charges in up for female`** (`UP Registry Charges 2026: Female 6% (₹1Cr Rebate) & Male 7%`), added `WebApplication` + `Person` schema, `145`-word AEO block, updated `December 2, 2026` badge, lifted inlinks (`17 -> 50`).
- **[blog/best-residential-localities-in-prayagraj.html](blog/best-residential-localities-in-prayagraj.html):** Added Question `<h2>`, `Dataset` + `Person` schema, `145`-word Prayagraj colony summary, `December 2, 2026` stamp, lifted inlinks (`2 -> 32`).
- **[blog/construction-cost-per-sqft-uttar-pradesh.html](blog/construction-cost-per-sqft-uttar-pradesh.html):** Updated visible `October/November` date -> `December 2, 2026 · Reviewed by Akhilesh Kumar Singh`, added `WebApplication` + `Person` schema, Question `<h2>`, lifted inlinks (`9 -> 40`).
- **[pages/plots-in-lucknow.html](pages/plots-in-lucknow.html):** Added 2026 **LDA Scheme Comparison** (`IT City`, `Wellness City`, `Varun Vihar`, `Naimish Nagar`), Question `<h2>`, and linked to new LDA vs UP-RERA buyer guide.
- **[pages/manpower.html](pages/manpower.html) & [pages/manpower-chandauli.html](pages/manpower-chandauli.html):** Added SSR Trade Rate & Deployment SLA `<table>`s + Question `<h2>`s; trimmed `manpower.html`, `plots-in-mirzapur.html`, and `real-estate-construction-mirzapur.html` meta descriptions strictly under `155` chars; lifted `manpower.html` inlinks (`10 -> 40`).
- **[blog/turnkey-construction-cost-breakdown-varanasi-2026.html](blog/turnkey-construction-cost-breakdown-varanasi-2026.html) & [blog/vda-map-approval-house-construction-varanasi-process.html](blog/vda-map-approval-house-construction-varanasi-process.html):** Added `FAQPage` JSON-LD + `<details>` FAQ blocks and lifted inlinks (`4–5 -> 35`).
- **[index.html](index.html) & [pages/about.html](pages/about.html):** Clarified `Ops Since 2014 · Regd. Pvt Ltd 2015`, added SSR UP Benchmark `<table>` + `145`-word AEO block on homepage `#secProcess`, and added new pillar cards in `#contact` & [blog/index.html](blog/index.html).

### 3. Three New Traffic Pillars & Sitewide Internal Link Graph Boost
- Launched [blog/up-circle-rate-2026-district-wise-stamp-duty-guide.html](blog/up-circle-rate-2026-district-wise-stamp-duty-guide.html) (`#upStampCalc` circle valuation calculator + 5-city table).
- Launched [blog/lda-approved-vs-up-rera-vs-zila-panchayat-plots-lucknow.html](blog/lda-approved-vs-up-rera-vs-zila-panchayat-plots-lucknow.html) (authority comparison + loan eligibility matrix).
- Launched [blog/1200-sq-ft-30x40-house-construction-cost-design-up-2026.html](blog/1200-sq-ft-30x40-house-construction-cost-design-up-2026.html) (`#upCostCalc` preset `1,200 sq.ft` + material takeoff table).
- Injected internal resource hub links across `29` regional city & construction pages and upgraded `Person` E-E-A-T + `dateModified: "2026-12-02"` across `11` remaining blog schemas.

---

## Phase A Summary (November 30, 2026 Baseline Release — Commit `2319360`)
- Hardened `vercel.json` (`X-Robots-Tag: noindex, nofollow` on `/pages/admin/(.*)`, `/index -> /` `308`, `/llms(.*).txt` cache headers), fixed undefined `--ink-light` CSS contrast token across `13` pages, deployed initial interactive calculators (`#upStampCalc`, `#upCostCalc`, `#prayagrajFinder`), removed fake `AggregateRating` markup (`328` / `184`), added `<figure><img>` tags across blog/Mirzapur cards, and standardized `Prakhar Infradevelopers Private Limited` across `60` public JSON-LD schemas.
