import type { CompanyDetails } from '@/types/company';
import type { ProductDetails } from '@/types/productDetails';
import { hasRegulatoryApproval, isPipelineProduct } from '@/utils/productFilters';
import { isDiscontinuedProduct } from '@/utils/productLifecycle';

/** Ownership is defined by stable IDs, not display-name spelling or manufacturer notes. */
export const getPortfolioProducts = (company: CompanyDetails, products: ProductDetails[]): ProductDetails[] =>
  products.filter(product => company.productIds.includes(product.id));

export const getCurrentPortfolioCompanies = (companies: CompanyDetails[], products: ProductDetails[]): CompanyDetails[] =>
  companies.filter(company => getPortfolioProducts(company, products).some(product =>
    !isDiscontinuedProduct(product) && (hasRegulatoryApproval(product) || isPipelineProduct(product))
  ));
