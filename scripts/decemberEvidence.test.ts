import { test, expect } from 'bun:test';
import { ALL_PRODUCTS } from '../src/data';
import { computeProductEvidenceScore } from '../src/utils/evidenceScoring';

test('approved Mirada historical prototype paper is E1/L2 without raising the product', () => {
  const product = ALL_PRODUCTS.find(p => p.id === 'mirada-dlc')!;
  const paper = product.keyPapers!.find(p => p.doi === '10.1016/j.radonc.2021.08.014')!;
  expect([paper.evidenceRigor, paper.clinicalImpact]).toEqual(['E1', 'L2']);
  const score = computeProductEvidenceScore(product);
  expect([score.rigor, score.impact]).toEqual(['E2', 'L3']);
});

test('approved Precise Image paper and effective product level are L2', () => {
  const product = ALL_PRODUCTS.find(p => p.id === 'philips-precise-image')!;
  const paper = product.keyPapers!.find(p => p.doi === '10.21037/jmai-2025-173')!;
  expect(paper.clinicalImpact).toBe('L2');
  expect(paper.vendorIndependent).toBe(false);
  expect(computeProductEvidenceScore(product).impact).toBe(product.clinicalImpact);
  expect(product.clinicalImpact).toBe('L2');
});
