import { describe, expect, test } from "bun:test";
import { buildInboxSrcDoc } from "../src/utils/inboxHtml";

describe("received inbox HTML", () => {
  test("strips scripts, forms and interface-spoofing styles", () => {
    const doc = buildInboxSrcDoc('<style>body{display:none}</style><script>alert(1)</script><form><input></form><div id="admin" style="position:fixed" onclick="alert(1)">Hello</div>', false);
    expect(doc).not.toContain("<script");
    expect(doc).not.toContain("<form");
    expect(doc).not.toContain("position:fixed");
    expect(doc).not.toContain("onclick");
    expect(doc).toContain("Hello");
  });
  test("shows actual destinations instead of deceptive link captions", () => {
    const doc = buildInboxSrcDoc('<a href="https://evil.example/login">https://dlinrt.eu</a>', false);
    expect(doc).toContain('>https://evil.example/login</a>');
    expect(doc).not.toContain('>https://dlinrt.eu</a>');
    expect(doc).toContain('rel="noopener noreferrer"');
  });
  test("rejects unsafe schemes and credential-bearing links", () => {
    const doc = buildInboxSrcDoc('<a href="javascript:alert(1)">Click</a><a href="https://dlinrt.eu@evil.example">Click</a>', false);
    expect(doc).not.toContain("javascript:");
    expect(doc).not.toContain("dlinrt.eu@");
  });
  test("images stay blocked until explicitly enabled", () => {
    const email = '<p><strong>Readable</strong></p><img src="https://example.com/track" onerror="alert(1)">';
    expect(buildInboxSrcDoc(email, false)).not.toContain('<img');
    const loaded = buildInboxSrcDoc(email, true);
    expect(loaded).toContain('<img src="https://example.com/track"');
    expect(loaded).not.toContain('onerror');
    expect(loaded).toContain('<strong>Readable</strong>');
  });
});