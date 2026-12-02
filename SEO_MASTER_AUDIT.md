# Master Autonomous SEO, GEO, AEO & Digital Growth Audit — Prakhar India

**Audit Date:** December 2, 2026 *(Updated post-`2026-12-02` GSC ZIP inspection & GEO/AEO execution)*  
**Brand:** Prakhar India Real Estate & Construction (`https://prakharind.com/`)  
**Legal Entity:** **Prakhar Infradevelopers Private Limited** (CIN: `U70102UP2015PTC072853` · Registered August 21, 2015 · Initial operations started 2014)  
**Registered Office:** `318/1, Sanjay Nagar Colony, Nakkhighat, Varanasi, Uttar Pradesh 221007`  
**Purvanchal Operations Office:** `Near Forest Office Road, Jogiyabari, Anantram Patti, Mirzapur, Uttar Pradesh 231001`  
**Master Reusable System Prompt:** [PRAKHAR_MASTER_SEO_GEO_AEO_PROMPT.md](PRAKHAR_MASTER_SEO_GEO_AEO_PROMPT.md) · **GEO Readiness Report:** [GEO-ANALYSIS.md](GEO-ANALYSIS.md)

---

## 1. Crucial GSC Window Reality Check (`2026-12-02.zip` vs `2026-11-30.zip` vs `2026-11-23.zip`)

Your December 2 GSC ZIP (`https___prakharind.com_-Performance-on-Search-2026-12-02.zip`) is a **Last 24 hours** export (`Filters.csv`: `2026-12-01T19:30` to `2026-12-02T18:30`)—it is **not** comparable to a 3-month total (`3,438` impressions). Comparing like-for-like **24-hour snapshots** proves rapid ranking momentum right after our November 30 release:

| Snapshot Window | Duration | Clicks | Impressions | CTR | Key Ranking Movements Observed |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`2026-11-23` (Pre-Upgrade)** | 24 Hours | `0` | `40` | `0.00%` | `construction-cost-up` @ Pos `1.75` (`4i/0c`), `stamp-duty` @ Pos `7.67` (`3i/0c`) |
| **`2026-11-30` Baseline** | 92 Days (`Aug 28–Nov 27`) | `112` | `3,438` | `3.26%` | Latest 28d (`2,217i`, **+313.6% MoM**), `1.89%` CTR @ Pos `8.72` |
| **`2026-12-02` (48h Post-Deploy)** | **24 Hours** | **`3`** | **`124` (`+210%` vs Nov 23)** | **`2.42%`** | **`construction-cost-up` climbed to Pos `1.33`**; **`stamp-duty` jumped from 92d Pos `16.73` → `7.37` (`35i` in 24h!)**; `1000-sq-ft` drove `1c/8i` (`12.5%` CTR) |

### Why Impressions & Clicks Still Felt Constrained on Dec 2 (Root Causes Solved Today)
1. **9 Sitemap URLs Had `0` Impressions Across Both 92d & 24h Exports:** `turnkey-house-construction-varanasi/`, `manpower.html`, `government.html`, `about.html`, `vda-map-approval...`, `turnkey-construction-cost-breakdown-varanasi-2026.html`, `blog/`, `careers.html`, `compliance.html`.
2. **Severe Internal Link Starvation on Top Winners:** `best-residential-localities-in-prayagraj.html` (`612i`), `rera-approved-projects-in-varanasi-guide.html` (`164i`), and `1000-sq-ft-makan-banane-me-kharcha-up-2026.html` (`113i`) had **only `2` internal inlinks each** across the entire website.
3. **Mobile CTR Gap (`1c / 94i = 1.06%` Mobile vs `2c / 30i = 6.67%` Desktop in Dec 2 `24h`):** Mobile searches like `registry charges in up for female` (`2i @ 10.5`), `up registry rate` (`1i @ 6`), `posh area in prayagraj` (`2i @ 9.5`), and `plot for sale in lucknow` (`1i @ 10`) lacked immediate mobile-first title hooks (`Female 6% ₹1Cr Rebate`) and supporting legal/circle-rate pillars.
4. **Zero Rich Results (`Search appearance.csv = 0` Rows) & GEO Gaps:** `turnkey-house-construction-varanasi/` lacked `FAQPage` schema (`598` words), top calculator tools lacked `WebApplication`/`Dataset` schema + `Person` reviewer markup, and `robots.txt`/`llms.txt` needed complete AI bot + `RSL 1.0` + `134–167` word citable answer blocks.
5. **Noisy `rss.xml`-Only Autopilot Commits (`5` Empty Timestamp Pushes):** `scripts/seo-sync.mjs` stamped `new Date().toUTCString()` unconditionally in `rss.xml`, triggering repeated empty `rss.xml`-only pushes on `main`. Fixed deterministically today.

