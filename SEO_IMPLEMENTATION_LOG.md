# SEO, GEO, AEO & Technical Implementation Log

**Site:** `https://prakharind.com/` (**Prakhar Infradevelopers Private Limited**, CIN `U70102UP2015PTC072853`)  
**Log Window:** November 2026 (Updated November 30, 2026 post `2026-11-30` GSC analysis)

---

## 1. Infrastructure, Security & UI Fixes Deployed (`Nov 30, 2026`)

1. **`vercel.json`:**
   - Added permanent `308` redirect `/index` -> `/` (ending GSC `/index.html` canonical leak alongside `/`).
   - Added HTTP response header `X-Robots-Tag: noindex, nofollow` for `/pages/admin/(.*)` (securing `admin/dashboard.html`, which previously returned `200` without robots headers).
   - Added `Cache-Control: public, max-age=3600` on `/llms(.*).txt`.
2. **`css/mnc-corporate.css`:**
   - Defined missing `--ink-light: #161b26;` root token + dark background contrast rules (`[style*="var(--ink-light)"]`), fixing white headings/light body text invisible on cream backgrounds across `13` pages.
   - Added mobile-first responsive `.pk-tool-box`, `.pk-tool-grid`, and `.pk-tool-result` styles for interactive calculators.
3. **`js/mnc-corporate.js`:**
   - Implemented interactive `initStampDutyCalculator()` (`#upStampCalc`), `initBlogCostCalculator()` (`#upCostCalc` in English & Hinglish), and `initColonyFilter()` (`#prayagrajFinder` / `#prayagrajColonyTable`) using shared `formatINR()`.
4. **`js/seo-plugin.js`:**
   - Added automatic GA4/Clarity event dispatch for `email_click` (`mailto:`) and `interactive_tool_used` (`[data-track-tool]`) alongside existing `tel_click`, `whatsapp_click`, and `form_submit` hooks (`awaiting real IDs in js/seo-config.js`).
5. **`scripts/seo-lib.mjs` & `scripts/seo-audit.mjs`:**
   - Excluded `pages/admin/dashboard.html` from public page audit lists and added a warning rule against unverified hardcoded `AggregateRating` markup.

---

## 2. High-Impression / Low-CTR Page & Blog Upgrades (`Nov 30, 2026`)

- **`blog/property-registration-stamp-duty-charges-up-2026.html` (`1c/491i @ Pos 16.73`):** Added `#upStampCalc` calculator, corrected female rebate to UP Cabinet July 22, 2025 **`₹1 Crore` cap (`₹1,00,000` saving)**, added `₹5,000` blood-relative Gift Deed row, fixed Joint `7.5%` math (`₹1,87,500` / `₹3,75,000` / `₹7,50,000`), added `re-township.jpg`, Legal Entity schema (`dateModified: 2026-11-30`).
- **`blog/best-residential-localities-in-prayagraj.html` (`8c/612i @ Pos 6.31`):** Added `#prayagrajFinder` live search/tier filter + `16`-colony UP rate matrix (`ADA Colony Naini`, `Tagore Town`, `George Town`, `Mumfordganj`, etc.), added `re-hero-tower.jpg` & Legal Entity schema.
- **`blog/construction-cost-per-sqft-uttar-pradesh.html` (`1c/247i @ Pos 2.16`):** Added `#upCostCalc` interactive BOQ calculator, 5-tier UP city breakdown, raw material split, `re-construction-site.jpg`, Legal Entity schema.
- **`blog/1000-sq-ft-makan-banane-me-kharcha-up-2026.html` (`1c/113i @ Pos 5.24`):** Aligned `₹14.5L–₹18.5L` package math, added interactive Hinglish `#upCostCalc` & Legal Entity schema/footer.
- **`blog/rera-approved-projects-in-varanasi-guide.html` (`2c/164i @ Pos 8.12`):** Corrected female stamp rebate FAQ (`₹1 Cr`), added `re-villa.jpg`, added prominent `/turnkey-house-construction-varanasi/` CTA card.
- **`blog/ayodhya-real-estate-boom-ram-mandir-corridor.html` (`0c/57i @ Pos 12.89`):** Shortened title (`59ch`), added `mirzapur-chunar.jpg`, `FAQPage` JSON-LD & Legal Entity schema.
- **`blog/turnkey-house-construction-vs-local-thekedar-up.html` (`0c/33i @ Pos 6.94`):** Replaced "BOQ" jargon in title, aligned `₹1,450/sq.ft` baseline, added `re-villa.jpg`, `FAQPage` & Legal Entity schema.
- **`blog/home-loan-documents-required-plot-house-construction-up.html` (`0c/51i @ Pos 57.16`), `best-areas-to-buy-flat-in-lucknow-2026.html`, `plots-for-sale-in-mirzapur-buying-guide.html`:** Added `<figure><img>` assets, updated `dateModified: 2026-11-30`, Legal Entity schema & internal Stamp Duty Calculator CTA.
- **`blog/vindhyachal-corridor-plots-for-sale-mirzapur-real-estate.html`:** Removed stale Hindi office mentions (`प्रखर इंडिया टॉवर`), replaced with `Near Forest Office Road, Jogiyabari, Anantram Patti, Mirzapur 231001` & `Prakhar Infradevelopers Private Limited` Varanasi (`221007`) schema/footer.

