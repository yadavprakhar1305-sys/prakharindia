# Master SEO, GEO, AEO & Digital Growth Audit — Prakhar India (prakharind.com)

**Audit Date:** November 30, 2026  
**Brand:** Prakhar India Real Estate & Construction  
**Legal Entity:** **Prakhar Infradevelopers Private Limited** (MCA CIN: `U70102UP2015PTC072853` · Inc. August 21, 2015)  
**Registered Office:** `318/1, Sanjay Nagar Colony, Nakkhighat, Varanasi, Uttar Pradesh 221007`  
**Purvanchal Operations Office:** `Near Forest Office Road, Jogiyabari, Anantram Patti, Mirzapur, Uttar Pradesh 231001`  
**GSC Dataset Analyzed:** `https___prakharind.com_-Performance-on-Search-2026-11-30.zip` (`2026-08-28` to `2026-11-27`, 92 days)

---

## 1. Executive Summary & Core Diagnosis

`https://prakharind.com/` is undergoing rapid impression expansion (**+313.6% month-over-month** from `536` impressions in `Oct 03–Oct 30` to `2,217` impressions in `Oct 31–Nov 27`), yet **92-day site CTR sits at `3.26%` (`112` clicks / `3,438` impressions)** and **Latest 28-day CTR dropped to `1.89%` (`42` clicks / `2,217` impressions)** despite a strong weighted average position of **`8.72`**.

### Why Impressions Are Not Converting Into Clicks (Measured Root Causes)
1. **Static Blog Content vs. Interactive Calculator SERPs (`~1,463` Page-1/Page-2 Impressions, Only `12` Clicks):**
   - `/blog/best-residential-localities-in-prayagraj.html`: `8` clicks / `612` impressions (**`1.31%` CTR**) @ Pos `6.31`. Pulled `posh area in prayagraj` (`31i`, Pos `10.45`), `prayagraj colony name` (`27i`, Pos `6.07`), and `prayagraj posh area` (`26i`, Pos `6.15`) but lacked a filterable colony list and `ADA Colony Naini` / `Tagore Town` rate matrix.
   - `/blog/property-registration-stamp-duty-charges-up-2026.html`: `1` click / `491` impressions (**`0.20%` CTR**) @ Pos `16.73`. Had an outdated female rebate FAQ (`₹10,000` vs UP Cabinet July 22, 2025 **`₹1,00,000` rebate up to `₹1 Crore`**), a broken Joint `7.5%` example calculation table, and no interactive calculator.
   - `/blog/construction-cost-per-sqft-uttar-pradesh.html`: `1` click / `247` impressions (**`0.40%` CTR**) @ **Pos `2.16`**. Ranking Top-3 nationally/statewide but losing clicks to `buildcost.in`, `gharkabudget.com`, and `joinekatra.com` which offer immediate on-page cost calculators.
   - `/blog/1000-sq-ft-makan-banane-me-kharcha-up-2026.html`: `1` click / `113` impressions (**`0.88%` CTR**) @ Pos `5.24`. Static text without an interactive saria/cement/rate calculator.
2. **Broken CSS Variable Rendering Invisible Headings & Text (`--ink-light` Defect):**
   - `13` commercial/blog pages applied `background: var(--ink-light);` where `--ink-light` was **undefined** in `css/mnc-corporate.css`, falling back to light `#faf9f5` page background while card headings used `#ffffff` and body copy used muted slate `#cbd5e1` — rendering headings virtually invisible on those bands. Fixed sitewide in `css/mnc-corporate.css`.
3. **Critical Schema & SERP Appeal Suppression (`Search appearance.csv` = `0` Rows):**
   - Zero FAQ/rich snippet impressions appeared in GSC despite FAQ content. Meanwhile, `manpower.html` (`0` GSC impressions), `manpower-chandauli.html`, and `makan-banane-wala-thekedar.html` carried unverified hardcoded `aggregateRating` (`328` / `184` reviews), risking rich-result suppression and Google manual spam action. All unverified `AggregateRating` markup has been removed.
4. **Canonical `/index.html` Split & Entity Ambiguity (`Prakhar Infradevelopers Pvt Ltd` vs. `Prakhar Architecture`):**
   - GSC `Pages.csv` recorded `/index.html` still competing with `/` (`1c / 19i @ Pos 6.32`). Added permanent `308` `/index -> /` rule in `vercel.json`.
   - `36` public pages lacked `Prakhar Infradevelopers Private Limited` inside JSON-LD, and `blog/vindhyachal-corridor...` + `pages/locations.html` still referenced stale unverified office names (`प्रखर इंडिया टॉवर` / `corporate tower`). All `60` public pages now bind `@id: https://prakharind.com/#business` to `Prakhar Infradevelopers Private Limited` with verified Varanasi Registered (`221007`) and Mirzapur Ops (`231001`) addresses.
