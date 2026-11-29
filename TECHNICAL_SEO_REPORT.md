# Technical SEO, Security, Schema & Rendering Audit Report

**Property:** `https://prakharind.com/` (**Prakhar Infradevelopers Private Limited**)  
**Audit Tooling:** `npm run seo:audit -- --strict` (`scripts/seo-audit.mjs`), `scan_eeat_entity.py`, `verify_site.py`, Live HTTP security probe  
**Audit Date:** November 30, 2026

---

## 1. Automated Static Audit Score Summary (`scripts/seo-audit.mjs`)

- **Public Pages Audited:** `60`
- **Average SEO Score:** `100 / 100` *(up after fixing metadata, missing images, canonicals, structured data, and internal linking)*
- **Critical Issues:** `0`
- **Orphan Pages (`0` internal links):** `0`
- **Excluded Utility / Noindex Pages (`4`):** `pages/admin.html`, `pages/login.html`, `pages/signup.html`, `pages/admin/dashboard.html`

---

## 2. Critical & High-Priority Technical Repairs Executed

### A. Security & Sensitive URL Hygiene (`vercel.json` & `scripts/seo-lib.mjs`)
1. **`/pages/admin/dashboard.html` Live HTTP Header Hardening:** Live pre-fix HTTP check revealed `/pages/admin/dashboard.html` returned `HTTP 200` without an `X-Robots-Tag` response header. Added explicit `X-Robots-Tag: noindex, nofollow` HTTP headers in `vercel.json` for `/pages/admin/(.*)` AND added `pages/admin/dashboard.html` to `EXCLUDED_PUBLIC_PAGES` in `scripts/seo-lib.mjs`.
2. **Legacy Artifact & Script Checks:** Confirmed live HTTP status for legacy leak paths (`wp-config-remote.php` `403`, `unzip.php` `403`, `db_export.sql` `404`, `SEO_MASTER_AUDIT.md` `404`). `.vercelignore` excludes non-web `.md`/`.csv`/`scripts/` files from production hosting while retaining repo docs cleanly in Git.
3. **`/index` -> `/` Permanent Redirect (`308`):** GSC `Pages.csv` showed `/index.html` receiving `1` click / `19` impressions (`Pos 6.32`) alongside `/`. Added permanent `308` redirect in `vercel.json` (`/index` -> `/`) matching `/index.html` -> `/` and eliminated duplicate canonical signals.
4. **AI / LLM Discovery Caching:** Added `Cache-Control: public, max-age=3600` header rule in `vercel.json` for `/llms(.*).txt`.

### B. Critical CSS Contrast & Rendering Fix (`css/mnc-corporate.css`)
- **Defect Discovered:** `13` commercial & UP city/blog templates styled alternating sections with `background: var(--ink-light);` while placing white `#ffffff` `h2`/`h3` text or light `#cbd5e1` list items inside them. `--ink-light` was completely **undefined** in `:root`, causing white/light text to sit on light cream (`#faf9f5`).
- **Resolution:** Defined `--ink-light: #161b26;` in `:root`, added a dark contrast override rule `[style*="var(--ink-light)"]`, and styled responsive `.pk-tool-box` / `.pk-tool-grid` classes for mobile calculator UX.

### C. Legal Entity Disambiguation & Structured Data (`60/60` Public Pages)
- **Entity Graph Conflict Resolved:** Upgraded JSON-LD across all `60` public HTML pages so every `RealEstateAgent`, `GeneralContractor`, `HomeAndConstructionBusiness`, `Organization`, `publisher`, and `author` node uses:
  - **`@id`:** `https://prakharind.com/#business`
  - **`name`:** `Prakhar Infradevelopers Private Limited`
  - **`alternateName`:** `["Prakhar India", "Prakhar India Real Estate & Construction"]`
  - **Addresses:** Registered Office `318/1, Sanjay Nagar Colony, Nakkhighat, Varanasi, Uttar Pradesh 221007` and Purvanchal Operations Office `Near Forest Office Road, Jogiyabari, Anantram Patti, Mirzapur, Uttar Pradesh 231001`.
