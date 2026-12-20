
import { CompanyDetails } from "@/types/company";

export const RADIOTHERAPY_EQUIPMENT_COMPANIES: CompanyDetails[] = [
  {
    "id": "elekta",
    "name": "Elekta",
    "description": "Provider of precision radiation medicine solutions with AI-enhanced imaging.",
    "website": "https://www.elekta.com/",
    "productIds": [
      "elekta-iris",
      "elekta-monaco-segmentation-unity"
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/Elekta.png",
    "primaryTask": "Reconstruction"
  },
  {
    "id": "accuray",
    "eudamed": {
      "srn": "US-MF-000010238",
      "registeredName": "Accuray Incorporated",
      "role": "Manufacturer",
      "country": "US",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=US-MF-000010238",
      "lastVerified": "2026-12-20"
    },
    "name": "Accuray®",
    "description": "Developer of radiotherapy systems (including the CyberKnife® System and Radixact® Treatment Delivery System) with AI-enhanced imaging and motion-tracking capabilities such as Synchrony®.",
    "website": "https://www.accuray.com/",

    "productIds": [
      "accuray-synchrony",
      
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/accuray.png",
    "primaryTask": "Tracking"
  },
  {
    "id": "sun-nuclear",
    "name": "Sun Nuclear (Mirion Medical)",
    "description": "Leading provider of radiation therapy quality assurance systems and AI-powered treatment planning tools. Part of Mirion Medical since 2021.",
    "website": "https://www.sunnuclear.com/",
    "productIds": [
      "plan-ai"
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/SunNuclear.png",
    "primaryTask": "Treatment Planning"
  },
  {
    "id": "md-anderson",
    "name": "MD Anderson Cancer Center",
    "description": "Leading cancer center providing AI-powered radiation planning tools and automated contouring solutions.",
    "website": "https://www.mdanderson.org/",
    "productIds": [
      "rpa-radiation-planning-assistant"
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/md_anderson.svg",
    "primaryTask": "Treatment Planning"
  },
  {
    "id": "brainlab",
    "eudamed": {
      "srn": "DE-MF-000006183",
      "registeredName": "Brainlab SE",
      "role": "Manufacturer",
      "country": "DE",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?format=json&api-version=v1.0&ACTOR_ID=DE-MF-000006183",
      "lastVerified": "2026-12-20"
    },
    "name": "Brainlab",
    "description": "Global leader in software-driven medical technology providing AI-powered solutions for neurosurgery and radiation oncology, including automated segmentation and treatment planning.",
    "website": "https://www.brainlab.com/",
    "productIds": [
      "brainlab-elements-rt-seg"
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/Brainlab.jpg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "varian",
    "name": "Varian (Siemens Healthineers)",
    "description": "Global leader in radiotherapy solutions including treatment delivery systems, AI-assisted adaptive therapy (Ethos), oncology software, and patient quality assurance tools. Part of Siemens Healthineers since 2021.",
    "website": "https://www.varian.com/",
    "productIds": [
      "varian-ethos-ai-segmentation",
      "varian-eclipse-ai-contouring"
    ],
    "category": "Radiotherapy Equipment",
    "logoUrl": "/logos/varian.jpg",
    "primaryTask": "Auto-Contouring",
    "secondaryTasks": ["Performance Monitor", "Treatment Planning"]
  },
];