---

## 3. Commercial, Mirzapur, Manpower & Corporate Entity Harmonization

- **`pages/manpower.html`, `pages/manpower-chandauli.html`, `pages/makan-banane-wala-thekedar.html`:** Removed all unverified `aggregateRating` (`328` / `184`), replaced stale unverified addresses, unified `₹1,450/sq.ft` turnkey baseline, added genuine local images (`manpower-team.jpg`, `warehouse_manpower.jpg`), and reinforced pan-UP/Chandauli Ramnagar-Mughalsarai industrial copy.
- **`pages/plots-in-mirzapur.html` (`0c/53i @ Pos 7.02`):** Title led with `Plots in Mirzapur from ₹850/sq.ft`, converted all `6` CSS-background cards to semantic `<img>` tags with `width`/`height`/`alt`, removed markdown backticks around `Dakhil Kharij`, added AEO FAQ, Legal Entity schema & footer brand alignment.
- **`pages/real-estate-construction-mirzapur.html` (`1c/37i @ Pos 4.49`):** Differentiated squarely as Turnkey House & Villa Construction in Mirzapur (`153`-char meta), added `FAQPage`/`BreadcrumbList`, cross-linked cleanly to `plots-in-mirzapur.html`, `makan-banane-wala-thekedar.html`, and `/turnkey-house-construction-varanasi/`.
- **`pages/government.html`:** Added `civil-infrastructure.jpg`, removed duplicate `.about-points` block, added `FAQPage` schema + visible institutional Q&A and `manpower.html`/`compliance.html` links.
- **`pages/projects.html`:** Added explicit UP district delivery capability (covering `Gorakhpur` [`Pos 20.11` query], `Ayodhya`, `Chandauli`, `Kanpur`, `Varanasi`, `Prayagraj`, `Mirzapur`, `Lucknow`) + direct site-visit/WhatsApp CTAs.
- **`pages/locations.html`, `pages/office-space-for-rent-lucknow.html`, `pages/real-estate-construction-lucknow.html`, `pages/grievance.html`, & Batch Script (`standardize_legal_entities.py`):**
  - Replaced stale `Prakhar India corporate tower` / boilerplate `since 2014` mentions across `29` pages & updated all `36` remaining JSON-LD blocks so `60/60` public HTML pages bind `@id: https://prakharind.com/#business` to **`Prakhar Infradevelopers Private Limited`** (`Regd. 2015`, `318/1 Sanjay Nagar Colony, Varanasi 221007` + `Jogiyabari, Mirzapur 231001`).
- **`index.html`:** Added 5-card *Interactive Calculators & UP Buyer Guides* section + footer links routing homepage link equity straight to top GSC CTR recovery URLs.
- **Sitemaps & Reports Synced:** `npm run seo:inject`, `npm run seo:sync` (`45` main URLs + `15` blog URLs = `60` public URLs, `17` RSS items), `npm run seo:audit -- --strict` (`Average SEO Score: 100/100`, `0` issues, `0` orphans), plus all CSV and Markdown deliverables regenerated at repo root.
