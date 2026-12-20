interface PublicationMetadata {
  title?: string;
  abstract?: string;
  authorString?: string;
  journal?: string;
}
interface CrossrefResponse {
  message?: { title?: string[]; abstract?: string; author?: Array<{ given?: string; family?: string }>; 'container-title'?: string[] };
}

/** A failed search service must not prevent exact DOI verification elsewhere. */
export async function lookupCrossref(doi: string, request: (url: string) => Promise<Response>): Promise<PublicationMetadata & { sourceUrl: string; error?: string }> {
  const sourceUrl = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
  try {
    const response = await request(sourceUrl);
    if (!response.ok) return { sourceUrl, error: `Crossref HTTP ${response.status}` };
    const { message } = await response.json() as CrossrefResponse;
    if (!message?.title?.[0]) return { sourceUrl, error: 'Crossref response has no title' };
    return {
      sourceUrl, title: message.title[0], abstract: message.abstract,
      journal: message['container-title']?.[0],
      authorString: message.author?.map(a => `${a.given ?? ''} ${a.family ?? ''}`.trim()).join(', '),
    };
  } catch (error) {
    return { sourceUrl, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function withDoiFallback<T extends { error?: string }>(
  primary: () => Promise<T>, fallback: () => Promise<T>, hasDoi: boolean,
): Promise<T> {
  const result = await primary();
  return result.error && hasDoi ? fallback() : result;
}
