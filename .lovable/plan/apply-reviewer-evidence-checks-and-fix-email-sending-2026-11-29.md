# Apply reviewer evidence checks and fix email sending

## What the spreadsheet contains
The v3 screening spreadsheet (Drive, edited 27 Nov) has 58 reviewed papers from three reviewers: Kareem Wahid (20), Matteo Maspero (20), Tamás Ungvári (18). 43 agree with the draft decision; 15 change it.

## 1. Apply the 15 changes
Synchrony (Kareem Wahid): add 8 papers he moved from exclude to include, each E1 / L2, with his vendor-independence notes (Accuray grants or support means not independent; mp.13028 and mp.13523 independent):
10.1002/mp.15410, 10.7759/cureus.85305, 10.1002/mp.13028, 10.1002/mp.13523, 10.1088/2057-1976/ac1fa5, 10.1002/acm2.13600, 10.5603/rpor.a2022.0111, 10.1002/acm2.14341. Also set vendorIndependent=false on 10.1016/j.prro.2021.01.010 and add the phantom-only limitation to 10.1002/acm2.13901.

Matteo Maspero:
- 10.1002/acm2.13995: move to RPA (Radiation Planning Assistant), L3 to L1c, with the "pre-release human-factors test" note.
- 10.1016/j.phro.2026.101037 (RayStation, Ethos): L3 to L2.
- 10.1186/s12885-026-15768-y: remove from Ethos AI Segmentation (the time saving came from a rule-based step).
- 10.1002/acm2.13702 (Ethos): L2 to L1t.
- 10.1016/j.phro.2022.04.008: add to Mirada DLCExpert at E1 / L2.

Tamás Ungvári (syngo.via RT Image Suite): add 10.1016/j.phro.2026.101062 (include with a VC10-clearance note) and 10.3390/diagnostics14010028, both E1 / L1t.

## 2. Confirm the 43 agreed papers
Mark them reviewer-confirmed (reviewer name, 27 Nov 2026) instead of provisional. Papers the reviewers agreed to exclude stay off the pages.

## 3. Check every included paper shows on its product
Compare all included papers in the spreadsheet with the product pages, add any that are missing, and recompute each product's top evidence level. The homepage count of scored sources then updates on its own. Run the evidence tests and look at Synchrony, Mirada, syngo.via and Ethos in the preview.

## 4. Emails
Of the last 10 days, 478 emails were sent and 471 delivered. All 48 certification reminders on 25 Nov failed because the email service rejected its key: that function uses an old or wrong key.
- Point the certification reminder at the working email key used by the other email functions, redeploy it, and send one test to the admin address only.
- 9 addresses bounced and 10 are blocked after earlier bounces; list these for you. They cannot be sent to until corrected.
- Resending the 48 reminders to companies waits for your go-ahead.

## Technical details
- Product files live under the products data folder; edit only keyPapers entries and lastRevised.
- Reviewer status uses the existing provisional flag so the matrix and badges stay consistent (normalizeProductEfficacy, getEvidenceMatrixProducts).
- Check which secret send-certification-reminder reads against the working functions and fix the mismatch, not the key.
