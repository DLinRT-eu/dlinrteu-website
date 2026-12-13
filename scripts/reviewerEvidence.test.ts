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
describe("December reviewer evidence reconciliation (round 2)", () => {
  const scored: Array<[string, string, string, string]> = [
    [
        "varian-ethos-ai-segmentation",
        "10.1186/s13014-023-02348-8",
        "E1",
        "L3"
    ],
    [
        "limbus-contour",
        "10.1016/j.radonc.2019.10.019",
        "E1",
        "L2"
    ],
    [
        "medmind-rt-mind-ai",
        "10.3892/ol.2024.14672",
        "E1",
        "L3"
    ],
    [
        "accuray-synchrony",
        "10.12659/msm.930139",
        "E1",
        "L2"
    ],
    [
        "accuray-synchrony",
        "10.1002/acm2.13476",
        "E1",
        "L2"
    ],
    [
        "accuray-synchrony",
        "10.1093/jrr/rrx067",
        "E1",
        "L2"
    ],
    [
        "limbus-contour",
        "10.1007/s00066-026-02519-y",
        "E1",
        "L3"
    ],
    [
        "rpa-radiation-planning-assistant",
        "10.1002/mp.13552",
        "E1",
        "L1c"
    ],
    [
        "rpa-radiation-planning-assistant",
        "10.1016/j.phro.2025.100738",
        "E2",
        "L2"
    ],
    [
        "rpa-radiation-planning-assistant",
        "10.1016/j.prro.2022.01.003",
        "E1",
        "L1c"
    ],
    [
        "raysearch-raystation-planning",
        "10.1016/j.phro.2026.101067",
        "E1",
        "L3"
    ],
    [
        "accuray-synchrony",
        "10.1002/acm2.70021",
        "E1",
        "L1t"
    ],
    [
        "accuray-synchrony",
        "10.1002/mp.15418",
        "E1",
        "L1t"
    ],
    [
        "siemens-ai-rad-companion",
        "10.1016/j.adro.2023.101326",
        "E2",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.adro.2025.101959",
        "E1",
        "L1t"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1002/acm2.13783",
        "E1",
        "L1t"
    ],
    [
        "manteia-accucontour",
        "10.14316/pmp.2026.37.1.8",
        "E1",
        "L2"
    ],
    [
        "mvision-ai-contouring",
        "10.14316/pmp.2026.37.1.8",
        "E1",
        "L2"
    ],
    [
        "oncosoft-oncostudio",
        "10.14316/pmp.2026.37.1.8",
        "E1",
        "L2"
    ],
    [
        "mim-contour-protegeai",
        "10.14316/pmp.2026.37.1.8",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.7759/cureus.106211",
        "E1",
        "L3"
    ],
    [
        "ge-mr-contour-dl",
        "10.1016/j.phro.2026.100918",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.7759/cureus.9660",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.prro.2021.12.017",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.3390/cancers17091462",
        "E1",
        "L3"
    ],
    [
        "therapanacea-annotate",
        "10.1016/j.zemedi.2025.04.008",
        "E1",
        "L2"
    ],
    [
        "therapanacea-annotate",
        "10.1016/j.zemedi.2023.05.001",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1186/s13014-024-02398-6",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.phro.2025.100896",
        "E1",
        "L3"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.phro.2024.100687",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.phro.2024.100546",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.phro.2024.100640",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.3389/fonc.2026.1729810",
        "E1",
        "L3"
    ],
    [
        "mim-contour-protegeai",
        "10.1016/j.phro.2023.100501",
        "E1",
        "L3"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.canrad.2025.104647",
        "E1",
        "L1c"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1093/jrr/rrad103",
        "E1",
        "L1t"
    ],
    [
        "accuray-synchrony",
        "10.1016/j.tipsro.2025.100316",
        "E1",
        "L1t"
    ],
    [
        "oncosoft-oncostudio",
        "10.14316/pmp.2024.35.4.205",
        "E1",
        "L2"
    ],
    [
        "raysearch-raystation",
        "10.1016/j.meddos.2021.09.003",
        "E1",
        "L2"
    ],
    [
        "raysearch-raystation",
        "10.3390/app16031399",
        "E1",
        "L2"
    ],
    [
        "raysearch-raystation",
        "10.1016/j.phro.2026.101059",
        "E1",
        "L3"
    ],
    [
        "rpa-radiation-planning-assistant",
        "10.1002/acm2.13803",
        "E1",
        "L1t"
    ],
    [
        "siemens-ai-rad-companion",
        "10.1093/bjr/tqag111",
        "E2",
        "L3"
    ],
    [
        "mvision-ai-contouring",
        "10.1093/bjr/tqag111",
        "E2",
        "L3"
    ],
    [
        "limbus-contour",
        "10.1093/bjr/tqag111",
        "E2",
        "L3"
    ],
    [
        "mvision-ai-contouring",
        "10.1093/bjr/tqae255",
        "E1",
        "L3"
    ],
    [
        "raysearch-raystation",
        "10.1016/j.ctro.2025.100983",
        "E1",
        "L2"
    ],
    [
        "raysearch-raystation",
        "10.12809/hkjr2417871",
        "E1",
        "L2"
    ],
    [
        "siemens-ai-rad-companion",
        "10.1017/s1460396926100405",
        "E1",
        "L2"
    ],
    [
        "mvision-ai-contouring",
        "10.1017/s1460396926100405",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.adro.2023.101258",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1186/s13014-024-02526-2",
        "E1",
        "L2"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.adro.2023.101399",
        "E1",
        "L1c"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.adro.2024.101510",
        "E1",
        "L3"
    ],
    [
        "mvision-ai-contouring",
        "10.1002/acm2.70152",
        "E1",
        "L2"
    ]
];
  for (const [id, doi, rigor, efficacy] of scored) {
    test(`${id}: ${doi} is scored ${rigor}/${efficacy}`, () => {
      const paper = getProductForStoredRecord(id)?.keyPapers?.find(p => p.doi === doi);
      expect(paper).toBeDefined();
      expect(paper?.evidenceRigor).toBe(rigor);
      expect(paper?.clinicalImpact).toBe(efficacy);
    });
  }
  const removed: Array<[string, string]> = [
    [
        "varian-ethos-ai-segmentation",
        "10.1002/acm2.14587"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.3390/cancers16061210"
    ],
    [
        "raysearch-raystation-planning",
        "10.1088/1361-6560/ac72ec"
    ],
    [
        "accuray-synchrony",
        "10.1002/acm2.14093"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.adro.2023.101319"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.1016/j.ctro.2024.100796"
    ],
    [
        "varian-ethos-ai-segmentation",
        "10.3390/curroncol32020060"
    ],
    [
        "raysearch-raystation",
        "10.1038/s41598-021-02330-y"
    ]
];
  for (const [id, doi] of removed) {
    test(`${id}: ${doi} is no longer listed as a scored paper`, () => {
      expect(getProductForStoredRecord(id)?.keyPapers?.some(p => p.doi === doi)).toBe(false);
    });
  }
  test("only the unverified RayStation paper stays provisional", () => {
    const provisional = ALL_PRODUCTS.flatMap(p => p.keyPapers ?? []).filter(p => /provisional pending reviewer check/.test(p.rationale ?? ""));
    expect(provisional).toHaveLength(0);
    expect(getProductForStoredRecord("raysearch-raystation")?.keyPapers?.find(p => p.doi === "10.1016/j.meddos.2021.09.003")?.efficacyProvisional).toBe(true);
  });
  test("product levels still match their papers", () => {
    for (const id of new Set(scored.map(s => s[0]))) {
      const product = getProductForStoredRecord(id);
      if (!product) throw new Error(`${id} is missing`);
      expect(product.evidenceRigor).toBe(computeProductEvidenceScore(product).rigor);
      expect(product.clinicalImpact).toBe(computeProductEvidenceScore(product).impact);
    }
  });
});
