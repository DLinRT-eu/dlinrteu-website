
import { ProductDetails } from "@/types/productDetails";

export const MEDMIND_PRODUCTS: ProductDetails[] = [
  {
    id: "medmind-rt-mind-ai",
    trainingData: {
        source: "FDA 510(k) summary K213155",
        sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf21/K213155.pdf",
        disclosureLevel: "minimal",
        scannerModels: ["CT"],
        demographics: "Adult patients",
        description: "Deep learning model for auto-segmentation of 120+ OARs and CTVs across multiple cancer types including Nasopharyngeal, Lung, Breast, and Pelvic cancers."
    },
    evaluationData: {
        results: "DSC 0.88 for cervical cancer CTV and 96-100% clinically viable scores for rectal cancer.",
        description: "Multicenter validation of cervical cancer CTV auto-segmentation across 6 centers and 9 oncologists achieved a DSC of 0.88 and passed the Turing test. Rectal cancer CTV/GTV studies reported DSCs of 0.85-0.87 with 96-100% clinically viable scores.",
        primaryEndpoint: "DICE similarity coefficient (DSC)",
        studyDesign: "Multicenter Blinded Randomized Controlled Validation",
        sites: 6,
        source: "FDA 510(k) summary K213155",
        sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf21/K213155.pdf"
    },
    name: "RT-Mind-AI",
    company: "MedMind Technology Co., Ltd.",
    companyUrl: "https://www.medicalmind.cn/en.html",
    productUrl: "http://www.medicalmind.cn/product.html",
    githubUrl: "https://github.com/DLinRT-eu/dlinrteu-website/tree/main/src/data/products/auto-contouring/medmind.ts",
    description: "Deep learning auto-contouring platform supporting 120+ OARs and CTV delineation across multiple cancer types. Deployed in 360+ hospitals with NMPA Class III and FDA 510(k) clearance.",
    category: "Auto-Contouring",
    logoUrl: "/logos/medmind.png",
    structuresUnavailable: true,
    certification: "FDA/NMPA",
    website: "https://www.medicalmind.cn/en.html",
    anatomicalLocation: ["Brain", "Head & Neck", "Thorax", "Breast", "Abdomen", "Pelvis"],
    modality: ["CT"],
    subspeciality: "Radiation Oncology",
    diseaseTargeted: [
      "Nasopharyngeal Cancer",
      "Lung Cancer",
      "Breast Cancer",
      "Esophageal Cancer",
      "Cervical Cancer",
      "Rectal Cancer",
      "Liver Cancer",
      "Prostate Cancer",
      "Multiple Cancer Types"
    ],
    keyFeatures: [
      "120+ OAR auto-segmentation",
      "CTV delineation for multiple cancer types",
      "Deep learning-based contouring",
      "Deployed in 360+ hospitals",
      "NMPA Class III certified",
      "FDA 510(k) cleared",
      "Support for multiple anatomical sites"
    ],
    technicalSpecifications: {
      population: "Adult patients",
      input: ["CT"],
      inputFormat: ["DICOM"],
      output: ["Structure sets"],
      outputFormat: ["DICOM-RTSTRUCT"]
    },
    technology: {
      integration: ["Standalone", "TPS Integration"],
      deployment: ["Local"],
      triggerForAnalysis: "Manual",
      processingTime: "Minutes per case"
    },
    regulatory: {
      fda: {
        status: "510k_cleared",
        class: "Class II",
        type: "510(k)",
        clearanceNumber: "K213155",
        productCode: "QKB",
        regulationNumber: "21 CFR 892.2050",
        decisionDate: "2021-12-15"
      },
      intendedUseStatement: "RT-Mind-AI is intended for automatic segmentation of organs at risk and clinical target volumes in CT images for radiation therapy planning."
    },
    market: {
      onMarketSince: "2020",
      distributionChannels: ["Direct sales"],
      availability: "China (primary), international"
    },
    evidence: [
      {
        type: "Multicenter Blinded Randomized Controlled Validation",
        description: "Cervical cancer CTV auto-segmentation assessed by 9 oncologists from 6 centres (20 evaluation patients). DSC 0.88, Turing test passed. MedMind co-authors.",
        link: "https://doi.org/10.3389/fonc.2021.702270"
      },
      {
        type: "Multicenter Blinded Randomized Validation",
        description: "Rectal cancer CTV (DSC 0.85) and GTV (DSC 0.87) auto-delineation with multicenter blind evaluation. 96-100% clinically viable scores.",
        link: "https://doi.org/10.1186/s13014-023-02350-0"
      },
      {
        type: "Blinded Randomized Clinical Trial",
        description: "Rectal cancer CTV auto-segmentation using CNN with blind randomized validation. MedMind co-authors.",
        link: "https://doi.org/10.1002/cam4.4441"
      },
      {
        type: "Clinical Evaluation with Fine-tuning",
        description: "Localized fine-tuning and clinical evaluation of DL auto-segmentation for rectal cancer CTV and OARs.",
        link: "https://doi.org/10.1186/s13014-024-02463-0"
      }
    ],
    evidenceRigor: "E2",
    clinicalImpact: "L3",
    legacyClinicalImpact: "I2",
    evidenceRigorNotes: "2026-08-28 Batch C per-paper sweep: the four peer-reviewed MedMind-affiliated validation studies are now scored individually (E2/E2/E1/E1). E2 is set by the two multicentre blinded randomised validations (Liu 2021, Radiat Oncol 2023); neither is vendor-independent or prospective, so E3 is not reached. Papers describe the MedMind DLAS engine behind RT-Mind-AI rather than naming the commercial product, which is disclosed here. Earlier note retained for traceability: the stored Zhu 2025 paper was removed in the 2026-08-27 audit because DOI 10.1002/acm2.14350 resolves to an unrelated study.",
    clinicalImpactNotes: "Demonstrated workflow improvement through automated CTV and OAR contouring across cervical and rectal cancer, with clinically viable contours in 96-100% of cases and Turing test pass rates ~50%, indicating contours comparable to expert manual delineation.",
    adoptionReadiness: "R3",
    adoptionReadinessNotes: "Derived from E2 + FDA 510(k): moderate implementation effort — local validation, interface testing and workflow confirmation required before adoption.",
    evidenceMultiCenter: true,
    evidenceProspective: false,
    evidenceVendorIndependent: false,
    evidenceExternalValidation: true,
    evidenceMultiNational: false,
    releaseDate: "2022-03-25",
    lastUpdated: "2026-10-15",
    keyPapers: [
      {"doi": "10.3892/ol.2024.14672", "title": "Clinical evaluation of the convolutional neural network‑based automatic delineation tool in determining the clinical target volume and organs at risk in rectal cancer radiotherapy", "authors": "Huang Y et al.", "journal": "Oncol Lett", "year": "2024", "evidenceRigor": "E1", "clinicalImpact": "L3", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref; scored from the full text (Europe PMC full text PMC11413726). Single-center retrospective study evaluating RT-Mind CNN tool's Dice/HD accuracy and time savings vs manual contouring. Reviewer-confirmed by Amith Kamath (workbook received 2026-12-13): include, E1/L3 (was E1/L2). Retrospective, single-centre, n=148, no vendor-affiliated authors; contouring time compared with manual contouring.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1017/s1460396925100204", "title": "A geometric and dosimetric comparison of three AI-based autocontouring packages in the head and neck region", "authors": "Sillanpaa J, Sood A, Reynolds M", "journal": "Journal of Radiotherapy in Practice", "year": "2025", "evidenceRigor": "E1", "clinicalImpact": "L3", "rationale": "Added 2026-10-24 from the uploaded literature-search hits (raw_hits.csv); DOI metadata verified on Crossref; scored from the abstract only, pending reviewer check. Single-centre H&N comparison of AutoContour 2.5.6, Annotate 2.3.1 (now ART-Plan Segmentation) and RT-Mind-AI; geometric and dosimetric endpoints.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},

      {"doi":"10.3389/fonc.2021.702270","pmid":"34490103","title":"An Adversarial Deep-Learning-Based Model for Cervical Cancer CTV Segmentation With Multicenter Blinded Randomized Controlled Validation","authors":"Liu Z et al.","journal":"Front Oncol","year":"2021","link":"https://doi.org/10.3389/fonc.2021.702270","evidenceRigor":"E2","clinicalImpact":"L2", "legacyClinicalImpact": "I2","rationale":"Blinded assessment by 9 oncologists from 6 centres on 20 evaluation patients (multicentre readers, not multicentre patient data); randomised controlled randomised controlled validation of the MedMind cervical CTV engine with a Turing-style acceptability endpoint; MedMind co-authors, so not vendor-independent.","vendorIndependent":false,"multiCenter":true,"multiNational":false,"prospective":false,"externalValidation":true},
      {"doi":"10.1186/s13014-023-02350-0","title":"Towards deep-learning (DL) based fully automated target delineation for rectal cancer neoadjuvant radiotherapy using a divide-and-conquer strategy: a study with multicenter blind and randomized validation","authors":"Geng J et al.","journal":"Radiat Oncol","year":"2023","link":"https://doi.org/10.1186/s13014-023-02350-0","evidenceRigor":"E2","clinicalImpact":"L2", "legacyClinicalImpact": "I2","rationale":"Multicentre blinded randomised validation of rectal CTV/GTV delineation reporting 96-100% clinically viable contours; vendor-affiliated. DOI corrected 2026-08-28 (previously 10.1186/s13014-023-2350-9, which does not resolve).","vendorIndependent":false,"multiCenter":true,"multiNational":false,"prospective":false,"externalValidation":true},
      {"doi":"10.1002/cam4.4441","pmid":"34811957","title":"A blind randomized validated convolutional neural network for auto-segmentation of clinical target volume in rectal cancer patients receiving neoadjuvant radiotherapy","authors":"Wu Y et al.","journal":"Cancer Med","year":"2022","link":"https://doi.org/10.1002/cam4.4441","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Blinded randomised single-institution validation with geometric and expert-rating endpoints; vendor co-authored.","vendorIndependent":false,"multiCenter":false,"multiNational":false,"prospective":false,"externalValidation":false},
      {"doi":"10.1186/s13014-024-02463-0","title":"Localized fine-tuning and clinical evaluation of deep-learning based auto-segmentation (DLAS) model for clinical target volume (CTV) and organs-at-risk (OAR) in rectal cancer radiotherapy","authors":"Geng J et al.","journal":"Radiat Oncol","year":"2024","link":"https://doi.org/10.1186/s13014-024-02463-0","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre clinical evaluation of locally fine-tuned models with geometric and editing-effort endpoints.","vendorIndependent":false,"multiCenter":false,"multiNational":false,"prospective":false,"externalValidation":false}
  ],
    lastRevised: "2026-12-13",
    source: "FDA 510(k) K213155; NMPA; vendor website; peer-reviewed literature"
  }
];
