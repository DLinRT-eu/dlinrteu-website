import { ProductDetails } from "@/types/productDetails";

export const AIQUALIS: ProductDetails = {
                                          id: "ptw-aqualis",
                                          name: "AIQUALIS",
                                          market: {
                                            onMarketSince: "2024",
                                            distributionChannels: ["Direct sales", "Distribution partners"]
                                          },
                                          source: "Automated retrieval; peer-reviewed literature",
                                          usesAI: false,
                                          company: "PTW",
                                          logoUrl: "/logos/ptw.jpg",
                                          version: "2.0",
                                          website: "https://www.ptwdosimetry.com/en/products/aiqualis",
                                          category: "Performance Monitor",
                                          evidence: [
                                            {
                                              link: "https://doi.org/10.1016/j.radonc.2026.111684",
                                              type: "Peer-reviewed paper",
                                              description: "Using AIQUALIS for retrospective longitudinal monitoring"
                                            },
                                            {
                                              link: "https://doi.org/10.3390/cancers17101598",
                                              type: "Peer-reviewed paper",
                                              description: "Using AIQUALIS to study ventricle segmentation performance"
                                            },
                                            {
                                              link: "https://doi.org/10.1016/j.ejmp.2025.105457",
                                              type: "Conference abstract",
                                              description: "Conference abstract presenting an overview of AIQUALIS"
                                            }
                                          ],
                                          features: [
                                            "AI contour monitoring",
                                            "3D spatial analysis",
                                            "Statistical quality assessment",
                                            "Clinical integration",
                                            "Performance tracking"
                                          ],
                                          modality: ["RT Struct"],
                                          githubUrl: "https://github.com/DLinRT-eu/dlinrteu-website/tree/main/src/data/products/performance-monitor/ptw.ts",
                                          companyUrl: "https://www.ptwdosimetry.com",
                                          productUrl: "https://www.ptwdosimetry.com/en/products/aiqualis",
                                          regulatory: {
                                            ce: {
                                              type: "Software Tool",
                                              class: "N/A",
                                              status: "not_applicable"
                                            },
                                            fda: {
                                              class: "N/A",
                                              status: "not_applicable"
                                            },
                                            intendedUseStatement: "AIQUALIS is intended for the monitoring of the amount and locations of editing of automatically generated contours taking place in clinical practice within the radiotherapy workflow. It is intended for the user to be able to audit the contouring process in the clinic, enabling them to feedback to the manufacturer of any automatic contouring product areas for improvement and to ensure that clinical teams are adhering to institutional contouring practices. This device is intended to allow the review of practice at a departmental or institutional level. It is not intended to be used to determine the correctness of contouring, or to assess, review or influence the treatment of any individual patient. The device is not intended for long-term data storage or archival purposes. This device is not an automatic contouring product. It does not generate any contours."
                                          },
                                          technology: {
                                            deployment: ["On-premises"],
                                            integration: ["Dicom node"],
                                            processingTime: "Minutes per analysis",
                                            triggerForAnalysis: "Automatic or manual"
                                          },
                                          description: "Quality monitoring solution for AI-generated contours in clinical practice. Note: This is a QA tool that monitors AI contours—it does not use AI/deep learning itself.",
                                          developedBy: {
                                            company: "Inpictura",
                                            companyUrl: "https://www.inpictura.com/",
                                            relationship: "Technology Partner"
                                          },
                                          keyFeatures: [
                                            "AI contour quality monitoring",
                                            "Clinical practice integration",
                                            "Performance analytics",
                                            "Quality metrics tracking"
                                          ],
                                          lastRevised: "2026-08-25",
                                          lastUpdated: "2026-08-25",
                                          limitations: [
                                            "Not intended to determine correctness of contouring or to assess/review/influence treatment of an individual patient",
                                            "Outputs depend on the quality/consistency of the compared contours and local workflow practices",
                                            "Designed for monitoring and feedback; does not generate contours or replace clinical review processes"
                                          ],
                                          releaseDate: "2025-11-06",
                                          certification: "MDR exempt",
                                          evidenceRigor: "E0",
                                          subspeciality: "Medical Physics",
                                          clinicalImpact: "L2",
                                          diseaseTargeted: ["Cancer"],
                                          adoptionReadiness: "R1",
                                          anatomicalLocation: ["Multiple"],
                                          evidenceRigorNotes: "2026-08-25 Wave 3 per-paper sweep: PubMed and Crossref re-searched 2026-08-25 — no peer-reviewed publication naming this product was found, so no keyPapers could be scored and the stored score is unchanged. QA monitoring tool. MDR exempt. No peer-reviewed publications yet. New product (2024). Poster from RCR Global AI conference: https://www.ptwdosimetry.com/fileadmin/user_upload/Downloads/Papers/DETECTING_AUTOMATION_BIAS_Doolan.pdf.  2026-08-25 Wave 5D sweep (Europe PMC 2014-2026, alias-gated): no publication names this product. E0 stands. 2026-08-28 Batch C sweep: only vendor pages and a PTW-hosted conference poster located; no peer-reviewed publication names AIQUALIS/Aqualis. E0 stands.",
                                          monitorsAIProducts: ["Auto-Contouring outputs"],
                                          clinicalImpactNotes: "QA/monitoring tool for auditing AI contour quality in clinical practice.",
                                          efficacyProvisional: true,
                                          legacyClinicalImpact: "I1",
                                          adoptionReadinessNotes: "Derived from E0 + no public regulatory clearance: major assurance burden — sparse peer-reviewed evidence and/or no public clearance; not adoption-ready, generate evidence first.",
                                          technicalSpecifications: {
                                            input: ["AI contours", "Manual contours", "Treatment data"],
                                            output: ["Quality reports", "Performance metrics"],
                                            population: "Radiotherapy patients with AI-generated contours",
                                            inputFormat: ["DICOM-RTSTRUCT", "RT Structure Sets"],
                                            outputFormat: ["CSV", "Dashboard"]
                                          }
                                        };

export const PTW_PRODUCTS: ProductDetails[] = [AIQUALIS];
