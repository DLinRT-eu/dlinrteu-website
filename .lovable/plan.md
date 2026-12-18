# Catalogue consistency, EUDAMED, product and evidence update

## What I found today (18 Dec 2026)

- The catalogue holds 98 products from 49 vendors.
- EUDAMED: the stored registry snapshot is dated 9 Nov 2026 and covers 29 products. 29 vendors have no registry match at all (among them RaySearch, Philips, United Imaging, Canon, GE HealthCare, PTW, PVmed, Carina AI, Oncosoft).
- The EU registry's device lookup still answers "not found" today, as it did in November. Its company lookup answers, but now asks for an extra parameter the refresh tool does not send. The public EUDAMED address redirects.
- Evidence checker: 2 products whose overall level disagrees with their papers, 25 products still carrying an old-style impact code, 30 products with no papers listed.
- 2 products were last revised more than 180 days ago.
- The October audit's correction pass (868 findings, 148 critical) was never applied.

## Steps

### 1. Consistency check across the website
- Re-run the full product audit (identity, inclusion, regulatory, technical, structures, transparency, evidence, cross-check) on all 98 products, so the October findings are refreshed against today's data rather than reused.
- Add site-wide checks the product audit does not cover: product and company counts shown on the homepage, dashboard, company pages and exports; every company's product list against the products themselves; certification summary against the detailed CE/FDA fields; logos and website links; old product links still redirecting; sitemap entries resolving to a real page; AIinRT2027 and DLinRT naming.
- Fix what is clear-cut and verifiable from a source already cited or from the code itself (count mismatches, broken links, summary disagreeing with detail fields, naming drift, format errors).
- Anything needing a judgment (inclusion doubts, disputed scope, score changes) goes into the report as a decision for you, not into the site.

### 2. EUDAMED for missing companies
- First find a working route to the registry: the new parameter on the company lookup, the current address of the device lookup, and the public EUDAMED site as a fallback.
- If a route works: update the refresh tool to use it, look up the manufacturer registration number for each of the 29 unmatched vendors, fetch their registered devices and regenerate the registry file. Only exact trade-name matches are published; near-matches are listed for your confirmation.
- If no route works: leave the published data and its date untouched, and deliver the list of missing vendors with what could and could not be looked up.
- Vendors without a CE mark (FDA-only or other regions) are marked "not expected in EUDAMED" rather than "missing".

### 3. Product updates
- For each listed vendor, check its news, release notes and the FDA 510(k) database for anything since the RSNA sweep in early December: new clearances, new versions, renamed or discontinued products, new CE scope.
- Follow up the open leads: Brainlab RT Elements 4.6 (K261655), PVmed's deep-learning confirmation, Synaptiq's updated intended-use statement, ARTAssistant and AccuContour 4.0.
- Apply updates that have a primary source (regulator database or vendor announcement), with source and retrieval date. New products or companies are proposed to you first.

### 4. Evidence
- Search the literature per product for papers published since the last sweep, and check them against Marlie's screened list.
- Resolve the 2 level mismatches and convert the 25 old-style codes where the listed papers support a level; where they do not, keep them marked provisional.
- For the 30 products without papers, search once more and record "none found" with the date.
- New papers are added with a provisional score only after the DOI and the product name in the methods are verified; they are flagged for reviewer check. Retry the open Mirada paper (10.1016/j.radonc.2021.08.014).

### 5. Checks and deliverables
- Run the evidence checker and the existing tests; open the homepage, the product list, three changed product pages and one company page on desktop and phone.
- Deliver in Files: a consistency report, a findings table, an EUDAMED coverage table per vendor, and a list of product and evidence changes with sources, plus the decisions left for you.

## Out of scope
- The two security changes awaiting your approval, the failed reminder resends and the tracking-domain DNS.
- Design or layout changes.

## Technical details
- Audit: `scripts/fullProductAudit.ts`, `scripts/audit-swarm.ts`, `scripts/compileProductAudit.ts`, following the product-audit-swarm skill; this plan's approval is the confirmation for the clear-cut correction class only.
- EUDAMED: `scripts/verify-eudamed.ts` (`KNOWN_SRNS`, `/actors` now returns 400 "Required parameter format missing", `/udi` returns 404), output `src/data/eudamed/udiVerified.json` via `eudamedRefresh` merge; never hand-edited; `generatedOn` advances only after a successful device lookup. Company SRNs go in `src/data/companies/*`.
- Evidence: `scripts/validate-evidence-scores.ts --all`, `scripts/evidence-sweep.ts`, Europe PMC / Crossref / OpenAlex verification; conversions only through `normalizeProductEfficacy` / `resolveEfficacyLevel`; task-scoped papers keep `appliesToCategory`.
- Any new product needs a `company_product_ownership` migration row; any ID change must update public and stored-record alias paths together.
- Tests extended where a rule changes; `lastRevised` updated only on products actually edited.
