# RSNA 2026 catalogue sweep

## What a first scan found (30 Nov 2026)
- **New company + product candidate: PVmed, PV-iCurve Pro.** FDA 510(k) clearance reported 28 Nov 2026 for CT auto-contouring of 200+ structures. Neither PVmed nor the product is in the catalogue yet.
- **InformAI RadOncAI** is already listed (K253050). The news is its commercial launch at RSNA on 2 Dec 2026: add that as a market-status note only.
- **Carina AI INTContour** (booth 5533) is already listed; nothing new announced so far.
- **Already current:** Radformation AutoContour v2.8, MIM Contour ProtégéAI+ 2.0 (K253270), Varian AI Contouring for Eclipse (CE), Elekta Evo / Iris.
- **Out of scope:** GE Sonic DL 2D, DeepHealth, Fujifilm and most RSNA news is diagnostic radiology, not radiotherapy. AcuityRT is a startup with no clearance found, so at most a pipeline candidate.

## Steps
1. **Check PVmed against the source.** Find the FDA 510(k) record (K-number, decision date, product code, intended use), the company website and the CE/NMPA status, and confirm the product uses deep learning. Add it only if the inclusion gate holds (CE, FDA or another recognised authority).
2. **Add PVmed** as a new company with PV-iCurve Pro under Auto-Contouring, listing only the structures the FDA summary or vendor names, each with its disclosed source. Starting evidence is E0 unless peer-reviewed papers exist. Add an ownership row so company representatives can work on it later.
3. **Update RadOncAI** with the 2 Dec 2026 commercial-launch note and source.
4. **Sweep RSNA 2026 for listed companies.** Check press rooms and RSNA news for every listed RT vendor (Siemens/Varian, Elekta, Philips, GE, United Imaging, Canon, Accuray, RaySearch, MVision, Therapanacea, Radformation, Mirada, Manteia, Coreline, Limbus, Spectronic, and others). Add only RT-relevant AI items with a clearance or a confirmed release: new products, new versions or new FDA/CE numbers. Uncleared items go to the pipeline page or are left out.
5. **Search for new evidence.** Run PubMed/Europe PMC searches for papers since 19 Nov 2026 that name listed products. Score new hits E/L with the existing rubric, scoped by task, and check DOIs with Crossref. RSNA abstracts are not peer-reviewed papers, so they are listed only if at all, never scored.
6. **Check:** evidence validator, tests, build, and the new product page in the browser.
7. **Report back** with a list of what was added, updated or rejected, with sources. Optionally, write a short news item later.

## Technical details
- New files: `src/data/products/auto-contouring/pvmed.ts` (registered in `index.ts`) and a company entry in `src/data/companies/auto-contouring.ts`.
- Migration: insert into `company_product_ownership` for the new product.
- `lastRevised` is stamped on every touched product. Every factual field gets a source, following the source-disclosure rule.
- Nothing is invented: a field with no source stays empty.
