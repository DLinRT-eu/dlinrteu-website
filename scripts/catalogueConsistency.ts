/** Read-only website consistency and vendor registry coverage report. */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ALL_PRODUCTS, COMPANIES } from '../src/data';
import { hasRegulatoryApproval, isPipelineProduct } from '../src/utils/productFilters';
import { isDiscontinuedProduct } from '../src/utils/productLifecycle';
import { getPortfolioProducts, getCurrentPortfolioCompanies } from '../src/utils/companyPortfolio';
import { getProductEudamed, getExportEudamed, getVerifiedUdiRecords, EUDAMED_REGISTRY_SNAPSHOT_DATE } from '../src/utils/eudamed';
import { computeProductEvidenceScore, countScoredSources } from '../src/utils/evidenceScoring';

const out = process.argv.find(a => a.startsWith('--out='))?.slice(6) ?? '/tmp/catalogue-consistency';
mkdirSync(out, { recursive: true });
const active = ALL_PRODUCTS.filter(p => hasRegulatoryApproval(p) && !isPipelineProduct(p) && !isDiscontinuedProduct(p));
const pipeline = ALL_PRODUCTS.filter(p => isPipelineProduct(p) && !isDiscontinuedProduct(p));
const current = [...active, ...pipeline];
const eligible = ALL_PRODUCTS.filter(p => hasRegulatoryApproval(p) || isPipelineProduct(p) || isDiscontinuedProduct(p));
interface Outcome { scope: string; check: string; status: 'pass' | 'review' | 'error'; detail: string }
const outcomes: Outcome[] = [];
const add = (scope: string, check: string, status: Outcome['status'], detail: string) => outcomes.push({ scope, check, status, detail });
for (const p of ALL_PRODUCTS) {
  const owners = COMPANIES.filter(c => c.productIds.includes(p.id));
  add(p.id, 'portfolio ownership', owners.length === 1 ? 'pass' : 'error', owners.map(c => c.name).join('; ') || 'No owner');
  if (owners.length === 1 && owners[0].name !== p.company) add(p.id, 'manufacturer label', 'review', `Product label: ${p.company}; portfolio: ${owners[0].name}. Ownership resolved by ID; preserve legal/manufacturer attribution.`);
  add(p.id, 'unique ID', ALL_PRODUCTS.filter(other => other.id === p.id).length === 1 ? 'pass' : 'error', p.id);
  if (p.logoUrl?.startsWith('/')) add(p.id, 'logo', existsSync(resolve('public', p.logoUrl.slice(1))) ? 'pass' : 'error', p.logoUrl);
  const score = computeProductEvidenceScore(p, { category: p.category });
  if (score.rigor !== p.evidenceRigor || score.impact !== p.clinicalImpact) add(p.id, 'aggregate evidence', 'review', `${p.evidenceRigor}/${p.clinicalImpact} vs ${score.rigor}/${score.impact}; provisional=${score.impactProvisional}. Verify paper endpoints before rescoring.`);
  const pageRecord = getProductEudamed(p), exported = getExportEudamed(p);
  if (pageRecord?.basicUdi && exported.basicUdi && pageRecord.basicUdi !== exported.basicUdi) add(p.id, 'registry precedence', 'review', `Page curated UDI ${pageRecord.basicUdi}; download registry UDI ${exported.basicUdi}. Deliberate precedence; do not overwrite automatically.`);
}
for (const company of COMPANIES) {
  const products = getPortfolioProducts(company, ALL_PRODUCTS);
  add(company.id, 'company has products', products.length ? 'pass' : 'error', `${products.length} records`);
  for (const id of company.productIds) add(company.id, 'product link', ALL_PRODUCTS.some(p => p.id === id) ? 'pass' : 'review', id);
  if (company.logoUrl?.startsWith('/')) add(company.id, 'company logo', existsSync(resolve('public', company.logoUrl.slice(1))) ? 'pass' : 'error', company.logoUrl);
}
const xml = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const productUrls = urls.filter(u => u.startsWith('/product/'));
for (const url of productUrls) add(url, 'sitemap product eligibility', eligible.some(p => `/product/${p.id}` === url) ? 'pass' : 'error', 'Matches public lookup eligibility');
for (const p of eligible) add(p.id, 'sitemap product coverage', productUrls.includes(`/product/${p.id}`) ? 'pass' : 'error', `/product/${p.id}`);
for (const c of COMPANIES) if (getPortfolioProducts(c, ALL_PRODUCTS).length) add(c.id, 'sitemap company coverage', urls.includes(`/products/company/${c.id}`) ? 'pass' : 'error', `/products/company/${c.id}`);
add('sitemap', 'unique URLs', new Set(urls).size === urls.length ? 'pass' : 'error', `${urls.length} URLs`);
const ceCandidate = (p: typeof ALL_PRODUCTS[number]) => {
  const ce = p.regulatory?.ce;
  if (ce && typeof ce === 'object') return /^(cleared|approved|certified)$/i.test(ce.status);
  return /\bCE\b/.test(p.certification ?? '') && !/CE[^;]*(not|pending|unverified|unresolved)/i.test(p.certification ?? '');
};
const coverage = COMPANIES.map(company => {
  const products = getPortfolioProducts(company, ALL_PRODUCTS);
  const ceProducts = products.filter(ceCandidate);
  const unmatchedCe = ceProducts.filter(p => !getProductEudamed(p));
  return {
    company_id: company.id, company: company.name, product_count: products.length,
    ce_candidates: ceProducts.length, registry_matched: products.filter(p => getVerifiedUdiRecords(p.id).length).length,
    page_matched: products.filter(p => getProductEudamed(p)).length,
    unmatched_ce_products: unmatchedCe.map(p => p.id).join('; '),
    actor_srn: company.eudamed?.srn ?? '', actor_verified: company.eudamed?.lastVerified ?? '',
    status: unmatchedCe.length ? 'Device lookup required; CE status may itself need source verification' : ceProducts.length ? 'All CE-candidate products have a page record; freshness still requires lookup' : 'No confirmed CE candidate in current records; EUDAMED absence not evidence of no approval',
    snapshot_date: EUDAMED_REGISTRY_SNAPSHOT_DATE,
  };
});
const summary = {
  date: new Date().toISOString().slice(0, 10), records: ALL_PRODUCTS.length, current_market: active.length,
  pipeline: pipeline.length, discontinued: ALL_PRODUCTS.filter(isDiscontinuedProduct).length,
  current_companies: getCurrentPortfolioCompanies(COMPANIES, ALL_PRODUCTS).length, historical_and_current_companies: COMPANIES.length,
  sources: countScoredSources(current), registry_snapshot: EUDAMED_REGISTRY_SNAPSHOT_DATE,
  registry_products: ALL_PRODUCTS.filter(p => getVerifiedUdiRecords(p.id).length).length,
  page_registry_products: ALL_PRODUCTS.filter(p => getProductEudamed(p)).length,
  outcomes: { pass: outcomes.filter(r => r.status === 'pass').length, review: outcomes.filter(r => r.status === 'review').length, error: outcomes.filter(r => r.status === 'error').length },
};
const csv = (rows: unknown[][]) => rows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n') + '\r\n';
writeFileSync(resolve(out, 'website-consistency.json'), JSON.stringify({ summary, outcomes, coverage }, null, 2));
writeFileSync(resolve(out, 'website-consistency.csv'), csv([['scope', 'check', 'status', 'detail'], ...outcomes.map(r => [r.scope, r.check, r.status, r.detail])]));
writeFileSync(resolve(out, 'eudamed-company-coverage.csv'), csv([Object.keys(coverage[0]), ...coverage.map(r => Object.values(r))]));
console.log(JSON.stringify(summary, null, 2));
console.log(outcomes.filter(r => r.status !== 'pass'));
