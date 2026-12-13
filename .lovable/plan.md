# Apply reviewer evidence revisions (round 2) and complete the three unfinished reviews

## What the workbook contains

The "Assignments" tab has 186 papers across 11 reviewers.

| Reviewer | Reviewed | Not reviewed |
|---|---|---|
| Kareem Wahid, Matteo Maspero, Tamás Ungvári | 58 | 0 (already applied on 29 Nov; no changes since) |
| Amith Kamath | 15 | 0 |
| Federico Mastroleo | 16 | 0 |
| Mark Gooding | 15 | 0 |
| Musti Kadhim | 16 | 0 |
| Usman Lula | 15 | 0 |
| Szabolcs David | 11 | 9 |
| Paul Doolan | 0 | 16 |
| Viktor Rogowski | 0 | 15 |

So there are 88 newly reviewed papers to apply and 40 papers I review on behalf of Paul, Viktor and Szabolcs.

## Step 1 — Apply the 88 newly reviewed papers

Each paper is re-checked against its source (Crossref metadata, abstract or open full text) before the product page changes. The reviewer's note is summarised in the paper's rationale with the reviewer's name, and the "provisional" wording is removed.

Score changes on papers already listed (about 14), for example:
- Ethos: Wang 2026 to L1t, Branco 2023 to L1t (emulator, simulated workflow), phro.2024.100687 to E1/L2, fonc.2026.1729810 to L3, canrad.2025.104647 to L1c, rrad103 to L1t, cureus.106211 to L3
- RPA: jgo.18.00107 to E2/L3, prro.2022.01.003 to E1/L1c
- RayStation Deep Learning Dose Prediction: phro.2026.101067 to E1/L3
- AI-Rad Companion Organs RT: adro.2023.101326 to E2/L2
- Limbus: Wong 2020 to E1/L2 (authors are company co-founders; marked not vendor-independent)
- RT-Mind-AI: ol.2024.14672 to E1/L3
- Synchrony: tipsro.2025.100316 to E1/L1t

Removals of listed papers the reviewer excluded (about 8): Ethos acm2.14587, cancers16061210, adro.2023.101319, curroncol32020060; RayStation planning ac72ec (atlas-based model); Synchrony acm2.14093; Coreline phro.2026.100949 (customised, non-commercial version); AI Contouring for Eclipse acm2.14620 (anonymised products).

Additions the reviewer asked for (about 8): Synchrony rrx067, acm2.13476, msm.930139, mp.15418, acm2.70021; RPA meddos.2019.12.003 (E1/L4); MIM Contour ProtégéAI+ phro.2023.100501 (E1/L3); Manteia AccuContour pmp.2026.37.1.8 (E1/L2), also checked against the other vendors named in that paper, as Mark asked; ART-Plan zemedi.2023.05.001 (E1/L2).

The remaining papers are confirmations (score unchanged, or exclusion agreed) and only lose the "provisional" wording.

## Step 2 — Review the 40 unfinished papers myself

- Paul Doolan: 16 papers (RayStation contouring, RPA, Limbus, MVision, and 6 proposed exclusions)
- Viktor Rogowski: 15 papers (Ethos, MVision Adapt+, Limbus, and 6 proposed exclusions)
- Szabolcs David: 9 papers, all proposed exclusions

For each paper I read the abstract and, where open, the full text, then decide include or exclude, the E and L scores, and the study attributes, using the same rubric and the same conventions the other reviewers applied. Product pages are updated accordingly. Where the full text cannot be retrieved, the paper keeps its current state and is marked "not verified" instead of guessed.

## Step 3 — Deliverables

- A spreadsheet in your Files with one row per unfinished paper: reviewer, DOI, title, and the exact text for columns AA (reviewer_E), AB (reviewer_L) and AC (reviewer_notes), ready to copy into the workbook. Notes are labelled "Reviewed by DLinRT editor on behalf of <reviewer>".
- A short summary document: what changed per product, the new overall E/L level of each affected product, and the open points below.
- A reconciliation list of all 128 papers handled this round, in the same format as the 29 November one.

## Conventions I will apply where reviewers disagree

- E3 for single-centre prospective studies (Amith, two papers): the rubric reserves E3 for systematic reviews, meta-analyses and randomised trials, so these are recorded as E1 with "prospective" ticked, and flagged in the summary.
- Phantom-only studies: Amith excludes them, Federico and the 29 November round include them at L1t. I keep the existing convention (include at L1t, with a phantom-only limitation) and flag Amith's two disagreements.
- "Exclude with note" rows where Usman still gave a score: rrad103 and tipsro.2025.100316 are kept at his score with his caveat; ctro.2024.100796 is removed because his note says the software is not identified as Ethos.

## Open points for you (listed in the summary, nothing changed until you decide)

- Mark and Usman state that Synchrony is not AI/deep learning, while five other reviewers scored Synchrony papers. I keep Synchrony listed and apply the paper-level decisions; whether it stays in the catalogue is your call.
- Usman asks whether ArcherQA (a deep-learning QA product named in 10.1186/s13014-025-02715-7) deserves its own entry.
- The Mirada paper 10.1016/j.radonc.2021.08.014 from the previous round is still not added (full text not retrievable).

## Technical details

- Edits are confined to `keyPapers` entries in `src/data/products/**` (mainly `auto-contouring/varian-ethos.ts`, `raysearch.ts`, `limbus.ts`, `mvision.ts`, `siemens.ts`, `medmind.ts`, `therapanacea.ts`, `coreline.ts`, `varian-eclipse.ts`, `mim-software.ts`, `manteia.ts`, `treatment-planning/md-anderson.ts`, `raysearch-planning.ts`, `tracking/accuray.ts`), plus `lastRevised` on each touched product.
- New entries get DOI metadata verified on Crossref; multi-task products use `appliesToCategory` so scores do not leak into unrelated tasks.
- Product-level `evidenceRigor` / `clinicalImpact` are recomputed with `computeProductEvidenceScore`; `scripts/validate-evidence-scores.ts` is run afterwards.
- `scripts/reviewerEvidence.test.ts` is extended with the round-2 confirmed scores, removals and additions, and run with `bun test`.
- The homepage "Evidence sources scored" count updates automatically.
- No database, schema or edge-function changes.
