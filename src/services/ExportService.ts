import { ProductDetails } from "@/types/productDetails";
import { Initiative } from "@/types/initiative";
import { CompanyDetails } from "@/types/company";
import { exportProductsToCSV } from "@/utils/exportProducts";
import { exportModelCardToExcel } from "@/utils/modelCard/exporters/excelExporter";
import { exportModelCardToJSON } from "@/utils/modelCard/exporters/jsonExporter";
import { exportBulkProductsToExcel } from "@/utils/modelCard/exporters/bulkExcelExporter";
import { exportBulkProductsToJSON } from "@/utils/modelCard/exporters/bulkJsonExporter";
import { downloadFHIRBundle, downloadFHIRBundleWithReport, getFHIRExportPreview } from "@/utils/fhir";
import { exportHTADossier } from "@/utils/htaExport";
import { objectsToCsv } from "@/utils/csv";
import { downloadEvidenceBySourceCsv } from "@/utils/evidenceSourceExport";
import { exportBulkProductsToAidrt } from "@/utils/modelCard/exporters/bulkAidrtExporter";
import { exportProductToAidrtJSON } from "@/utils/modelCard/aidrtExporter";
import {
  exportInitiativesToExcel,
  exportInitiativesToJsonLd,
} from "@/utils/initiativesExport";


export type ExportFormat = "csv" | "excel" | "pdf" | "json" | "fhir" | "hta" | "bundle" | "aidrt" | "jsonld" | "evidence";
export type ExportType = "products" | "initiatives" | "comparison" | "analytics";

interface ExportOptions {
  filename?: string;
  includeMetadata?: boolean;
  fields?: string[];
  /** Companies data for FHIR export */
  companies?: CompanyDetails[];
  /** Include warnings report for FHIR export */
  includeWarningsReport?: boolean;
}

class ExportService {
  /**
   * Export products in various formats
   */
  async exportProducts(
    products: ProductDetails[], 
    format: ExportFormat, 
    options: ExportOptions = {}
  ): Promise<void> {
    const filename = options.filename || `products-export-${Date.now()}`;
    
    if (products.length === 0) {
      throw new Error('No products to export');
    }
    
    switch (format) {
      case "csv":
        exportProductsToCSV(products);
        break;
      case "evidence":
        downloadEvidenceBySourceCsv(products);
        break;
      case "excel":
        if (products.length === 1) {
          exportModelCardToExcel(products[0]);
        } else {
          exportBulkProductsToExcel(products);
        }
        break;
      case "pdf":
        // PDF and ZIP libraries load on demand to keep them out of page loads.
        if (products.length === 1) {
          const { exportModelCardToPDF } = await import("@/utils/modelCard/exporters/pdfExporter");
          exportModelCardToPDF(products[0]);
        } else {
          const { exportBulkProductsToPDF } = await import("@/utils/modelCard/exporters/bulkPdfExporter");
          await exportBulkProductsToPDF(products);
        }
        break;
      case "json":
        if (products.length === 1) {
          exportModelCardToJSON(products[0]);
        } else {
          exportBulkProductsToJSON(products);
        }
        break;
      case "fhir":
        const companies = options.companies || [];
        if (options.includeWarningsReport) {
          downloadFHIRBundleWithReport(products, companies, { filename });
        } else {
          downloadFHIRBundle(products, companies, { filename });
        }
        break;
      case "hta":
        await exportHTADossier(products, filename);
        break;
      case "bundle": {
        const { downloadProductsBundle } = await import("@/utils/exportBundle");
        await downloadProductsBundle(products, {
          filename,
          companies: options.companies,
        });
        break;
      }
      case "aidrt":
        if (products.length === 1) {
          exportProductToAidrtJSON(products[0]);
        } else {
          exportBulkProductsToAidrt(products, filename);
        }
        break;
      default:
        throw new Error(`Unsupported export format: ${format}`);
    }
  }


  /**
   * Export initiatives in various formats
   */
  async exportInitiatives(
    initiatives: Initiative[],
    format: ExportFormat,
    options: ExportOptions = {}
  ): Promise<void> {
    const filename = options.filename || `initiatives-export-${Date.now()}`;
    
    // Transform initiatives to a format suitable for export
    const exportData = initiatives.map(initiative => ({
      id: initiative.id,
      name: initiative.name,
      organization: initiative.organization,
      category: initiative.category,
      status: initiative.status,
      description: initiative.description,
      startDate: initiative.startDate,
      endDate: initiative.endDate,
      tags: initiative.tags?.join(', ') || '',
      website: initiative.website || ''
    }));

    switch (format) {
      case "csv":
        this.exportToCSV(exportData, filename);
        break;
      case "json":
        this.downloadJSON(exportData, filename);
        break;
      case "excel":
        await exportInitiativesToExcel(initiatives, filename);
        break;
      case "jsonld":
        exportInitiativesToJsonLd(initiatives, filename);
        break;
      default:
        throw new Error(`Format ${format} not supported for initiatives export`);
    }
  }

  /**
   * Generic CSV export helper (RFC 4180 compliant)
   */
  private exportToCSV(data: any[], filename: string): void {
    if (data.length === 0) return;
    const csvContent = objectsToCsv(data as Record<string, unknown>[]);
    this.downloadFile(csvContent, `${filename}.csv`, 'text/csv');
  }

  /**
   * Generic JSON export helper
   */
  private downloadJSON(data: any, filename: string): void {
    const jsonContent = JSON.stringify(data, null, 2);
    this.downloadFile(jsonContent, `${filename}.json`, 'application/json');
  }


  /**
   * Generic file download helper
   */
  private downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Bulk export multiple datasets
   */
  async bulkExport(
    exports: Array<{
      data: any[];
      type: ExportType;
      format: ExportFormat;
      filename?: string;
    }>
  ): Promise<void> {
    const promises = exports.map(({ data, type, format, filename }) => {
      switch (type) {
        case "products":
          return this.exportProducts(data as ProductDetails[], format, { filename });
        case "initiatives":
          return this.exportInitiatives(data as Initiative[], format, { filename });
        default:
          throw new Error(`Unsupported export type: ${type}`);
      }
    });

    await Promise.all(promises);
  }
}

export default new ExportService();