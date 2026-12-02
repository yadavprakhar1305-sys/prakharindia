# GEO & AI Search Readiness Analysis — Prakhar India (`prakharind.com`)

**Audit Date:** December 2, 2026  
**Framework:** `seo-geo` (`Citability 25% · Structure 20% · Multi-Modal 15% · Authority 20% · Technical Accessibility 20%`)  
**Assessed Domain:** `https://prakharind.com/` (**Prakhar Infradevelopers Private Limited**)

---

## 1. GEO Readiness Baseline & Target After Dec 2 Upgrades

| GEO Dimension (Weight) | Pre-Fix Audit Findings (`Dec 2 Morning`) | Targeted Fixes Applied Today (`Dec 2 Wave`) |
| :--- | :--- | :--- |
| **1. Passage Citability (25%)** | Many hero paragraphs were short promotional lines (`20–35 words`) rather than self-contained `134–167` word answer blocks; `llms.txt` still cited `since 2014` instead of dual `Ops 2014 / Pvt Ltd Regd. 2015`. | Adding `134–167` word quotable factual answer passages with primary UP sources (`UP Cabinet July 22 2025`, `VDA`, `LDA`, `IS 456:2000`) across homepage, Varanasi turnkey, Stamp Duty, Prayagraj, UP Cost, Lucknow plots, and 3 new pillars. |
| **2. Structural Readability & AEO (20%)** | `index.html`, `plots-in-lucknow.html`, `manpower-chandauli.html`, `prayagraj.html`, `turnkey-varanasi` had **0 Question-based `<h2>` headings**; `manpower.html` & `manpower-chandauli.html` lacked HTML `<table>` comparisons; `turnkey-house-construction-varanasi/` lacked `FAQPage` JSON-LD. | Rewriting section H2s into direct natural-language Questions (`What is...`, `How much...`), adding SSR HTML comparison tables across Manpower/Chandauli/Lucknow/Turnkey/Circle-Rate pages, and adding `FAQPage` + `Person` schema. |
| **3. Multi-Modal & Interactive Utilities (15%)** | Calculators (`#upStampCalc`, `#upCostCalc`, `#prayagrajFinder`, `#estimator`) existed on 4 pages; Lucknow plots & Circle Rate guides needed richer interactive/tabular data, and Stamp Duty/Cost calculators lacked `WebApplication` schema. | Adding `Circle Rate Estimator`, `30x40 1200 Sq Ft Calculator` integration, `WebApplication` / `Dataset` schema on interactive calculators, and compressed `<figure><img>` assets (`<= 239 KB`) on all new pages. |
| **4. Authority & E-E-A-T Signals (20%)** | `tavily_search` live snippets still surfaced `"Updated: October 2026 By Prakhar India Estimators"` on UP Cost Guide and `"ESTD. 2014"` on homepage; only 3 of 12 blog posts had `Person` author schema (`Akhilesh Kumar Singh`, `Arun Kumar Singh`); off-site citations (`Wikipedia`, `YouTube`, `Reddit`, `CREDAI`, `RealEstateIndia`) still weak or stale. | Updating visible `"Updated & Verified: December 2026"` & named `Person` Director/Engineering Desk review across blogs; fixing live homepage `since 2014` ambiguity; preserving strict Pending Off-Page checklist (GBP, YouTube shorts/walkthroughs, RealEstateIndia NAP cleanup). |
| **5. Technical AI Accessibility (20%)** | Static HTML/SSR renders cleanly (`200 OK` to `Googlebot`), `robots.txt` had minor UTF-8 mojibake (`â€”`), missed explicit `Applebot-Extended` / `Amazonbot` directives, and `scripts/seo-sync.mjs` pushed noisy timestamp-only `rss.xml` commits twice daily. | Cleaning `robots.txt` UTF-8 & adding complete AI crawler Allow directives + `LLMs-txt` reference; updating `/llms.txt` & `/llms-full.txt` with `RSL 1.0` open-citation attribution + UP July 2025 Stamp Duty/Circle Rate facts; fixing deterministic `rss.xml` `lastBuildDate`. |

---

## 2. Platform-by-Platform Citation Strategy

| Platform | Primary Selection Logic | Concrete Actions Executed & Pending |
| :--- | :--- | :--- |
| **Google AI Overviews** | `92%` of citations come from Top-10 ranking URLs with crisp 40–60 word opening answers, Question H2s & tables. | Pushing `construction-cost-per-sqft` (`Pos 1.33`), `prayagraj` (`Pos 5.85`), `stamp-duty` (`Pos 7.37`), `rera-varanasi` (`Pos 9.5`), and `plots-in-mirzapur` (`Pos 10`) into AIO selection via clean `<table>` + Question H2 + internal link equity. |
| **Bing Copilot & DuckDuckGo** | Driven directly by **IndexNow (`200 OK`)**, valid Schema JSON-LD, and clean SSR tables. | Every deploy finishes with `npm run seo:indexnow`; adding `Bing Places` dual-pin NAP (`Varanasi 221007` + `Mirzapur 231001`). |
| **Perplexity AI** | Favors freshly dated guides (`2026`), explicit legal/statistical sources, and `PerplexityBot` + `llms-full.txt` access. | Explicit `PerplexityBot` Allow in `robots.txt`, updated `llms-full.txt` (`December 2026`) with exact UP Stamp Duty (`₹1 Cr`), Circle Rate, and VDA/LDA comparisons. |
| **ChatGPT Search** | Relies on `OAI-SearchBot`/`GPTBot` crawl + consistent entity verification across corporate registries & web mentions. | Disambiguated `Prakhar Infradevelopers Private Limited` (`CIN U70102UP2015PTC072853`) across all 60+ pages, `llms.txt`, and `RSL 1.0` open citation terms; flagged off-site YouTube/Reddit/CREDAI/RealEstateIndia brand mentions as top off-page lever. |

---

## 3. Off-Page GEO Multiplier Gap (Brand Mentions Correlate `3x` Higher Than Backlinks)
Per `seo-geo` benchmarks, brand mentions on **YouTube**, **industry directories/forums**, and **corporate registries** drive AI citations more strongly than raw backlink volume alone. To maximize AI citations alongside on-site GEO:
1. Publish verified site-walkthrough & cost-explainer videos on **YouTube** (`Prakhar Infradevelopers Private Limited — Varanasi & Mirzapur`) embedding transcripts & `prakharind.com` links.
2. Clean up stale `RealEstateIndia.com` & `Justdial` citations (`Pending Action #4`) so ChatGPT/Perplexity cross-verification never mixes `Sultanpur Varanasi` / `+91-73986xxxxx` with live `Sanjay Nagar Colony 221007` / `Jogiyabari 231001` / `+91 90444 99111`.
