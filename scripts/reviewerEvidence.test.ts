import { describe, expect, test } from "bun:test";
import { ALL_PRODUCTS, getProductForStoredRecord } from "../src/data";
import { computeProductEvidenceScore } from "../src/utils/evidenceScoring";
import { resolveProductForCategory } from "../src/utils/productCategoryEvidence";

const synchronyDois = [
  "10.1016/j.prro.2021.01.010", "10.1002/acm2.13901", "10.1002/mp.15410",
  "10.7759/cureus.85305", "10.1002/mp.13028", "10.1002/mp.13523",
  "10.1088/2057-1976/ac1fa5", "10.1002/acm2.13600", "10.5603/rpor.a2022.0111",
  "10.1002/acm2.14341",
];
const confirmed: Array<[string, string, string, string]> = [
  ...synchronyDois.map(doi => ["accuray-synchrony", doi, "E1", "L2"] as [string, string, string, string]),
  ["mim-contour-protegeai", "10.7759/cureus.113599", "E1", "L2"],
  ["rpa-radiation-planning-assistant", "10.1002/acm2.13995", "E1", "L1c"],
  ["philips-mrcat-prostate-auto-contouring", "10.1016/j.phro.2020.09.009", "E1", "L3"],
  ["raysearch-raystation", "10.1016/j.phro.2026.101037", "E1", "L2"],
  ["varian-ethos-ai-segmentation", "10.1016/j.phro.2026.101037", "E1", "L2"],
  ["siemens-syngo-ct", "10.1016/j.adro.2023.101177", "E1", "L3"],
  ["varian-ethos-ai-segmentation", "10.3389/fonc.2023.1274082", "E1", "L2"],
  ["varian-ethos-ai-segmentation", "10.1002/acm2.13702", "E1", "L1t"],
  ["varian-ethos-ai-segmentation", "10.1016/j.ctro.2023.100596", "E1", "L3"],
  ["mim-contour-protegeai", "10.1117/1.jmi.11.1.015002", "E2", "L2"],
  ["siemens-ai-rad-companion", "10.1117/1.jmi.11.1.015002", "E2", "L2"],
  ["mirada-dlc", "10.1016/j.phro.2022.04.008", "E1", "L2"],
  ["siemens-syngo-ct", "10.1002/acm2.14581", "E1", "L2"],
  ["siemens-syngo-ct", "10.1016/j.phro.2026.101062", "E1", "L1t"],
  ["siemens-syngo-ct", "10.1007/s00066-023-02090-w", "E1", "L2"],
  ["siemens-syngo-ct", "10.3390/diagnostics14010028", "E1", "L1t"],
];

describe("November reviewer evidence reconciliation", () => {
  for (const [id, doi, rigor, efficacy] of confirmed) {
    test(`${id}: ${doi} is scored ${rigor}/${efficacy}`, () => {
      const paper = getProductForStoredRecord(id)?.keyPapers?.find(p => p.doi === doi);
      expect(paper).toBeDefined();
      expect(paper?.evidenceRigor).toBe(rigor);
      expect(paper?.clinicalImpact).toBe(efficacy);
      expect(paper?.efficacyProvisional).not.toBe(true);
    });
  }

  for (const doi of ["10.1016/j.phro.2019.06.001", "10.1002/acm2.13205", "10.5603/rpor.a2022.0015", "10.5114/wo.2021.112518", "10.1088/1361-6560/ab02cc"]) {
    test(`${doi}: conventional MRCAT context is not DL-scored`, () => {
      const papers = ALL_PRODUCTS.flatMap(p => p.keyPapers ?? []).filter(p => p.doi === doi);
      expect(papers.length).toBeGreaterThan(0);
      for (const paper of papers) {
        expect(paper.evidenceRigor).toBeUndefined();
        expect(paper.clinicalImpact).toBeUndefined();
        expect(paper.appliesToCategory).toBe("Image Synthesis");
      }
    });
  }

  for (const doi of ["10.1186/s12885-026-15768-y", "10.1016/j.radonc.2021.08.014"]) {
    test(`${doi}: excluded or unconfirmed attribution is not scored`, () => {
      expect(ALL_PRODUCTS.flatMap(p => p.keyPapers ?? []).filter(p => p.doi === doi)).toHaveLength(0);
    });
  }

  test("Chapman is single-centre", () => {
    expect(getProductForStoredRecord("varian-ethos-ai-segmentation")?.keyPapers?.find(p => p.doi === "10.1002/acm2.13702")?.multiCenter).toBe(false);
  });
  test("Shori is independent of MIM/GE", () => {
    expect(getProductForStoredRecord("mim-contour-protegeai")?.keyPapers?.find(p => p.doi === "10.7759/cureus.113599")?.vendorIndependent).toBe(true);
  });
  test("Karhula is vendor-supported", () => {
    expect(getProductForStoredRecord("siemens-syngo-ct")?.keyPapers?.find(p => p.doi === "10.1002/acm2.14581")?.vendorIndependent).toBe(false);
  });

  test("syngo synthesis and contouring publications are separated by task", () => {
    const product = getProductForStoredRecord("siemens-syngo-ct");
    if (!product) throw new Error("syngo.via is missing");
    const sct = resolveProductForCategory(product, "Image Synthesis");
    const contouring = resolveProductForCategory(product, "Auto-Contouring");
    expect(sct.keyPapers?.some(p => p.doi === "10.3390/diagnostics14010028")).toBe(false);
    expect(contouring.keyPapers?.some(p => p.doi === "10.3390/diagnostics14010028")).toBe(true);
    expect(contouring.keyPapers?.some(p => p.doi === "10.1016/j.phro.2026.101062")).toBe(false);
    expect(computeProductEvidenceScore(contouring).rigor).toBe("E1");
    expect(computeProductEvidenceScore(contouring).impact).toBe("L3");
    expect(product.evidenceRigor).toBe(computeProductEvidenceScore(product).rigor);
    expect(product.clinicalImpact).toBe(computeProductEvidenceScore(product).impact);
  });

  test("MRCAT synthesis papers do not support the auto-contouring module", () => {
    const product = getProductForStoredRecord("philips-mrcat-prostate-auto-contouring");
    if (!product) throw new Error("MRCAT is missing");
    const contours = resolveProductForCategory(product, "Auto-Contouring");
    expect(contours.keyPapers).toHaveLength(0);
    expect(computeProductEvidenceScore(contours).rigor).toBe("E0");
    expect(computeProductEvidenceScore(contours).impact).toBe("L1c");
  });
});