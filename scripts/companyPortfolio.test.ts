import { describe, expect, test } from 'bun:test';
import { ALL_PRODUCTS, COMPANIES } from '../src/data';
import { getCurrentPortfolioCompanies, getPortfolioProducts } from '../src/utils/companyPortfolio';
import type { ProductDetails } from '../src/types/productDetails';

describe('company portfolio consistency', () => {
  test('manufacturer attribution and capitalization do not omit owned products', () => {
    const ge = COMPANIES.find(c => c.id === 'ge-healthcare')!;
    const spectronic = COMPANIES.find(c => c.id === 'spectronic-medical')!;
    expect(getPortfolioProducts(ge, ALL_PRODUCTS).some(p => p.id === 'ge-auto-segmentation')).toBe(true);
    expect(getPortfolioProducts(spectronic, ALL_PRODUCTS).map(p => p.id)).toContain('spectronic-mriplanner');
  });
  test('historical-only vendors stay available but are excluded from current-market counts', () => {
    const company = { ...COMPANIES[0], productIds: ['old'] };
    const old = { ...ALL_PRODUCTS[0], id: 'old', developmentStage: 'discontinued' } as ProductDetails;
    expect(getPortfolioProducts(company, [old])).toHaveLength(1);
    expect(getCurrentPortfolioCompanies([company], [old])).toHaveLength(0);
  });
  test('pipeline vendors contribute to current portfolio counts', () => {
    const company = COMPANIES.find(c => c.id === 'atomoai')!;
    expect(getCurrentPortfolioCompanies([company], ALL_PRODUCTS)).toHaveLength(1);
  });
});
