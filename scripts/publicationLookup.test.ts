import { describe, expect, test } from 'bun:test';
import { lookupCrossref, withDoiFallback } from './publicationLookup';

describe('publication retrieval', () => {
  test('an unavailable search service still falls back to the exact DOI registry', async () => {
    let requested = '';
    const result = await withDoiFallback(
      async () => ({ error: 'Europe PMC HTTP 503', sourceUrl: 'search' }),
      () => lookupCrossref('10.1016/j.radonc.2021.08.014', async url => {
        requested = url;
        return Response.json({ message: { title: ['Verified title'] } });
      }), true,
    );
    expect(requested).toBe('https://api.crossref.org/works/10.1016%2Fj.radonc.2021.08.014');
    expect(result).toMatchObject({ title: 'Verified title' });
  });
  test('no DOI means no fabricated fallback identifier', async () => {
    let called = false;
    await withDoiFallback(async () => ({ error: 'PMID not found' }), async () => { called = true; return {}; }, false);
    expect(called).toBe(false);
  });
  test('failed Crossref retrieval is explicitly reported', async () => {
    expect(await lookupCrossref('10.1234/test', async () => new Response('', { status: 404 }))).toMatchObject({ error: 'Crossref HTTP 404' });
  });
});
