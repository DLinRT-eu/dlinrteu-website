import sanitizeHtml from "sanitize-html";

/** Received email is content, never trusted interface markup. */
export function buildInboxSrcDoc(html: string, allowImages: boolean): string {
  const cleaned = sanitizeHtml(html, {
    allowedTags: ["p", "br", "div", "span", "b", "strong", "i", "em", "u", "s", "blockquote", "pre", "code", "ul", "ol", "li", "h1", "h2", "h3", "h4", "hr", "table", "thead", "tbody", "tr", "th", "td", "a", ...(allowImages ? ["img"] : [])],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"], td: ["colspan", "rowspan"], th: ["colspan", "rowspan"] },
    allowedSchemes: ["https", "http", "mailto"],
    allowedSchemesByTag: { img: ["https", "cid"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (_tag: string, attributes: Record<string, string>) => {
        let href = "";
        try {
          const url = new URL(attributes.href ?? "");
          if (["https:", "http:", "mailto:"].includes(url.protocol) && !url.username && !url.password) href = url.href;
        } catch { /* Relative and malformed destinations are not links. */ }
        return { tagName: "a", attribs: href ? { href, target: "_blank", rel: "noopener noreferrer" } : {}, text: href || "[link removed]" };
      },
    },
  });
  const img = allowImages ? "img-src https: cid:;" : "img-src 'none';";
  return `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; ${img}"></head><body style="font-family:Arial,sans-serif;font-size:14px;margin:12px;overflow-wrap:anywhere">${cleaned}</body></html>`;
}