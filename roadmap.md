# Roadmap

## SEO fixes — 2026-12-21
- [x] Clarify catalogue heading and verify product-name headings on desktop and phone.
- [x] Remove homepage-only static shared-link URL; preserve and verify per-page metadata.
- [x] Correct robots and all 182 generated sitemap hosts, preserving modification dates.
- [x] Verify preview and build; record all four findings as fixed awaiting rescan.

## Catalogue consistency and updates — 2026-12-20
- [x] Apply approved Mirada historical paper (E1/L2) and Precise Image correction (L2); keep uncertain scores unchanged.
- [x] Refresh all-product audit and verify site-wide counts, mappings and links.
- [x] Investigate EUDAMED access; preserve previous registry on failure; report vendor coverage.
- [x] Research vendor updates and open leads, separating verified changes from decisions.
- [x] Check new literature, legacy scores and aggregate mismatches; preserve reviewer decisions.
- [x] Apply supported corrections, run focused checks and deliver reports.

## Selected security findings — 2026-12-13
- [x] Restrict active review-round listing to assigned reviewers, retaining admin access.
- [x] Require signed mailbox confirmation before public newsletter enrollment; no existing subscriber changes.
- [x] Use confirmed, exact email ownership for private exports; omit caller content from security diagnostics.
- [x] Sanitize inbox HTML and show actual link destinations; retain legitimate links and optional images.
- [x] Review company certification: intentional manufacturer attestation, not independent clinical approval; no workflow changes.
- [x] Run 13 focused regression tests, confirm live rejection paths and browser-check the newsletter prompt and sanitization helper; no real email sent or authenticated reviewer/inbox session exercised.
- [x] Legacy visit counter switched off; its public write endpoint is removed and stored records are kept.
- [ ] Cookie banner and privacy policy still describe the removed visit counter — awaiting the owner's choice on wording.
- [ ] Newsletter consent invitations — awaiting approval to require authentication and defer sending until account verification.

## Reviewer evidence and email readiness — 2026-11-29
- [x] Read all 58 annotated rows in the shared screening workbook; apply confirmed scores, nine additions and one removal.
- [x] Verify task attribution, provisional markers, per-product scores and product-page visibility; five conditional conventional MRCAT scores retained as unscored context.
- [x] Repair transactional email and newsletter audience/broadcast transport; 24 functions deployed, admin-only test delivered, audiences/broadcasts readable; company reminders not resent.
- [x] Add regression tests and a reconciliation report; public product/task flows browser-verified on desktop and phone; preview build OK.
- [x] Mirada DOI 10.1016/j.radonc.2021.08.014 — full text verified; approved prototype DLCExpert E1/L2 paper added on 2026-12-21.
- [ ] Tracking-domain DNS — Resend reports failed tracking CNAME for info.dlinrt.eu; DNS owner action required. Sending DKIM/SPF are verified.
- [ ] Resend failed certification reminders — awaits explicit user go-ahead; 48 failed events concern 45 distinct recipients, so avoid duplicate resends and retain suppression.

## Discontinued products
- [x] Central lifecycle selectors, sourced market status and GE unconfirmed report; no database edits or ID changes.
- [x] Historical hub, vendor groups, notices, exports and current-market counts; historical-only vendor pages retained.
- [x] Documentation and 18 focused tests pass; public search/filter/export/product/vendor flow browser-verified with no page errors. Build OK. Existing lint failures (614 errors, 59 warnings) and pre-existing mobile footer overflow left unchanged.

## Full product review — 2026-10-15
- [x] Baseline: 98 live entries (91 non-Pipeline, seven Pipeline), 265 distinct cited identifiers retrieved; existing validator flags three aggregate mismatches and 72 warnings.
- [x] Auto-Contouring: targeted source checks and eight-role report; identified incorrect citation/product attribution and study-design descriptions, not silently applied.
- [x] Image Synthesis and Registration: targeted source checks and report; MRCAT/MESCAL anatomical-scope issues documented.
- [x] Reconstruction and Image Enhancement: targeted checks plus fresh name queries; FDA-field inconsistencies and provisional scores documented with lighter-check limitations.
- [x] Treatment Planning, Tracking, Positioning, Performance Monitor and Platform: targeted checks and report; RPA source and stale RayStation citation surfaced.
- [x] Pipeline and missing-product discovery: ARTAssistant/AccuContour 4.0 leads and SeeTreat exclusion screened; no unsupported new product admitted.
- [x] Consolidated read-only reports, both mandatory CSVs plus source-search/new-source-lead CSVs; 98 product blocks/eight roles each reconciled. Fourteen focused tests pass; repository lint has 614 existing errors. No UI or product records changed, so no product-correction browser verification claimed.
- [ ] Separate product correction pass — blocked by Product Audit Swarm's required separate user confirmation, and primary-source/product-identity confirmation for unresolved leads.

- [x] Align dashboard Evidence Rigor × Levels of Efficacy grid, shared scores, terminology and exports; verify 2D/3D and narrow layouts. Eleven tests pass; build OK. Repository lint remains blocked by pre-existing errors; unrelated page/footer overflow unchanged.

- [x] Levels of Efficacy (L1t–L6) framework, explanation pages, visuals, exports, docs
- [x] Re-score every paper against Levels of Efficacy, one category per wave (296 papers): Auto-Contouring (147), Image Synthesis (52), Image Enhancement (39), Reconstruction (26), Treatment Planning (18), Tracking (12), Registration (1), Platform (1). Each wave: report → user review → apply. (done 2026-10-15; reviewer check pending)

## TheraPanacea consolidation — 2026-10-15
- [x] Create three ART-Plan applications with function-scoped evidence and naming history.
- [x] Preserve old URLs and inspect stored references; keep original database IDs to avoid review collisions.
- [x] Update catalogue links, documentation and tests; 21 focused tests pass, latest build OK, public redirects/function tabs/former-name search/company card and narrow-screen layout browser-verified. Authenticated checks unavailable for externally managed Supabase; existing repository lint errors remain outside this scope.
