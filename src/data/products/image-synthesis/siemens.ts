
import { ProductDetails } from "@/types/productDetails";

export const SIEMENS_PRODUCTS: ProductDetails[] = [
  {
    id: "siemens-syngo-ct",
    trainingData: {
        sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf23/K232799.pdf",
        disclosureLevel: "minimal",
        description: "The software uses multiple pre-defined MR acquisitions to generate synthetic CT images for adult patients. Training involves datasets for specific anatomical regions including Brain and Pelvis.",
        source: "FDA 510(k) summary K232799"
    },
    evaluationData: {
        studyDesign: "Software V&V (FDA 510(k)) and single-center clinical validations",
        sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf23/K232799.pdf",
        source: "FDA 510(k) summary K232799",
        description: "Synthetic CT generation for brain and pelvic cancer patients, demonstrating technical efficacy and clinical utility for radiotherapy planning.",
        results: "Technical efficacy demonstrated for brain and pelvic synthetic CT generation.",
        primaryEndpoint: "Not specified"
    },
    name: "syngo.via RT Image Suite",
    company: "Siemens Healthineers",
    companyUrl: "https://www.siemens-healthineers.com",
    productUrl: "https://www.siemens-healthineers.com/magnetic-resonance-imaging/clinical-specialities/synthetic-ct",
    description: "Advanced imaging solution for radiation therapy planning. Provides synthetic CT generation from MR data, 3D/4D image visualization, multi-modality contouring, deformable image registration, and dual-energy integration within the syngo.via platform.",
    features: ["Synthetic CT generation", "Auto-contouring support", "Deformable image registration", "4D CT analysis", "Dual-energy integration", "Multimodality image registration", "Treatment planning"],
    category: "Image Synthesis",
    secondaryCategories: ["Auto-Contouring"],
    certification: "CE & FDA",
    logoUrl: "/logos/siemens.png",
    githubUrl: "https://github.com/DLinRT-eu/dlinrteu-website/tree/main/src/data/products/image-synthesis/siemens.ts",
    website: "https://www.siemens-healthineers.com/radiotherapy/software-solutions/syngovia-rt-image-suite",
    anatomicalLocation: ["Brain", "Pelvis"],
    modality: ["MRI"],
    subspeciality: "Radiation Oncology",
    diseaseTargeted: ["Multiple Cancer Types"],
    keyFeatures: [
      "MR-based synthetic CT for brain and pelvis",
      "AI-assisted auto-contouring via DI2IN engine (shared with AI-Rad Companion Organs RT)",
      "Deformable image registration",
      "4D CT visualization and analysis",
      "Dual-energy CT integration",
      "Integrated RT planning workflow",
      "Automated processing"
    ],
    technicalSpecifications: {
      population: "Adult patients",
      input: ["MRI"],
      inputFormat: ["DICOM"],
      output: ["Synthetic CT"],
      outputFormat: ["DICOM"]
    },
    technology: {
      integration: ["TPS integration", "syngo.via platform integration"],
      deployment: ["On-premises"],
      triggerForAnalysis: "Within syngo.via workflow",
      processingTime: "Minutes per dataset"
    },
    regulatory: {
      ce: {
        status: "cleared",
        class: "IIa",
        type: "Medical Device",
        regulation: "MDR (EU 2017/745)"
      },
      fda: {
        status: "510k_cleared",
        class: "Class II",
        type: "510(k)",
        clearanceNumber: "K252304",
        productCode: "MUJ",
        regulationNumber: "21 CFR 892.5050",
        decisionDate: "2026-03-18",
        notes: "K252304 (Mar 2026; VC10), submitted by Varian Medical Systems (part of Siemens Healthineers). Prior clearances: K232799 (Apr 2024; VB80), K220783 (Sep 2022), K211379 (Jul 2021), K201444 (Aug 2020)"
      },
      intendedUseStatement: "syngo.via RT Image Suite is a 3D and 4D image visualization, multi-modality manipulation and contouring tool that helps the preparation of treatments such as, but not limited to those performed with radiation (for example, Brachytherapy, Particle Therapy, External Beam Radiation Therapy). The software combines tools for generation of a synthetic CT based on multiple pre-defined MR acquisitions. (Source: FDA 510(k) K252304 Summary, accessed 2026-11-02)"
    },
    market: {
      onMarketSince: "2015",
      distributionChannels: ["Direct sales"],
    },
    version: "VC10",
    releaseDate: "2024-09-20",
    lastUpdated: "2026-11-02",
    lastRevised: "2026-11-29",
    limitations: [
      "VC10 replaces the prior 2D synthetic CT model with a new 3D deep-learning algorithm. Evidence from VB60A/VB80 or from unversioned \"SyngoAI\" may not generalise to VC10. No prospective clinical, workflow or patient-outcome study of VC10 was identified. Local MR-sequence- and TPS-specific commissioning, dose and registration QA, and expert review are required before clinical use."
    ],
    source: "FDA 510(k) K252304, K232799; vendor website; peer-reviewed literature",
    keyPapers: [
      {"doi": "10.3390/diagnostics14010028", "title": "Experimental Examination of Conventional, Semi-Automatic, and Automatic Volumetry Tools for Segmentation of Pulmonary Nodules in a Phantom Study", "authors": "Hlouschek J et al.", "journal": "Diagnostics", "year": "2023", "evidenceRigor": "E1", "clinicalImpact": "L1t", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Reviewer-confirmed by Tamás Ungvári; feedback imported 2026-11-29 from workbook modified 2026-11-27. CNN-based 3D Pulmo segmentation in RT Image Suite (Section 2.2). Nine pulmonary nodules in an anthropomorphic phantom, no patient data (L1t). No relevant conflicts or vendor funding disclosed.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Auto-Contouring"},
      {"doi": "10.1007/s00066-023-02090-w", "title": "Synthetic CTs for MRI-only brain RT treatment: integration of immobilization systems", "authors": "Masitho S et al.", "journal": "Strahlenther Onkol", "year": "2023", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Reviewer-confirmed by Tamás Ungvári; feedback imported 2026-11-29 from workbook modified 2026-11-27. Commercial syngo.via VB60 RT pro with DNN-based sCT, retrospective single-centre dosimetric evaluation in ten patients. Primary focus was immobilization integration, not direct validation of the DL algorithm. Institutional Siemens contracts partly related to this work.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Image Synthesis"},
      {"doi": "10.1016/j.phro.2026.101062", "title": "Phantom benchmarking for quality assurance of synthetic computed tomography in cranial magnetic resonance-only radiotherapy", "authors": "Axer BN et al.", "journal": "Physics and Imaging in Radiation Oncology", "year": "2026", "evidenceRigor": "E1", "clinicalImpact": "L1t", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Reviewer-confirmed by Tamás Ungvári; feedback imported 2026-11-29 from workbook modified 2026-11-27. VB60 and VC10, with VC10 undergoing clinical clearance during the study. Technical QA in ten head phantoms, no patient data (L1t); Siemens co-authorship and phantom provision.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Image Synthesis"},
      {"doi": "10.1002/acm2.14581", "title": "Evaluation and comparison of synthetic computed tomography algorithms with 3T MRI for prostate radiotherapy: AI‐based versus bulk density method", "authors": "Karhula SS et al.", "journal": "J Applied Clin Med Phys", "year": "2025", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Reviewer-confirmed by Tamás Ungvári; feedback imported 2026-11-29 from workbook modified 2026-11-27. AI-sCT prototype subsequently incorporated into RT Image Suite VB60. Retrospective single-centre geometric/dosimetric evaluation. Siemens provided the prototype despite no declared conflicts; vendor independence is not established.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Image Synthesis"},
      {"doi": "10.1016/j.adro.2023.101177", "title": "Clinical Validation of Siemens’ Syngo.via Automatic Contouring System", "authors": "Pera Ó et al.", "journal": "Advances in Radiation Oncology", "year": "2023", "evidenceRigor": "E1", "clinicalImpact": "L3", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Reviewer-confirmed by Matteo Maspero; feedback imported 2026-11-29 from workbook modified 2026-11-27. RT Image Suite VB40; 95 patients, 18 OARs, reported 82–94% contouring time savings (L3). Four Siemens co-authors, so not vendor-independent. Historical contouring version, not synthetic CT evidence.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Auto-Contouring"},
      {"doi": "10.1016/j.radonc.2026.111530", "pmid": "41980670", "title": "Standardizing MRI-only radiotherapy commissioning: Benchmark dataset and acceptance levels from the MESCAL initiative", "authors": "Cusumano D, Maspero M, Vellini L, et al.", "journal": "Radiotherapy and Oncology", "year": "2026", "link": "https://doi.org/10.1016/j.radonc.2026.111530", "evidenceRigor": "E2", "clinicalImpact": "L2", "rationale": "Added 2026-10-24; DOI verified on Crossref, abstract read via repository record. Multi-centre, multi-vendor benchmark naming SyngoAI among four commercial sCT solutions (brain and pelvis); image, dose and position-verification endpoints; scored identically to the other evaluated products, pending reviewer check.", "vendorIndependent": true, "multiCenter": true, "prospective": false, "externalValidation": true, "multiNational": true, "appliesToCategory": "Image Synthesis"},
      {"doi": "10.1002/acm2.70829", "title": "Application of synthetic computed tomography based on a deep learning model in pelvic radiotherapy planning: A feasibility study", "authors": "Lin F, Hu J, Li Z, et al.", "journal": "Journal of Applied Clinical Medical Physics", "year": "2026", "evidenceRigor": "E1", "clinicalImpact": "L3", "rationale": "Added 2026-10-24 from the uploaded literature-search hits (raw_hits.csv); DOI metadata verified on Crossref; scored from the abstract only, pending reviewer check. Single-centre retrospective feasibility study of the syngo.via VB60A pelvic deep-learning MR-to-synthetic-CT model; HU and dose recalculation endpoints.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false, "appliesToCategory": "Image Synthesis"},
    ],
    evidence: [
      {
        type: "Indirect-Comparative",
        description: "Cusumano D, Maspero M et al. Standardizing MRI-only radiotherapy commissioning: Benchmark dataset and acceptance levels from the MESCAL initiative. Radiother Oncol 2026. Community benchmark dataset and acceptance levels for MR-only RT commissioning; not a direct syngo.via evaluation.",
        link: "https://doi.org/10.1016/j.radonc.2026.111530"
      }
    ],
    relatedProducts: [
      {
        id: "siemens-ai-rad-companion",
        relationship: "Shares the DI2IN OAR contouring engine with AI-Rad Companion Organs RT. Literature evaluating 'Siemens syngo.via' contouring (Lin/Fan JACMP 2025) directly applies to this product; Rayn et al. J Cancer Res Ther 2024 evaluates the same underlying algorithm under the AI-Rad Companion name."
      }
    ],
    evidenceRigor: "E2",
    evidenceRigorNotes: "2026-11-29 reconciliation: the aggregate E2 is supported by the MESCAL multi-centre benchmark (10.1016/j.radonc.2026.111530). Reviewer-confirmed direct sCT studies are E1. Version attribution matters: the Axer phantom QA study (10.1016/j.phro.2026.101062) includes VB60 and VC10; it does not establish patient-level VC10 validation.",
    clinicalImpact: "L3",
    clinicalImpactNotes: "Aggregate across sCT and contouring publications and historical versions. The VB40 contouring study (10.1016/j.adro.2023.101177) reports workflow time savings (L3); reviewed VC10 phantom QA supports L1t, not clinical efficacy. See task-specific evidence and each publication's version notes.",
    categoryEvidence: {
      "Image Synthesis": {
        notes: "Studies evaluate different syngo.via sCT versions. VC10 is included in the reviewed Axer phantom benchmark; its E1/L1t technical result is not patient-level validation of VC10.",
        evidenceRigor: "E2",
        clinicalImpact: "L3",
        evidenceRigorNotes: "MESCAL 2026 is the multi-centre benchmark. Reviewer-confirmed Karhula and Masitho studies concern VB60 and support E1/L2; Axer includes VB60/VC10 at E1/L1t.",
        clinicalImpactNotes: "Historical sCT publication scores are retained; they must not be read as patient-level evidence for the current VC10 version.",
      },
      "Auto-Contouring": {
        notes: "Pera evaluates RT Image Suite VB40 (95 patients, contouring time savings); Hlouschek evaluates CNN-based 3D Pulmo on a phantom. Neither validates the synthetic-CT algorithm.",
        evidenceRigor: "E1",
        clinicalImpact: "L3",
        trainingData: { source: "Pera et al. 2023", sourceUrl: "https://doi.org/10.1016/j.adro.2023.101177", description: "Training data are not established by these clinical and phantom evaluation papers.", disclosureLevel: "minimal" },
        evaluationData: { source: "Pera et al. 2023; Hlouschek et al.", sourceUrl: "https://doi.org/10.1016/j.adro.2023.101177", description: "Single-centre VB40 evaluation: 95 patients, 18 OARs, 82–94% reported time savings. Separate 3D Pulmo evaluation used nine phantom nodules, not patient data.", studyDesign: "Single-centre clinical evaluation and phantom study" },
        evidence: [
          { type: "Peer-reviewed Publication", description: "Pera et al. Clinical Validation of Siemens’ Syngo.via Automatic Contouring System (VB40)", link: "https://doi.org/10.1016/j.adro.2023.101177" },
          { type: "Peer-reviewed Publication", description: "Hlouschek et al. Phantom evaluation of pulmonary nodule volumetry including CNN-based 3D Pulmo segmentation", link: "https://doi.org/10.3390/diagnostics14010028" },
        ],
        limitations: ["VB40 clinical contouring and phantom nodule results are not evidence for the current synthetic-CT algorithm or patient outcomes."],
      },
    },
    adoptionReadiness: "R2",
    adoptionReadinessNotes: "R2 retained: reviewed VC10 evidence is limited to phantom QA, not patient-level validation. Local validation, interface testing and workflow confirmation remain necessary.",
  }
];
