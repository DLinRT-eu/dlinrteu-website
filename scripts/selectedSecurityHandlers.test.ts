import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

interface QueryCall { table: string; operation: string; column?: string; value?: unknown }
interface TestUser { id: string; email: string; email_confirmed_at?: string }
function fixture(name: string, options: { user?: TestUser; existing?: object; criticalFailure?: boolean; confirmed?: boolean } = {}) {
  const calls: QueryCall[] = [];
  const logs: unknown[][] = [];
  const sent: Record<string, unknown>[] = [];
  const sync: unknown[] = [];
  let captured: (req: Request) => Promise<Response>;
  const client = {
    auth: { getUser: async () => ({ data: { user: options.user ?? null }, error: null }) },
    rpc: async () => ({ data: "hashed-id" }),
    from(table: string) {
      let query: Record<string, unknown>;
      query = new Proxy({}, {
        get(_target, operation: string) {
          if (operation === "then") return (resolve: (v: unknown) => void) => resolve({ data: [], error: null });
          return (...args: unknown[]) => {
            calls.push({ table, operation, column: typeof args[0] === "string" ? args[0] : undefined, value: args[1] ?? args[0] });
            if (operation === "maybeSingle") return Promise.resolve({ data: options.existing ?? null, error: null });
            if (operation === "insert" && options.criticalFailure) return Promise.reject(new Error("private@example.com"));
            return query;
          };
        },
      });
      return query;
    },
  };
  const source = readFileSync(`supabase/functions/${name}/index.ts`, "utf8").replace(/^import .*\n/gm, "");
  const js = new Bun.Transpiler({ loader: "ts" }).transformSync(source);
  const environment = { env: { get: (key: string) => key === "SUPABASE_URL" ? "https://test.invalid" : "test-only" }, serve: (fn: typeof captured) => { captured = fn; } };
  const execute = new Function("Deno", "serve", "createClient", "getCorsHeaders", "resendFetch", "isSuppressed", "logEmailSend", "createResubscribeToken", "verifyResubscribeToken", "getOrCreateAudienceId", "upsertContact", "console", "setTimeout", js);
  execute(environment, environment.serve, () => client, () => ({}), async (_path: string, init: RequestInit) => {
    sent.push(JSON.parse(String(init.body))); return new Response('{"id":"test-send"}');
  }, async () => false, async () => {}, async () => "signed-token", async () => options.confirmed ? { email: "owner@example.com", firstName: "Owner", lastName: "Test" } : null,
  async () => "audience", async (...args: unknown[]) => { sync.push(args); },
  { error: (...args: unknown[]) => logs.push(args), warn: (...args: unknown[]) => logs.push(args), log: () => {} }, (callback: () => void) => callback());
  const post = (body: unknown, authorized = false) => captured(new Request("https://test.invalid", {
    method: "POST", headers: { "Content-Type": "application/json", ...(authorized ? { Authorization: "Bearer test-token" } : {}) }, body: JSON.stringify(body),
  }));
  return { post, get: (url: string) => captured(new Request(url)), calls, logs, sent, sync };
}
const owner = { id: "00000000-0000-4000-8000-000000000001", email: "Owner_1%tag@example.com", email_confirmed_at: "2026-12-01" };

describe("selected private-export and diagnostics fixes", () => {
  test("exports email-keyed records using exact equality, never case folding or wildcards", async () => {
    const f = fixture("gdpr-data-export", { user: owner });
    expect((await f.post({}, true)).status).toBe(200);
    for (const table of ["email_send_log", "company_invitations", "reviewer_invitations"]) {
      expect(f.calls.filter(c => c.table === table && c.operation === "eq").map(c => c.value)).toContain(owner.email);
    }
    expect(f.calls.some(c => c.operation === "ilike")).toBe(false);
  });
  test("unverified mailboxes cannot export email-keyed records", async () => {
    const f = fixture("gdpr-data-export", { user: { id: owner.id, email: owner.email } });
    expect((await f.post({}, true)).status).toBe(403);
    expect(f.calls).toHaveLength(0);
  });
  test("critical reports never copy caller personal data to diagnostic logs", async () => {
    const f = fixture("track-security-event", { user: owner });
    expect((await f.post({ event_type: "malicious_payload", severity: "critical", client_fingerprint: "test", details: { email: "private@example.com" }, url: "https://example.com/private@example.com" }, true)).status).toBe(200);
    expect(f.calls.some(c => c.table === "security_events" && c.operation === "insert")).toBe(true);
    expect(JSON.stringify(f.logs)).not.toContain("private@example.com");
    expect(JSON.stringify(f.logs)).toContain("malicious_payload");
  });
  test("failed inserts do not leak personal data through exception diagnostics", async () => {
    const f = fixture("track-security-event", { user: owner, criticalFailure: true });
    expect((await f.post({ event_type: "malicious_payload", severity: "critical", client_fingerprint: "test", details: {} }, true)).status).toBe(500);
    expect(JSON.stringify(f.logs)).not.toContain("private@example.com");
  });
});

describe("newsletter mailbox confirmation", () => {
  test.each([undefined, { unsubscribed_at: "2026-12-01" }])("new and returning requests send confirmation without subscription writes", async existing => {
    const f = fixture("subscribe-newsletter", { existing });
    expect((await f.post({ firstName: "Owner", lastName: "Test", email: "Owner@Example.com", consentGiven: true })).status).toBe(200);
    expect(f.sent).toHaveLength(1);
    expect(f.sent[0].subject).toBe("Confirm your DLinRT newsletter subscription");
    expect(f.calls.some(c => ["insert", "update", "upsert"].includes(c.operation))).toBe(false);
    expect(f.sync).toHaveLength(0);
  });
  test("missing explicit consent cannot request confirmation", async () => {
    const f = fixture("subscribe-newsletter");
    expect((await f.post({ firstName: "Owner", lastName: "Test", email: "owner@example.com", consentGiven: "true" })).status).toBe(400);
    expect(f.sent).toHaveLength(0);
  });
  test("invalid confirmation cannot create subscription or sync an audience", async () => {
    const f = fixture("confirm-newsletter-resubscribe");
    expect(await (await f.get("https://test.invalid/?token=tampered")).text()).toContain("Link invalid or expired");
    expect(f.calls).toHaveLength(0);
    expect(f.sync).toHaveLength(0);
  });
  test("verified confirmation creates subscription and syncs the audience", async () => {
    const f = fixture("confirm-newsletter-resubscribe", { confirmed: true });
    expect(await (await f.get("https://test.invalid/?token=verified")).text()).toContain("Subscription confirmed");
    expect(f.calls.some(c => c.table === "newsletter_subscribers" && c.operation === "insert")).toBe(true);
    expect(f.sync).toHaveLength(1);
  });
});