---

## 2. Dec 2 High-Impact SEO, GEO, AEO & Traffic Upgrades Executed Today

1. **Internal Link Graph Multipliers (`+29` Hub Injections):** Boosted internal inlinks across all city/district pages to route direct equity to previously starved URLs:
   - `turnkey-house-construction-varanasi/`: `20 -> 50` inlinks (+ `860` words, Question H2s, `FAQPage`, `re-villa.jpg`)
   - `property-registration-stamp-duty-charges-up-2026.html`: `17 -> 50` inlinks (`Female 6% ₹1Cr Rebate` title, `WebApplication`, `Person`, `Updated Dec 2, 2026`)
   - `construction-cost-per-sqft-uttar-pradesh.html`: `9 -> 40` inlinks (`Updated Dec 2, 2026`, `Person`, `WebApplication`)
   - `best-residential-localities-in-prayagraj.html`: `2 -> 32` inlinks (`Dataset`, `Person`, Question H2)
   - `rera-approved-projects-in-varanasi-guide.html`, `1000-sq-ft...`, `turnkey-breakdown-varanasi`, `vda-map-approval`: `2–5 -> 33–35` inlinks (`FAQPage` + `Person`)
   - `pages/manpower.html`: `10 -> 40` inlinks + structured SSR trade rate `<table>`
2. **Launched 3 High-Volume Traffic Pillar Pages (Zero Cannibalization):**
   - [up-circle-rate-2026-district-wise-stamp-duty-guide.html](blog/up-circle-rate-2026-district-wise-stamp-duty-guide.html) — Targets `circle rate up 2026` (already seen @ Pos `20` in Dec 2 GSC) with `#upStampCalc` circle valuation estimator + district matrix.
   - [lda-approved-vs-up-rera-vs-zila-panchayat-plots-lucknow.html](blog/lda-approved-vs-up-rera-vs-zila-panchayat-plots-lucknow.html) — Boosts Lucknow plot queries (`5i` across 3 queries in Dec 2 `24h`: `residential plots in lucknow`, `plot for sale in lucknow`, `lucknow plots`).
   - [1200-sq-ft-30x40-house-construction-cost-design-up-2026.html](blog/1200-sq-ft-30x40-house-construction-cost-design-up-2026.html) — Captures UP's highest-demand `30x40` family plot construction search (`₹17.4L–₹22.2L` + `#upCostCalc` preset `1,200 sq.ft`).
3. **GEO & Crawler Infrastructure:** Updated `robots.txt` (`Applebot-Extended`, `Amazonbot`, `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), refreshed `/llms.txt` & `/llms-full.txt` (`RSL 1.0` + December 2026 verified benchmarks), clarified `Ops 2014 / Regd. Pvt Ltd 2015` across `index.html` + `pages/about.html`, and stabilized `scripts/seo-sync.mjs`.

---

## 3. Pending User Approvals & Off-Page Execution (Still Required for Full Velocity)

1. **GA4 & Clarity IDs ([js/seo-config.js](js/seo-config.js)):** Supply live Measurement/Project IDs (`""` right now) to track `tel_click`, `whatsapp_click`, `form_submit`, and `interactive_tool_used`.
2. **UP-RERA Registration Numbers ([pages/compliance.html](pages/compliance.html)):** Provide verified promoter/agent IDs for public trust & AI entity citations.
3. **Google Business Profile & Legacy Citations (`RealEstateIndia.com` & `Justdial`):** Set GBP Primary = `Turnkey Contractor` + Secondary = `Real Estate Developer`; update stale `RealEstateIndia.com` profile (`PRAKHAR INFRA DEVELOPERS Pvt.Ltd`, Sultanpur Varanasi, `+91-73986xxxxx`) to Sanjay Nagar 221007 / Jogiyabari 231001 / `+91 90444 99111`.
4. **Authentic Walkthrough Videos & Geotagged Photos ([pages/projects.html](pages/projects.html) + YouTube):** Brand mentions across YouTube (`0.737` correlation in Ahrefs AI study) and real non-stock handover photos multiply both ChatGPT/AI citations and local pack clicks.