5. **Security / Admin Indexing Exposure Check (Live Production Audit):**
   - `https://prakharind.com/pages/admin/dashboard.html` returned `HTTP 200` with **no `X-Robots-Tag` header**. Hardened `vercel.json` to emit `X-Robots-Tag: noindex, nofollow` across `/pages/admin/(.*)` and excluded it from public SEO audits (`wp-config-remote.php` & `unzip.php` returned `403`, `db_export.sql` returned `404`).

---

## 2. Full GSC Data Intelligence (`2026-11-30` Export)

> **Data Integrity Note:** `Chart.csv`, `Devices.csv`, and `Countries.csv` reflect deduplicated site-level totals (`112` clicks / `3,438` impressions). `Pages.csv` sums to `118` clicks / `3,986` impressions because GSC counts multiple site URLs on the same SERP separately. `Queries.csv` (`269` rows) sums to `2` clicks / `704` impressions because Google anonymizes rare/local queries (`110` clicks / `2,734` impressions anonymized). Prior `2026-11-23` 24h data is preserved separately in `GSC_DATA_ANALYSIS.csv` without summing overlapping windows.

### Period-Over-Period Trajectory (92 Days from `Chart.csv`)
| Window | Days | Clicks | Impressions | CTR | Weighted Avg Pos | Observation |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Prior Baseline (`2026-08-28` – `2026-10-02`)** | 36 | 55 | 685 | 8.03% | 4.29 | Brand-dominated homepage queries |
| **Previous 28 Days (`2026-10-03` – `2026-10-30`)** | 28 | 15 | 536 | 2.80% | 13.20 | New city/blog pages entering index deep on Page 2 |
| **Latest 28 Days (`2026-10-31` – `2026-11-27`)** | 28 | **42** | **2,217** | **1.89%** | **8.72** | **+313.6% MoM impression surge** & Page-1 breakthrough, CTR bottlenecked by static UX |
| **Total Export (`2026-08-28` – `2026-11-27`)** | **92** | **112** | **3,438** | **3.26%** | **8.53** | Primary focus: lift Latest-28d CTR from 1.89% -> 4%+ |

### Device & Geographic Breakdown
- **Mobile:** `86` clicks (`76.8%` of clicks) / `2,664` impressions (`77.5%`) / `3.23%` CTR / Pos `6.25` — mobile-first SERP snippet length (≤60-char titles, calculator hooks early in meta descriptions) is non-negotiable.
- **Desktop:** `26` clicks / `747` impressions / `3.48%` CTR / Pos `16.81`.
- **Tablet:** `0` clicks / `27` impressions / Pos `5.30`.
- **India:** `111` clicks (`99.1%`) / `3,284` impressions (`95.5%`) / `3.38%` CTR / Pos `8.21`. Remainder across `46` secondary countries (`United States 44i`, `UAE 13i`, `Saudi Arabia 8i` — mostly NRI/global English queries).

### Top Performing & High-Leak Pages (`Pages.csv`)
| URL Path | Clicks | Impressions | CTR | Avg Pos | Status & Action Taken |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/` | 77 | 1,162 | 6.63% | 4.29 | Added `/index` 308 redirect; added direct cards to Top-5 UP calculators |
| `/blog/best-residential-localities-in-prayagraj.html` | 8 | 612 | 1.31% | 6.31 | Rebuilt around Posh Areas/Colonies; added `#prayagrajFinder` + 16 colonies |
| `/blog/property-registration-stamp-duty-charges-up-2026.html` | 1 | 491 | 0.20% | 16.73 | Added `#upStampCalc`, July 2025 ₹1Cr female rebate & ₹5k gift deed, fixed math |
| `/blog/construction-cost-per-sqft-uttar-pradesh.html` | 1 | 247 | 0.40% | 2.16 | Added `#upCostCalc` BOQ tool, UP city tiers & image; tightened snippet |
| `/pages/locations.html` | 10 | 210 | 4.76% | 5.93 | Removed stale tower copy, added Legal Entity schema & Varanasi turnkey link |
| `/blog/rera-approved-projects-in-varanasi-guide.html` | 2 | 164 | 1.22% | 8.12 | Fixed stale ₹10k rebate FAQ, added Turnkey Varanasi CTA & `re-villa.jpg` |
| `/pages/manpower-chandauli.html` | 4 | 123 | 3.25% | 7.50 | Removed fake reviews (`184`), tightened 58ch title, added `warehouse_manpower.jpg` |
| `/blog/1000-sq-ft-makan-banane-me-kharcha-up-2026.html` | 1 | 113 | 0.88% | 5.24 | Aligned `₹14.5L–₹18.5L`, added interactive Hinglish `#upCostCalc` |
| `/pages/grievance.html` | 2 | 90 | 2.22% | 9.96 | Added BreadcrumbList & `Prakhar Infradevelopers Private Limited` schema |
| `/pages/contact.html` | 3 | 67 | 4.48% | 12.82 | Dual Varanasi + Mirzapur office schema verified |
| `/pages/makan-banane-wala-thekedar.html` | 2 | 62 | 3.23% | 7.26 | Removed fake reviews (`328`), unified `₹1,450/sq.ft` across FAQ/form/footer |
| `/blog/ayodhya-real-estate-boom-ram-mandir-corridor.html` | 0 | 57 | 0.00% | 12.89 | Shortened title 59ch, added ADA check steps, `FAQPage` & image |
| `/pages/plots-in-lucknow.html` | 2 | 55 | 3.64% | 27.04 | Unified Legal Entity schema/footer; Q2 LDA vs UP-RERA buyer guide planned |
| `/pages/plots-in-mirzapur.html` | 0 | 53 | 0.00% | 7.02 | Price-led title (`from ₹850/sq.ft`), 6 HTML `<img>` cards, removed backticks, added FAQ |
| `/blog/home-loan-documents-required-plot-house-construction-up.html` | 0 | 51 | 0.00% | 57.16 | Added `re-villa.jpg`, `dateModified: 2026-11-30` & Stamp Duty Calculator CTA |

