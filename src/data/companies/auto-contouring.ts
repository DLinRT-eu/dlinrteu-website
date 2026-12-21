
import { CompanyDetails } from "@/types/company";

export const AUTO_CONTOURING_COMPANIES: CompanyDetails[] = [
  {
    "id": "atomoai",
    "name": "AtomoAI",
    "description": "US radiation oncology AI startup developing deep learning tumour segmentation (iSecare, formerly listed as iContour; pre-market).",
    "website": "https://atomoai.ai/",
    "productIds": ["atomoai-icontour-pipeline"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/atomoai.svg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "neuralrad",
    "name": "NeuralRad",
    "description": "Pre-market developer of AI-powered brain stereotactic radiosurgery tools, including automated metastasis detection, segmentation and multi-course tracking.",
    "website": "https://www.neuralrad.com/",
    "productIds": ["neuralrad-brain-pipeline"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/NeuralRadLogo.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "ai-medical",
    "eudamed": {
      "srn": "CH-MF-000026860",
      "registeredName": "AI Medical AG",
      "role": "Manufacturer",
      "country": "CH",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=CH-MF-000026860",
      "lastVerified": "2026-12-20"
    },
    "name": "AI Medical",
    "description": "Developers of AI-powered solutions for medical imaging and radiation oncology.",
    "website": "https://www.ai-medical.ch/",
    "productIds": ["ai-medical-jazz"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/ai-medical.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "carina-ai",
    "name": "Carina AI",
    "description": "Specialists in AI-driven solutions for radiation therapy planning.",
    "website": "https://carina.ai/",
    "productIds": ["carina-intcontour"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/carina.jpg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "coreline-soft",
    "eudamed": {
      "srn": "KR-MF-000011555",
      "registeredName": "Coreline Soft Co., Ltd.",
      "role": "Manufacturer",
      "country": "KR",
      "status": "active",
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Coreline+Soft+Co",
      "lastVerified": "2026-09-22"
    },
    "name": "Coreline Soft Co",
    "description": "Medical imaging software company focused on AI-powered contouring solutions.",
    "website": "https://www.corelinesoft.com/",
    "productIds": ["coreline-aview-rt-acs"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/coreline.jpg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "everfortune-ai",
    "name": "Ever Fortune AI",
    "description": "AI company developing advanced solutions for radiation therapy.",
    "website": "https://www.everfortune.ai/",
    "productIds": ["everfortune-rt-suite", "everfortune-seg-pro-v3"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/ever-fortune.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "hura-imaging",
    "name": "Hura Imaging",
    "description": "Specialized in AI-driven segmentation and contouring for radiation therapy.",
    "website": "https://www.huraimaging.com/",
    "productIds": ["hura-dvtarget"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/huraimaging.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "limbus-ai",
    "eudamed": {
      "srn": "CA-MF-000025514",
      "registeredName": "Limbus AI Inc.",
      "role": "Manufacturer",
      "country": "CA",
      "status": "active",
      "certificates": [
        {"certificateNumber": "21M00123SUP01", "notifiedBody": "1912", "type": "quality-management-system", "validFrom": "2026-06-30", "validUntil": "2029-03-01", "status": "supplemented"}
      ],
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Limbus+AI",
      "lastVerified": "2026-09-22"
    },
    "name": "Limbus AI",
    "description": "Specializing in AI-powered auto-contouring solutions for radiation therapy planning.",
    "website": "https://www.limbus.ai",
    "productIds": ["limbus-contour"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/Limbus-ai.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "manteia",
    "eudamed": {
      "srn": "CN-MF-000023911",
      "registeredName": "Manteia Technologies Co., Ltd.",
      "role": "Manufacturer",
      "country": "CN",
      "status": "active",
      "certificates": [
        {"certificateNumber": "28620166008", "notifiedBody": "2862", "type": "quality-management-system", "validFrom": "2025-09-11", "validUntil": "2028-07-20", "status": "issued"}
      ],
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Manteia",
      "lastVerified": "2026-09-22"
    },
    "name": "Manteia",
    "description": "Chinese company developing AI solutions for radiation oncology. A manufacturer-supplied Intertek MDR Annex IX certificate (no. 28620166008; issued 2024-01-29, expires 2028-07-20; received 2026-09-29) lists AccuContour v3.1, AccuContour-Lite v3.1, MOZI TPS v1.3/v4.0 and AccuCheck v1.2; it does not list AccuLearning. The separate EUDAMED certificate registration is shown below with its own dates.",
    "website": "https://manteia.ca/",
    "productIds": [
      "manteia-accucontour",
      "manteia-acculearning", 
      "manteia-mozi",
      "manteia-artassistant"
    ],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/manteia.png",
    "primaryTask": "Auto-Contouring",
    "secondaryTasks": ["Treatment Planning", "Platform"]
  },
  {
    "id": "mim-software",
    "eudamed": {
      "srn": "US-MF-000007063",
      "registeredName": "MIM Software Inc.",
      "role": "Manufacturer",
      "country": "US",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=US-MF-000007063",
      "lastVerified": "2026-12-20"
    },
    "name": "MIM Software",
    "description": "Provider of medical imaging software for radiation oncology and other specialties. Now part of GE Healthcare.",
    "website": "https://www.mimsoftware.com/",
    "productIds": ["mim-contour-protegeai"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/mimsoftware.svg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "mirada-medical",
    "eudamed": {
      "srn": "GB-MF-000008724",
      "registeredName": "Mirada Medical Limited",
      "role": "Manufacturer",
      "country": "UK",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=GB-MF-000008724",
      "lastVerified": "2026-12-20"
    },
    "name": "Mirada Medical",
    "description": "Leaders in medical imaging software solutions with focus on AI-powered contouring.",
    "website": "https://mirada-medical.com",
    "productIds": ["mirada-dlc"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/mirada-medical.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "mvision-ai",
    "eudamed": {
      "srn": "FI-MF-000013082",
      "registeredName": "MVision AI Oy",
      "role": "Manufacturer",
      "country": "FI",
      "status": "active",
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=MVision+AI",
      "lastVerified": "2026-09-22"
    },
    "name": "MVision AI",
    "description": "Pioneers in cloud-based auto-segmentation solutions for radiation therapy.",
    "website": "https://mvision.ai/",
    "productIds": ["mvision-ai-contouring", "mvision-verify", "mvision-ai-workspace-plus", "mvision-dose-plus", "mvision-image-plus", "mvision-adapt-plus"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/mvision-ai.png",
    "primaryTask": "Auto-Contouring",
    "secondaryTasks": ["Performance Monitor", "Platform", "Image Synthesis", "Registration", "Treatment Planning"]
  },
  {
    "id": "radformation",
    "eudamed": {
      "srn": "US-MF-000009824",
      "registeredName": "Radformation, Inc.",
      "role": "Manufacturer",
      "country": "US",
      "status": "active",
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=RadFormation",
      "lastVerified": "2026-09-22"
    },
    "name": "RadFormation",
    "description": "Developers of quality assurance and automation tools for radiation oncology.",
    "website": "https://radformation.com/",
    "productIds": ["radformation-autocontour"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/radformation.svg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "synaptiq",
    "eudamed": {
      "srn": "RO-MF-000038617",
      "registeredName": "SYNAPTIQ TECHNOLOGIES SRL",
      "role": "Manufacturer",
      "country": "RO",
      "status": "active",
      "certificates": [
        {"certificateNumber": "HZ 2447216-1", "notifiedBody": "0197", "type": "quality-management-system", "validFrom": "2026-04-01", "validUntil": "2031-03-31", "status": "issued"}
      ],
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Synaptiq",
      "lastVerified": "2026-09-22"
    },
    "name": "Synaptiq",
    "description": "AI company developing solutions for medical imaging and radiation therapy.",
    "website": "https://synaptiq.io/",
    "productIds": ["synaptiq-mediq-rt", "synaptiq-mediq-rt-4dct-pipeline"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/synaptiq.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "therapanacea",
    "eudamed": {
      "srn": "FR-MF-000007672",
      "registeredName": "THERAPANACEA",
      "role": "Manufacturer",
      "country": "FR",
      "status": "active",
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Therapanacea",
      "lastVerified": "2026-09-22"
    },
    "name": "Therapanacea",
    "description": "Innovators in AI solutions for radiation oncology and medical imaging.",
    "website": "https://therapanacea.com/",
    "productIds": [
      "therapanacea-art-plan-segmentation",
      "therapanacea-art-plan-planning",
      "therapanacea-art-plan-adaptive"
    ],

    "category": "Auto-Contouring",
    "logoUrl": "/logos/therapanacea.png",
    "primaryTask": "Auto-Contouring",
    "secondaryTasks": ["Image Synthesis", "Registration", "Treatment Planning"]
  },
  {
    "id": "vysioneer",
    "name": "Vysioneer",
    "description": "Provider of AI-powered solutions for cancer care.",
    "website": "https://www.vysioneer.com/",
    "productIds": ["vysioner-vbrain"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/vysioner.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "wisdom-tech",
    "name": "Wisdom Tech",
    "description": "Chinese company specializing in AI solutions for radiation oncology.",
    "website": "http://www.wisdomtech.com.cn/",
    "productIds": ["wisdom-deep-contour", "wisdom-deep-plan"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/wisdom-tech.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "aitewan",
    "name": "Aitewan Biomedical Technology",
    "description": "Taiwanese developer of deep learning brain tumour contouring software for radiotherapy planning.",
    "website": "https://www.aitewan-bio.com/en/",
    "productIds": ["aitewan-deepbt-detector-plus"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/aitewan.svg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "oncosoft",
    "eudamed": {
      "srn": "KR-MF-000049550",
      "registeredName": "Oncosoft Inc.",
      "role": "Manufacturer",
      "country": "KR",
      "status": "active",
      "sourceUrl": "https://ec.europa.eu/tools/eudamed/api/eos?page=0&pageSize=20&size=20&languageIso2Code=en&name=Oncosoft",
      "lastVerified": "2026-09-22"
    },
    "name": "Oncosoft",
    "description": "AI-driven precision and efficiency for radiation therapy with proven auto-contouring solutions.",
    "website": "https://www.oncosoft.io/",
    "productIds": ["oncosoft-oncostudio"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/oncosoft.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "medcom",
    "eudamed": {
      "srn": "DE-MF-000020585",
      "registeredName": "MedCom Gesellschaft für medizinische Bildverarbeitung mbH",
      "role": "Manufacturer",
      "country": "DE",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=DE-MF-000020585",
      "lastVerified": "2026-12-20"
    },
    "name": "MedCom",
    "description": "German medical software company providing the ProSoma RT toolkit including the Dart AI segmentation engine.",
    "website": "https://www.medcom-online.de/",
    "productIds": ["medcom-prosoma-dart"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/medcom.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "neosoma",
    "name": "Neosoma",
    "description": "US company providing deep learning brain tumour contouring, measurement and lesion tracking on MRI for neuro-oncology and radiotherapy teams.",
    "website": "https://www.neosomainc.com",
    "productIds": ["neosoma-platform"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/neosoma.png",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "pvmed",
    "eudamed": {
      "srn": "CN-MF-000045620",
      "registeredName": "Perception Vision Medical Technology Co., Ltd.",
      "role": "Manufacturer",
      "country": "CN",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?ACTOR_ID=CN-MF-000045620&format=json&api-version=v1.0",
      "lastVerified": "2026-12-21"
    },
    "name": "PVmed",
    "description": "Perception Vision Medical Technology (Guangzhou, China), developer of radiotherapy contouring, image fusion and adaptive assessment software.",
    "website": "https://pvmedtech.net/",
    "productIds": ["pvmed-icurve-pro"],
    "category": "Auto-Contouring",
    "logoUrl": "/logos/pvmed.png",
    "primaryTask": "Auto-Contouring"
  },
];
