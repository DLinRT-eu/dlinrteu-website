
import { CompanyDetails } from "@/types/company";

export const MEDICAL_IMAGING_COMPANIES: CompanyDetails[] = [
  {
    "id": "ge-healthcare",
    "eudamed": {
      "srn": "US-MF-000018315",
      "registeredName": "GE Medical Systems, LLC",
      "role": "Manufacturer",
      "country": "US",
      "status": "Active",
      "sourceUrl": "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?ACTOR_ID=US-MF-000018315&format=json&api-version=v1.0",
      "lastVerified": "2026-12-21"
    },
    "name": "GE Healthcare",
    "description": "Leading provider of medical imaging and information technologies.",
    "website": "https://www.gehealthcare.com",
    "productIds": [
      "ge-auto-segmentation",
      "ge-air-recon-dl",
      "ge-air-recon-dl-enhancement",
      "ge-healthcare-irt",
      "ge-irt-theranostics-pipeline",
      "ge-mr-contour-dl",
      "ge-precision-dl",
      "ge-truefidelity"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/ge_healthcare.png",
    "primaryTask": "Reconstruction",
    "secondaryTasks": ["Auto-Contouring", "Image Enhancement", "Platform"]
  },
  {
    "id": "philips-healthcare",
    "name": "Philips",
    "description": "Global leader in health technology, offering comprehensive radiation oncology solutions.",
    "website": "https://www.philips.com/healthcare",
    "productIds": [
      "philips-mrcat-prostate-auto-contouring",
      "philips-mrcat-head-and-neck",
      "philips-mrcat-brain",
      "philips-mrcat-pelvis",
      "philips-precise-image",
      "philips-smartspeed",
      "philips-smartspeed-precise",
      "philips-petct-adaptive-reconstruction",
      "philips-precise-position"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/philips.png",
    "primaryTask": "Image Synthesis",
    "secondaryTasks": ["Reconstruction", "Auto-Contouring", "Image Enhancement", "Positioning"]
  },
  {
    "id": "siemens-healthineers",
    "name": "Siemens Healthineers",
    "description": "Pioneer in medical technology and digital health solutions.",
    "website": "https://www.siemens-healthineers.com",
    "productIds": [
      "siemens-syngo-ct",
      "siemens-ai-rad-companion",
      "siemens-directorgans",
      "siemens-deep-resolve"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/siemens.png",
    "primaryTask": "Auto-Contouring",
    "secondaryTasks": ["Image Synthesis", "Reconstruction"]
  },
  {
    "id": "canon-medical",
    "name": "Canon Medical Systems",
    "description": "Global medical equipment manufacturer with focus on AI-powered imaging systems.",
    "website": "https://global.medical.canon/",
    "productIds": [
      "canon-aice-ct", 
      "canon-aice-mr",
      "canon-piqe",
      "canon-piqe-ct"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/canon.jpg",
    "primaryTask": "Reconstruction",
    "secondaryTasks": ["Image Enhancement"]
  },
  {
    "id": "united-imaging",
    "name": "United Imaging",
    "description": "Global manufacturer of advanced medical imaging equipment with AI solutions.",
    "website": "https://www.united-imaging.com/",
    "productIds": [
      "united-uai-vision-recon",
      "united-uaifi-umr",
      "united-hd-tof",
      "united-urt-auto-contouring",
      "united-urt-auto-planning",
      "united-uct610-sim-dl-recon-pipeline"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/unitedimaging.png",
    "primaryTask": "Reconstruction",
    "secondaryTasks": ["Image Enhancement", "Auto-Contouring", "Treatment Planning"]
  },
  {
    "id": "taiwan-medical-imaging",
    "name": "Taiwan Medical Imaging Co.",
    "description": "Specialized medical imaging company focused on AI-powered brain image interpretation and longitudinal analysis.",
    "website": "https://www.taimedimg.com",
    "productIds": [
      "taimedimg-deepmets"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/Taiwan_MedImag.svg",
    "primaryTask": "Auto-Contouring"
  },
  {
    "id": "algomedica",
    "name": "AlgoMedica",
    "description": "Medical imaging AI company specializing in CT scan enhancement and radiation dose reduction; creator of PixelShine.",
    "website": "https://www.algomedica.com/",
    "productIds": [
      "algomedica-pixelshine"
    ],
    "category": "Medical Imaging",
    "logoUrl": "/logos/algomedica.png",
    "primaryTask": "Image Enhancement"
  }
];