---

## 3. GEO (Generative Engine Optimization) & AEO Audit

1. **AI Entity Graph Reinforcement (`ChatGPT`, `Perplexity`, `Google AI Overviews`, `Copilot`):**
   - `Prakhar Infradevelopers Private Limited` (CIN `U70102UP2015PTC072853`) previously conflicted with an unrelated firm (*Prakhar Architecture*) in local/design entities. Every single public page (`60/60`) now declares `@id: https://prakharind.com/#business`, official corporate name, Registered Varanasi address (`221007`), and Mirzapur Operations Office (`231001`).
   - Added explicit `Cache-Control` headers for `/llms.txt` and `/llms-full.txt` alongside `npm run seo:indexnow` support so Bing/Copilot/Perplexity index verified UP rate benchmarks (`₹1,450–₹2,400/sq.ft`) cleanly.
2. **AEO Concise Q&A Capture:**
   - Added visible `<details>` Q&A accordions paired with valid `FAQPage` JSON-LD on `plots-in-mirzapur.html`, `real-estate-construction-mirzapur.html`, `government.html`, `ayodhya-real-estate-boom-ram-mandir-corridor.html`, and `turnkey-house-construction-vs-local-thekedar-up.html`.
   - Updated UP Stamp Duty tables and FAQ answers to match current July 2025 UP Government policy (`₹1 Crore` female exemption threshold + `₹5,000` blood-relative Gift Deed stamp duty), making `prakharind.com` accurately citable by AI search answers.

---

## 4. Tracking, Analytics & CRO Status

- **Event Instrumentation Ready (`js/seo-plugin.js`):** Automatically dispatches GA4 / Clarity events for `tel_click`, `whatsapp_click`, `email_click`, `form_submit`, and `interactive_tool_used` (covering `#upCostCalc`, `#upStampCalc`, `#prayagrajFinder`, `#estimator`, and the Mirzapur 3D explorer).
- **Analytics ID Gap (Blocking Live Attribution):** `js/seo-config.js` still contains empty strings (`ga4MeasurementId: ""`, `clarityProjectId: ""`), meaning **GA4 & Clarity session/lead data cannot yet be inspected directly**.

---

## 5. Pending Actions Requiring User Approval

| Priority | Item | Why User Action / Verification Is Needed | Target Destination |
| :---: | :--- | :--- | :--- |
| **1 (Critical)** | **Provide Real GA4 Measurement ID (`G-XXXXXXXXXX`) & Microsoft Clarity Project ID** | Per rules, analytics IDs must never be fabricated. Adding real IDs activates full `tel_click`, `whatsapp_click`, and interactive calculator attribution. | [`js/seo-config.js`](js/seo-config.js) |
| **2 (High)** | **Verify & Publish Active UP-RERA Agent/Promoter Registration ID(s)** | Live compliance credibility on `compliance.html` and UP RERA backlinks requires authentic owner-verified UP-RERA numbers (never guessed). | [`pages/compliance.html`](pages/compliance.html) |
| **3 (High)** | **Claim & Update Google Business Profile (GBP) Categories & Service Areas** | Set Primary Category = `Turnkey Contractor` / `General Contractor` and Secondary = `Real Estate Developer`; set Service Areas to `Varanasi`, `Mirzapur`, `Chandauli`, `Prayagraj`. | Google Business Profile |
| **4 (High)** | **Remediate Legacy Third-Party Profile (`RealEstateIndia.com` & `Justdial`)** | Live audit spotted a stale `RealEstateIndia.com` record (`PRAKHAR INFRA DEVELOPERS Pvt.Ltd`, Sultanpur Varanasi, `+91-73986xxxxx`) and legacy Justdial Mukeri Bazar mentions. Owner must claim/correct to Varanasi `221007` + Mirzapur `231001` + `+91 90444 99111`. | `realestateindia.com`, `justdial.com` |
| **5 (Medium)** | **Approve Publishing Real Handover Project Photos & Non-Stock Site Galleries** | `projects.html` and future Q1 case studies need 3–6 authentic geotagged client site photos with permission to build E-E-A-T proof. | [`pages/projects.html`](pages/projects.html) |
