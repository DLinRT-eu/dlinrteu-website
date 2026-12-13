import { ProductDetails } from "@/types/productDetails";

export const ACCURAY_PRODUCTS: ProductDetails[] = [
  {
    id: "accuray-synchrony",
    trainingData: {
        source: "FDA 510(k) summary K182687",
        disclosureLevel: "minimal",
        description: "Synchrony uses a patient-specific, treatment-session-specific AI motion model. This represents individualized motion modeling and prediction trained specifically for the individual patient during the treatment session rather than a population-trained deep-learning model.",
        sourceUrl: "https://www.accessdata.fda.gov/cdrh_docs/pdf18/K182687.pdf"
    },
    evaluationData: {
        source: "Ferris et al. Evaluation of Radixact Motion Synchrony for 3D respiratory motion: modeling accuracy and dosimetric fidelity. JACMP 2020 (DOI: 10.1002/acm2.12978)",
        results: "Overall residual respiratory latency on the order of ±10 ms",
        sourceUrl: "https://doi.org/10.1002/acm2.12978",
        description: "Evaluations on Radixact and CyberKnife systems demonstrate technical feasibility and modeling accuracy for 3D respiratory motion, reporting residual respiratory latency on the order of ±10 ms. Clinical studies indicate successful tracking for liver and prostate SBRT with excellent toxicity outcomes.",
        primaryEndpoint: "Modeling accuracy and dosimetric fidelity",
        studyDesign: "Retrospective case-series and technical validation studies"
    },
    name: "Synchrony®",
    company: "Accuray®",
    category: "Tracking",
    description: "Accuray® Synchrony® is a real-time motion synchronization technology for target tracking and motion-compensated radiation delivery on the CyberKnife® and Radixact® Systems. It measures target location and motion using kV X-ray imaging and predicts target location from respiratory motion signals, enabling the treatment systems to compensate for motion in real time. Accuray describes Synchrony® as using a patient-specific, treatment-session-specific AI motion model; this represents individualized motion modeling and prediction rather than a population-trained deep-learning model.",
    usesAI: true,
    features: [
      "Real-time motion synchronization",
      "Patient-specific AI motion prediction modeling",
      "Automatic model updating and relearning during treatment",
      "Motion uncertainty and model validity monitoring",
      "Available on CyberKnife® and Radixact® systems"
    ],
    certification: "CE-marked system availability; FDA 510(k) cleared for Radixact® Motion Tracking and Compensation Feature",
    logoUrl: "/logos/accuray.png",
    companyUrl: "https://www.accuray.com/",
    productUrl: "https://www.accuray.com/software/synchrony/",
    githubUrl: "https://github.com/DLinRT-eu/dlinrteu-website/tree/main/src/data/products/tracking/accuray.ts",
    anatomicalLocation: ["Whole body"],
    modality: ["kV X-ray", "Optical respiratory surrogate", "Real-time imaging"],
    diseaseTargeted: ["Tumors or other targeted tissues requiring radiation therapy"],
    keyFeatures: [
      "Patient-specific AI motion model trained specifically for the individual patient and treatment session",
      "Real-time target tracking and motion-compensated radiation delivery",
      "CyberKnife® support for respiratory motion synchronization and robotic beam tracking",
      "Radixact® integration using kV imaging, respiratory surrogate monitoring, dynamic jaws, and binary MLC compensation",
      "Automatic model validity monitoring and real-time model updating during treatment",
      "Supports continuous treatment delivery without conventional beam gating in suitable cases",
      "Enables reduced motion-management margins and minimized dose to normal tissues when clinically appropriate",
      "Clinical implementation requires specialized commissioning, patient-specific QA, and local workflow validation"
    ],
    technicalSpecifications: {
      population: "Not age-specific in the public FDA indications; use is under the direction of a licensed medical practitioner and according to local system labeling",
      input: [
        "kV imaging data",
        "Respiratory surrogate / optical marker data",
        "Target or fiducial tracking information",
        "Treatment delivery system data"
      ],
      inputFormat: ["System-specific", "DICOM workflow components"],
      output: [
        "Motion-compensated treatment delivery",
        "Real-time tracking and model data",
        "Treatment delivery compensation commands"
      ],
      outputFormat: ["System-specific", "Treatment delivery commands"]
    },
    technology: {
      integration: ["CyberKnife® System", "Radixact® Treatment Delivery System"],
      deployment: ["System-integrated"],
      triggerForAnalysis: "Real-time during treatment delivery",
      processingTime: "Real-time motion tracking and compensation; performance depends on platform and tracking mode. One Radixact Synchrony evaluation measured approximately 630 ms latency for fiducial tracking without external breathing monitoring (DOI: 10.1002/acm2.70492)."
    },
    regulatory: {
      ce: {
        status: "cleared",
        class: "Class IIb",
        type: "Medical Device",
        regulation: "MDR (EU 2017/745)"
      },
      fda: {
        status: "510k_cleared",
        class: "Class II",
        type: "510(k)",
        clearanceNumber: "K182687",
        regulationNumber: "21 CFR 892.5050",
        productCode: "IYE",
        decisionDate: "2018-11-23",
        notes: "FDA-cleared device name: Motion Tracking and Compensation Feature for the Radixact Treatment Delivery System. The FDA decision was Substantially Equivalent (SESE)."
      },
      intendedUseStatement: "FDA K182687: The Motion Tracking and Compensation Feature is an option within the indications for use of the Radixact Treatment Delivery System. The Radixact Treatment Delivery System is indicated for delivery of radiation therapy, stereotactic radiotherapy, or stereotactic radiosurgery to tumors or other targeted tissues anywhere in the body under the direction of a licensed medical practitioner. The 510(k) summary describes the feature as measuring tumor location and motion using kV images and predicting tumor location based on a respiration-amplitude measurement device, after which Radixact compensates for tumor motion by making real-time adjustments. Synchrony® is also available on CyberKnife® systems under separate CyberKnife® system clearances and clinical history."
    },
    market: {
      availability: "Integrated motion-tracking feature on compatible Accuray CyberKnife and Radixact systems; supported tracking modes depend on system configuration, software version and jurisdiction.",
      onMarketSince: "2002 on CyberKnife®; 2019 launch on Radixact® after FDA K182687 clearance",
      distributionChannels: ["Integrated with Accuray® systems"]
    },
    version: "Platform-dependent (CyberKnife / Radixact)",
    guidelines: [
      { name: "AAPM TG-264", version: "2021", reference: "Keall PJ et al. AAPM Task Group 264: The safe clinical implementation of MLC tracking in radiotherapy. Med Phys 2021", url: "https://doi.org/10.1002/mp.14625" },
      { name: "AAPM TG-306", version: "2023", reference: "Chen Q et al. Quality control and assurance for tomotherapy: an update to Task Group Report 148. Med Phys 2023", url: "https://doi.org/10.1002/mp.16150" }
    ],
    limitations: [
      "Tracking accuracy depends on target visibility, respiratory motion characteristics, image quality and fiducial configuration",
      "Requires platform-specific commissioning, patient-specific QA and ongoing verification of motion-compensation accuracy",
      "Evidence of improved patient outcomes attributable specifically to Synchrony is limited; most clinical studies are single-centre and observational",
      "Tracking modes, performance and supported functionality differ between CyberKnife and Radixact",
      "A rare erroneous MLC adaptation on Radixact was reported in 2026 (4 of 1,566 fractions) and resolved by a vendor software patch (Crowe SB, Kairn T, 2026)"
    ],
    keyPapers: [
      {"doi": "10.1002/mp.15418", "pmid": "34913495", "title": "The markerless lung target tracking AAPM Grand Challenge (MATCH) results", "authors": "Mueller M et al.", "journal": "Med Phys", "year": "2022", "evidenceRigor": "E1", "clinicalImpact": "L1t", "rationale": "Reviewer-confirmed by Federico Mastroleo (workbook received 2026-12-13): exclusion overturned; include as technical phantom evidence. AAPM MATCH grand challenge: two Radixact systems at separate institutions ran Synchrony against known lung-target motion traces on an anthropomorphic phantom; Accuray supplied code for extracting tracking data. Phantom only.", "multiCenter": true, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/acm2.70021", "pmid": "39996400", "title": "Effects of cardiac motion on dose distribution during stereotactic arrhythmia radioablation treatment: A simulation and phantom study", "authors": "Miyachi T et al.", "journal": "J Appl Clin Med Phys", "year": "2025", "evidenceRigor": "E1", "clinicalImpact": "L1t", "rationale": "Reviewer-confirmed by Federico Mastroleo (workbook received 2026-12-13): exclusion overturned; include as technical phantom evidence. CyberKnife Synchrony respiratory tracking tested on a cardiac-motion phantom: simulated cardiac motion increased the tracking correlation error, with limited dosimetric effect under the conditions tested. Phantom only.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1093/jrr/rrx067", "pmid": "29253275", "title": "Dosimetric and clinical effects of interfraction and intrafraction correlation errors during marker-based real-time tumor tracking for liver SBRT", "authors": "Kurosu K et al.", "journal": "J Radiat Res", "year": "2018", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Reviewer-confirmed by Amith Kamath (workbook received 2026-12-13): exclusion overturned; include, E1/L2. Retrospective, single-centre, 8 liver patients treated with marker-based real-time tracking on a robotic radiosurgery system; correlation-model errors from treatment logs were used to simulate dose-coverage and tumour-control effects. No vendor-affiliated authors.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/acm2.13476", "pmid": "35044071", "title": "Target margin design through analyzing a large cohort of clinical log data in the cyberknife system", "authors": "Samadi Miandoab P et al.", "journal": "J Appl Clin Med Phys", "year": "2022", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Reviewer-confirmed by Amith Kamath (workbook received 2026-12-13): exclusion overturned; include, E1/L2. Retrospective analysis of CyberKnife clinical log data from 45 lung and abdomen patients (number of centres unclear); correlation and prediction errors of the tracking model dominate the estimated PTV margins. No vendor-affiliated authors.", "vendorIndependent": true, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.12659/msm.930139", "pmid": "34379616", "title": "Using the Diaphragm as a Tracking Surrogate in CyberKnife Synchrony Treatment", "authors": "Li Gq et al.", "journal": "Med Sci Monit", "year": "2021", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Reviewer-confirmed by Amith Kamath (workbook received 2026-12-13): exclusion overturned; include. Prospective, single-centre, 24 lung-cancer patients; diaphragm vs Xsight Lung tracking as surrogate for the CyberKnife Synchrony respiratory model, compared by offset consistency and model uncertainty. No vendor-affiliated authors. The reviewer proposed E3; recorded as E1 because the rubric reserves E3 for systematic reviews, meta-analyses and randomised trials.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": true, "externalValidation": false},
      {"doi": "10.1002/acm2.14341", "title": "Novel utilization and quantification of Xsight diaphragm tracking for respiratory motion compensation in Cyberknife Synchrony treatment of liver tumors", "authors": "Zhang J et al.", "journal": "Journal of Applied Clinical Medical Physics", "year": "2024", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Disagree with exclusion. Study directly quantifies Synchrony respiratory correlation and prediction errors using clinical treatment logs from 11 patients, supplemented by patient-specific phantom validation. Recommend E1/L2 for consistency with other Synchrony prediction model studies. Diaphragm motion is a surrogate for actual tumor motion.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.5603/rpor.a2022.0111", "title": "The impact of the ClearRT™ upgrade on target motion tracking accuracy in Radixact® Synchrony® lung treatments", "authors": "Kong CW et al.", "journal": "Reports of Practical Oncology and Radiotherapy", "year": "2022", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Disagree with exclusion. Although primarily investigating a kV imaging hardware upgrade, the study directly quantifies Synchrony prediction accuracy against known phantom motion across different target densities. Recommend E1/L2 for consistency with other Synchrony prediction model studies.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/acm2.13600", "title": "Dosimetric impact of phase shifts on Radixact Synchrony tracking system with patient‐specific breathing patterns", "authors": "Tse MY et al.", "journal": "Journal of Applied Clinical Medical Physics", "year": "2022", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Disagree with exclusion. Directly quantify respiratory prediction accuracy against known phantom motion using patient-specific breathing patterns and varying phase shifts. Recommend E1/L2 for consistency with other Synchrony prediction model studies.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1088/2057-1976/ac1fa5", "title": "Comparison of modeling accuracy between Radixact ® and CyberKnife ® Synchrony ® respiratory tracking system", "authors": "Yang B et al.", "journal": "Biomedical Physics & Engineering Express", "year": "2021", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Disagree with exclusion. Study directly compares Radixact and CyberKnife Synchrony respiratory prediction models against known phantom motion trajectories using quantitative RMS errors. Recommend E1/L2 for consistency with other Synchrony prediction model studies. Two machine locations but a single research team; no relevant conflicts disclosed.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/mp.13523", "title": "Impacts of respiratory phase shifts on motion‐tracking accuracy of the CyberKnife Synchrony™ Respiratory Tracking System", "authors": "Akino Y et al.", "journal": "Medical Physics", "year": "2019", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Disagree with exclusion. Directly evaluates respiratory prediction accuracy against known phantom motion and characterizes model failure under respiratory phase shifts. Recommend E1/L2. Public research funding; no Accuray involvement disclosed, although authors developed commercial phantom analysis software used in the study.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/mp.13028", "title": "Evaluation of the accuracy of the CyberKnife Synchrony™ Respiratory Tracking System using a plastic scintillator", "authors": "Akino Y et al.", "journal": "Medical Physics", "year": "2018", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Actually disagree with exclusion. Paper directly evaluate respiratory prediction accuracy against known phantom motion, including the effects of respiratory frequency and phase shifts. Recommend E1/L2. Vendor-independent based on disclosed public research funding and absence of relevant conflicts.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.7759/cureus.85305", "title": "Investigation of the Response of Binary Multileaf Collimator Compensation to Target Setup Errors in the Radixact Synchrony System: A Phantom Study", "authors": "Miura M et al.", "journal": "Cureus", "year": "2025", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Actually disagree with exclusion. Although primarily evaluating MLC compensation, the study directly compares predicted target positions against known phantom setup errors. Recommend E1/L2 for consistency with other Synchrony prediction model validation studies. Not fully vendor-independent given acknowledged technical assistance from Accuray.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/mp.15410", "title": "Commissioning and routine quality assurance of the Radixact Synchrony system", "authors": "Goddard L et al.", "journal": "Medical Physics", "year": "2022", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-29 from the screened literature list; DOI metadata verified on Crossref. Reviewer Kareem Wahid (2026-11-27): Actually I diagree with exclusion. Paper evaluates respiratory prediction model accuracy against known phantom motion. Recommend E1/L2. Not vendor-independent given institutional research grants, collaboration agreement and technical support from Accuray.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1016/j.tipsro.2025.100316", "title": "Evaluation of dose delivery accuracy of the lung with the respiratory technique of the Radixact Synchrony real-time tumor tracking system", "authors": "Göksel EO", "journal": "Technical Innovations &amp; Patient Support in Radiation Oncology", "year": "2025", "evidenceRigor": "E1", "clinicalImpact": "L1t", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Retrospective single-center dosimetric evaluation of Synchrony LWR tracking accuracy in real patients. Reviewer-confirmed by Usman Lula (workbook received 2026-12-13): E1/L1t (was E1/L2), kept with caveat. 20 patients; Synchrony performance is not checked against a ground truth. The reviewer also notes that Synchrony uses predictive mathematical modelling and is not established as deep learning.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1002/acm2.13901", "title": "Optimal threshold of a control parameter for tomotherapy respiratory tracking: A phantom study", "authors": "Sano K et al.", "journal": "J Applied Clin Med Phys", "year": "2023", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Single-center phantom study evaluating Synchrony's predictive model accuracy via dosimetric and tracking metrics. Reviewer-confirmed by Kareem Wahid on 2026-11-27. Limitation: phantom-only evidence, no clinical validation.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.1016/j.prro.2021.01.010", "title": "Clinical Implementation and Initial Experience of Real-Time Motion Tracking With Jaws and Multileaf Collimator During Helical Tomotherapy Delivery", "authors": "Chen GP et al.", "journal": "Practical Radiation Oncology", "year": "2021", "evidenceRigor": "E1", "clinicalImpact": "L2", "rationale": "Added 2026-11-19 from the screened literature list (Marlie, >10,000 papers); DOI metadata verified on Crossref. Single-center initial clinical use reporting motion tracking accuracy and dosimetric metrics for Synchrony system. Reviewer-confirmed by Kareem Wahid on 2026-11-27. Not vendor-independent (institutional grants from Accuray disclosed); prospective design not explicitly stated.", "vendorIndependent": false, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},
      {"doi": "10.46889/jcmr.2026.7120", "title": "Stereotactic Body Radiotherapy in Ultra-Central Lung Tumors using Radixact-X9 Tomotherapy with Artificial Intelligence based Synchrony Technology: An Institutional Experience", "authors": "Purkayastha A, Durai D, Stephen M, et al.", "journal": "Journal of Clinical Medical Research", "year": "2026", "evidenceRigor": "E0", "clinicalImpact": "L1c", "rationale": "Added 2026-10-24 from the uploaded literature-search hits (raw_hits.csv); DOI metadata verified on Crossref; scored from the abstract only, pending reviewer check. Single-institution experience report of Synchrony-tracked SBRT for ultra-central lung tumours; the AI component is described, not separately evaluated.", "vendorIndependent": true, "multiCenter": false, "multiNational": false, "prospective": false, "externalValidation": false},

      {"doi":"10.1118/1.2739811","title":"Accuracy of tumor motion compensation algorithm from a robotic respiratory tracking system: A simulation study","authors":"Seppenwoolde Y et al.","journal":"Medical Physics","year":"2007","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre simulation/log-file study of the CyberKnife Synchrony correlation model; geometric accuracy (QA-level) endpoint.","vendorIndependent":true},
      {"doi":"10.1016/j.ijrobp.2008.12.041","pmid":"19362249","title":"Clinical accuracy of the respiratory tumor tracking system of the CyberKnife: assessment by analysis of log files","authors":"Hoogeman M et al.","journal":"IJROBP","year":"2009","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Log files of 44 lung cancer patients treated at a single centre (Erasmus MC); quantifies correlation-model and prediction error — accuracy/QA endpoint, no multi-centre cohort.","vendorIndependent":true},
      {"doi":"10.1118/1.3596527","title":"Correlation and prediction uncertainties in the CyberKnife Synchrony respiratory tracking system","authors":"Pepin EW et al.","journal":"Medical Physics","year":"2011","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre analysis of tracking-model uncertainty; QA-level endpoint.","vendorIndependent":true},
      {"doi":"10.1002/acm2.12978","title":"Evaluation of Radixact motion synchrony for 3D respiratory motion: modeling accuracy and dosimetric fidelity","authors":"Ferris WS et al.","journal":"J Appl Clin Med Phys","year":"2020","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre phantom evaluation of modelling accuracy and dosimetric fidelity; QA-level endpoint.","vendorIndependent":true},
      {"doi":"10.1002/mp.14171","title":"Comprehensive performance tests of the first clinical real-time motion tracking and compensation system using MLC and jaws","authors":"Chen GP et al.","journal":"Medical Physics","year":"2020","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre technical performance characterisation of the Radixact Synchrony delivery system; QA-level endpoint.","vendorIndependent":true},
      {"doi":"10.1002/acm2.14545","pmid":"39377559","title":"Clinical implementation and patient‐specific quality assurance solutions for real‐time target tracking and dynamic delivery in Radixact synchrony","authors":"Trujillo‐Bastidas CD et al.","journal":"J Applied Clin Med Phys","year":"2024","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre clinical implementation and patient-specific QA methodology for Synchrony deliveries; QA-level endpoint. Added in the 2026-08-25 sweep.","vendorIndependent":true},
      {"doi":"10.1002/acm2.70362","pmid":"41272391","title":"Markerless tumor tracking for lung SBRT with the Radixact Synchrony system: initial experience and short-term outcomes","authors":"Goksel EO et al.","journal":"J Appl Clin Med Phys","year":"2025","evidenceRigor":"E1","clinicalImpact":"L4", "legacyClinicalImpact": "I2","rationale":"Single-centre initial clinical experience with markerless lung tracking; workflow/delivery endpoints with short-term follow-up. Added in the 2026-08-25 sweep.","vendorIndependent":true},
      {"doi":"10.1093/jrr/rrag002","pmid":"41729611","title":"Effect of tumor size on motion tracking and dosimetric accuracy using Radixact Synchrony","authors":"Kaido R et al.","journal":"Journal of Radiation Research","year":"2026","evidenceRigor":"E1","clinicalImpact":"L2", "legacyClinicalImpact": "I1","rationale":"Single-centre study of tracking and dosimetric accuracy as a function of target size; QA-level endpoint. Added in the 2026-08-25 sweep.","vendorIndependent":true},
      {"pmid":"37485140","title":"Stereotactic body radiation therapy for prostate cancer using tomotherapy with Synchrony fiducial tracking","authors":"Shintani T et al.","journal":"Cureus","year":"2023","evidenceRigor":"E1","clinicalImpact":"I2","rationale":"Single-centre clinical series; delivery feasibility and dosimetric/workflow endpoints.","vendorIndependent":true},
      {"pmid":"40486323","title":"Prostate stereotactic body radiotherapy with Synchrony-based fiducial tracking on Radixact X9","authors":"Acharya S et al.","journal":"Cureus","year":"2025","evidenceRigor":"E1","clinicalImpact":"I2","rationale":"Single-centre clinical experience; feasibility and workflow endpoints.","vendorIndependent":true},
      {"doi":"10.7759/cureus.81598","pmid":"40330330","title":"Liver tumor motion-tracking assessment with Synchrony on Radixact","authors":"Okada H et al.","journal":"Cureus","year":"2025","evidenceRigor":"E1","clinicalImpact":"L1t", "legacyClinicalImpact": "I1","rationale":"Single-centre motion-tracking accuracy assessment; QA-level endpoint.","vendorIndependent":true},
      {"doi":"10.7759/cureus.85083","pmid":"40585690","title":"Tomotherapy with Synchrony fiducial tracking for stereotactic body radiotherapy in prostate cancer: a single-centre toxicity report","authors":"Lo Conte V et al.","journal":"Cureus","year":"2025","evidenceRigor":"E1","clinicalImpact":"L5", "legacyClinicalImpact": "I2","rationale":"Single-arm single-centre toxicity report. Scored I2 rather than I4 because there is no comparator arm: the study documents acceptable toxicity under Synchrony tracking but does not demonstrate a toxicity reduction attributable to it.","vendorIndependent":true},
      {"doi":"10.1002/acm2.70492","title":"Commissioning and clinical implementation of an MLC tracking system: An evaluation of AAPM TG-264 guidelines","authors":"Haraldsson A et al.","journal":"J Appl Clin Med Phys","year":"2026","evidenceRigor":"E1","clinicalImpact":"L2","rationale":"Added 2026-11-09; DOI verified on Crossref; pending reviewer check. Single-centre commissioning and clinical implementation of Radixact Synchrony: geometric and dosimetric accuracy and tracking latency.","vendorIndependent":true,"multiCenter":false,"multiNational":false,"prospective":false,"externalValidation":false},
      {"doi":"10.1002/acm2.70855","title":"Retrospective log-based quality assurance of real-time MLC adaptation on a helical tomotherapy platform","authors":"Crowe SB, Kairn T","journal":"J Appl Clin Med Phys","year":"2026","evidenceRigor":"E1","clinicalImpact":"L2","rationale":"Added 2026-11-09; DOI verified on Crossref; pending reviewer check. Single-centre retrospective review of 1,566 fractions with telemetry-based verification; four erroneous adaptations (≤0.3 Gy) resolved by a vendor patch.","vendorIndependent":true,"multiCenter":false,"multiNational":false,"prospective":false,"externalValidation":false},
      {"pmid":"40600108","title":"Real-time motion management for a small lung target with large tumor motion using Radixact Synchrony","authors":"Chen L et al.","journal":"Cureus","year":"2025","rationale":"Single-patient case report; carries no E/I level under the rubric."}
    ],
    evidenceRigor: "E1",
    clinicalImpact: "L5",
    legacyClinicalImpact: "I2",
    evidenceRigorNotes: "2026-08-25 Wave 4 per-paper sweep: every Synchrony citation was re-verified and scored individually. The published record — CyberKnife log-file/correlation-model studies and the Radixact QA, commissioning and clinical-experience literature — is uniformly single-centre and retrospective, so the maximum per-paper rigor is E1 and the product-level score moves from E2 to E1. Two verified papers were added (Trujillo-Bastidas 2024 JACMP doi:10.1002/acm2.14545; Goksel 2025 JACMP doi:10.1002/acm2.70362) plus Kaido 2026 J Radiat Res (doi:10.1093/jrr/rrag002). No multi-centre or prospective randomized Synchrony study was found (PubMed re-searched 2026-08-25); the REMIND trial (NCT05844761, 2 sites, completion 2027) is ongoing. Evidence includes phantom/QA validation, commissioning/implementation studies, long-term CyberKnife® Synchrony® clinical accuracy literature, and recent Radixact® clinical cohort reports. Key Radixact® JACMP reference is Ferris et al. 2020 (DOI 10.1002/acm2.12978), which corrects the erroneous citation link introduced in other evaluations. Current Radixact® clinical evidence is growing but still primarily comprised of single-center, retrospective case-series, or case-report level studies rather than large prospective multi-center trial outcomes.",
    clinicalImpactNotes: "2026-08-25 Wave 4 per-paper sweep: impact stays I2 (workflow/delivery). Lo Conte 2025 reports toxicity outcomes but as a single-arm series without a comparator, so it does not support I4. Synchrony® enables active real-time compensation for intrafraction targets, supporting margin reduction and improved healthy tissue sparing (clinical toxicity data evaluated in Lo Conte et al. 2025). Frame benefits conservatively due to limited prospective randomized trials.",
    adoptionReadiness: "R3",
    adoptionReadinessNotes: "R3 retained despite the E2→E1 change: the product is cleared, long-established and supported by a large volume of consistent single-centre QA and clinical-experience literature. Based on cleared systems (FDA 510(k) K182687 / CE MDR availability) plus extensive peer-reviewed QA and technical validation. Clinical integration requires local commissioning, motion-management QA protocols, physical marker selection, and staff training.",
    evidenceVendorIndependent: true,
    evidenceMultiCenter: false,
    evidenceMultiNational: false,
    evidenceProspective: false,
    evidenceExternalValidation: false,
    evidence: [
      {
        type: "Regulatory Source",
        description: "FDA 510(k) K182687: Motion Tracking and Compensation Feature for the Radixact Treatment Delivery System",
        link: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K182687"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Ferris et al. Evaluation of Radixact Motion Synchrony for 3D respiratory motion: modeling accuracy and dosimetric fidelity. JACMP 2020",
        link: "https://doi.org/10.1002/acm2.12978"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Chen et al. Comprehensive performance tests of the first clinical real-time motion tracking and compensation system using MLC and jaws. Medical Physics 2020",
        link: "https://doi.org/10.1002/mp.14171"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Goddard et al. Commissioning and routine quality assurance of the Radixact Synchrony system. JACMP 2022",
        link: "https://pubmed.ncbi.nlm.nih.gov/34914846/"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Shintani et al. Stereotactic body radiation therapy for prostate cancer using tomotherapy with Synchrony fiducial tracking. Cureus 2023",
        link: "https://pubmed.ncbi.nlm.nih.gov/37485140/"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Acharya et al. Prostate SBRT with Synchrony®-based fiducial tracking on Radixact® X9. PMID:40486323, Cureus 2025",
        link: "https://pubmed.ncbi.nlm.nih.gov/40486323/"
      },
      {
        type: "Case Report",
        description: "Chen et al. Real-time motion management for a small lung target with large tumor motion using Radixact® Synchrony®. PMID:40600108, Cureus 2025",
        link: "https://pubmed.ncbi.nlm.nih.gov/40600108/"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Okada et al. Liver tumor motion-tracking assessment with Synchrony® on Radixact®. PMID:40330330, Cureus 2025",
        link: "https://doi.org/10.7759/cureus.81598"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Lo Conte et al. Prostate SBRT toxicity outcomes with Synchrony® motion tracking. PMID:40585690, Cureus 2025",
        link: "https://doi.org/10.7759/cureus.85083"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Pepin et al. Correlation and prediction uncertainties in the CyberKnife® Synchrony® respiratory tracking system. Medical Physics 2011",
        link: "https://doi.org/10.1118/1.3596527"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Seppenwoolde et al. Accuracy of tumor motion compensation algorithm from a robotic respiratory tracking system (CyberKnife® Synchrony®). IJROBP 2007",
        link: "https://doi.org/10.1016/j.ijrobp.2007.01.024"
      },
      {
        type: "Peer-reviewed Publication",
        description: "Hoogeman et al. Clinical accuracy of the respiratory tumor tracking system of the CyberKnife®: assessment by analysis of log files. IJROBP 2009 (PMID 19362249)",
        link: "https://doi.org/10.1016/j.ijrobp.2008.12.041"
      }
    ],
    clinicalEvidence: "The clinical and technical utility of Synchrony® has a highly established evidence base on the CyberKnife® System (extending nearly 25 years since 2002) and a growing clinical peer-reviewed record on the Radixact® Treatment Delivery System (since its launch in 2019). Clinical studies demonstrate accurate real-time tracking and support reduced treatment margins; measured latency depends on platform and mode. Recent clinical studies (Acharya et al. 2025, Okada et al. 2025, Lo Conte et al. 2025) demonstrate feasibility and excellent toxicity outcomes in liver tumor tracking and prostate SBRT.",
    releaseDate: "2018-11-23",
    lastUpdated: "2026-08-25",
    lastRevised: "2026-12-13",
    source: "FDA 510(k) K182687; vendor website; vendor documentation; peer-reviewed literature"
  }
];
