import { ProductDetails } from "@/types/productDetails";

export const PVMED_PRODUCTS: ProductDetails[] = [
  {
    id: "pvmed-icurve-pro",
    name: "PV-iCurve Pro",
    company: "PVmed",
    companyUrl: "https://pvmedtech.net/",
    productUrl: "https://pvmedtech.net/new/pvmed-receives-fda-510k-clearance-for-pv-icurve-pro/",
    githubUrl: "https://github.com/DLinRT-eu/dlinrteu-website/tree/main/src/data/products/auto-contouring/pvmed.ts",
    description: "Browser-based contouring platform that automatically contours CT images on arrival, with editing, registration and export to treatment planning systems. Caveat: the FDA 510(k) summary (K261531) describes atlas-based auto-segmentation and does not mention deep learning; deep learning is claimed on the vendor's Chinese-language site for the PV-iCurve function of PV-iRT. Awaiting vendor confirmation of the algorithm in the cleared version.",
    category: "Auto-Contouring",
    certification: "FDA",
    logoUrl: "/logos/pvmed.png",
    website: "https://pvmedtech.net/",
    anatomicalLocation: ["Head & Neck", "Thorax", "Abdomen", "Pelvis"],
    modality: ["CT"],
    subspeciality: "Radiation Oncology",
    diseaseTargeted: ["Multiple Cancer Types"],
    keyFeatures: [
      "Automatic contouring of more than 200 CT structures, including organs at risk and lymph node regions (vendor press release, 2026-11-10)",
      "Preset templates for unattended contouring on image arrival and forwarding to treatment planning systems (vendor press release)",
      "Manual editing tools, Boolean structure calculator, rigid and deformable CT/MR registration (FDA 510(k) summary K261531; vendor press release)",
      "Browser-based deployment with DICOM 3.0 connectivity (FDA 510(k) summary K261531)"
    ],
    technicalSpecifications: {
      population: "Not specified in the FDA 510(k) summary",
      input: ["CT", "CBCT", "MR", "PET", "RTSTRUCT"],
      inputFormat: ["DICOM"],
      output: ["Structure sets"],
      outputFormat: ["DICOM-RTSTRUCT"]
    },
    technology: {
      integration: ["PACS", "TPS integration"],
      deployment: ["On-premise (browser/server architecture)"],
      triggerForAnalysis: "Automatic on image arrival via preset templates, or manual"
    },
    regulatory: {
      fda: {
        status: "510k_cleared",
        class: "Class II",
        type: "510(k)",
        clearanceNumber: "K261531",
        regulationNumber: "21 CFR 892.2050",
        productCode: "LLZ",
        decisionDate: "2026-10-21",
        notes: "Traditional 510(k), predicate Velocity (K173636). The summary lists 'Atlas Auto-Segmentation' and does not describe a deep learning model. Earlier clearance: PVmed Contouring Software K210916 (2021-12-03). Source: https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261531.pdf"
      },
      intendedUseStatement: "PV-iCurve Pro is used by radiation oncology department to contour structures with in medical images in preparation for radiation therapy treatment plans. (Source: FDA 510(k) K261531 Summary, accessed 2026-11-30)"
    },
    market: {
      onMarketSince: "2026"
    },
    trainingData: {
      source: "FDA 510(k) summary K261531",
      sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261531.pdf",
      disclosureLevel: "none",
      description: "Not disclosed. The FDA summary does not describe a trained model."
    },
    evaluationData: {
      source: "FDA 510(k) summary K261531",
      sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261531.pdf",
      studyDesign: "Software V&V (FDA 510(k)); non-clinical registration accuracy testing on 30 image sets from the US, Europe and China",
      primaryEndpoint: "Normalized mutual information for rigid and deformable registration",
      description: "The published summary reports registration testing only; no auto-contouring accuracy results are disclosed.",
      results: "Not publicly disclosed for contouring"
    },
    version: "Not specified",
    releaseDate: "2026-10-21",
    lastUpdated: "2026-11-30",
    lastRevised: "2026-11-30",
    supportedStructures: [],
    keyPapers: [],
    source: "FDA 510(k) K261531 summary (accessed 2026-11-30); PVmed press release 2026-11-10 (https://pvmedtech.net/new/pvmed-receives-fda-510k-clearance-for-pv-icurve-pro/); PVmed Chinese website (https://www.pvmedtech.com, accessed 2026-11-30)",
    evidenceRigor: "E0",
    evidenceRigorNotes: "No peer-reviewed study naming PV-iCurve Pro identified as of 2026-11-30.",
    clinicalImpact: "L1t",
    clinicalImpactNotes: "Only manufacturer verification and registration testing are disclosed; no contouring performance data published.",
    evidenceVendorIndependent: false,
    evidenceMultiCenter: false,
    evidenceMultiNational: false,
    evidenceProspective: false,
    evidenceExternalValidation: false
  }
];