- **Fake Review (`AggregateRating`) Cleanup & Prevention Gate:** Removed hardcoded unverified `aggregateRating` and `reviewCount` blocks (`328`, `184`) from `pages/manpower.html`, `pages/manpower-chandauli.html`, and `pages/makan-banane-wala-thekedar.html`, and added a permanent warning rule inside `scripts/seo-audit.mjs` so unverified `AggregateRating` markup cannot creep back silently.
- **Image Coverage (`imgs >= 1`) & Alt/Dimensions:** Replaced CSS-background-only cards on `pages/plots-in-mirzapur.html` with `6` proper HTML `<img>` elements (`width`, `height`, `loading="lazy"`, descriptive `alt`), and added structured `<figure><img>` visual assets to all previously image-less blog guides (`best-residential-localities-in-prayagraj.html`, `property-registration-stamp-duty-charges-up-2026.html`, `construction-cost-per-sqft-uttar-pradesh.html`, `rera-approved-projects-in-varanasi-guide.html`, `ayodhya-real-estate-boom-ram-mandir-corridor.html`, `turnkey-house-construction-vs-local-thekedar-up.html`, `home-loan-documents-required-plot-house-construction-up.html`, `best-areas-to-buy-flat-in-lucknow-2026.html`, `plots-for-sale-in-mirzapur-buying-guide.html`), plus `civil-infrastructure.jpg` on `pages/government.html` (`230 KB` < `250 KB`).

### D. Cannibalization, Price Contradictions & Typo Fixes
- **Mirzapur Page Split (Zero Cannibalization):** Focused `pages/plots-in-mirzapur.html` cleanly on residential/commercial plot inventory (from `₹850/sq.ft`, `Dakhil Kharij`), while repositioning `pages/real-estate-construction-mirzapur.html` on **Turnkey House & Villa Construction (`₹1,450–₹2,400/sq.ft`)** with clear internal cross-links between them.
- **Turnkey Baseline Harmonized (`₹1,450/sq.ft`):** Eliminated `₹1,250` / `₹1,350` rate contradictions across `makan-banane-wala-thekedar.html` and `turnkey-house-construction-vs-local-thekedar-up.html`.
- **Stale Stamp Duty Law Fixed:** Corrected female stamp duty exemption on `property-registration-stamp-duty-charges-up-2026.html` and `rera-approved-projects-in-varanasi-guide.html` (`₹10,000` old cap -> UP Cabinet July 22, 2025 **`₹1 Crore` / max `₹1,00,000` saving** + `₹5,000` blood-relative gift deed), and corrected Joint ownership `7.5%` calculation errors (`₹1,87,500` on `₹25L`, `₹3,75,000` on `₹50L`, `₹7,50,000` on `₹1Cr`).
- **Stale Unverified Address Strings Purged:** Replaced `Prakhar India corporate tower` / `प्रखर इंडिया टॉवर, सिविल लाइंस` / `Grand Trunk Road Corridor` / boilerplate `since 2014` drift with verified Jogiyabari Mirzapur (`231001`) + Sanjay Nagar Colony Varanasi (`221007`, Regd. `2015`) entity text. Removed raw markdown backticks (`` `Dakhil Kharij` ``) from rendered HTML on `plots-in-mirzapur.html` and duplicated `.about-points` block on `government.html`.

---

## 3. Core Web Vitals & Mobile UX Architecture

- **Mobile Traffic Dominance (`77.5%` Impressions / `76.8%` Clicks):** All pages preserve the responsive `#mobileBottomBar`, `.menu-btn` (`type="button"`), `js/main.js` drawer, and newly styled `.pk-tool-box` responsive grid widgets with single-column collapse on viewports `< 768px`.
- **Deferred Asset Execution:** `js/mnc-corporate.js`, `js/main.js`, `js/seo-config.js`, and `js/seo-plugin.js` all load cleanly with `defer`; zero syntax errors verified via `node --check`.
- **Image Weight Check:** Verified all added JPGs (`civil-infrastructure.jpg`, `manpower-team.jpg`, `warehouse_manpower.jpg`, `re-villa.jpg`, `re-construction-site.jpg`, `re-hero-tower.jpg`, `mirzapur-chunar.jpg`, `re-commercial.jpg`, `re-interior.jpg`) are `<= 239 KB` (`re-township.jpg` at `255.8 KB` — already in repo, monitor for optional WebP/compression in next pass).
