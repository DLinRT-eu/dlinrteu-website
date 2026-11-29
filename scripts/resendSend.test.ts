import { afterEach, describe, expect, test, spyOn } from "bun:test";
import { resendFetch } from "../supabase/functions/_shared/resend-send";

let fetchSpy: ReturnType<typeof spyOn> | undefined;
afterEach(() => fetchSpy?.mockRestore());

describe("linked Resend credential routing", () => {
  test("sends only through the gateway with both credential headers", async () => {
    let sentUrl = "";
    let sentHeaders = new Headers();
    fetchSpy = spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
      sentUrl = String(url);
      sentHeaders = new Headers(init?.headers);
      return new Response('{"id":"example"}', { status: 200 });
    });
    await resendFetch("/emails", { method: "POST" }, "connector-test", "gateway-test");
    expect(sentUrl).toBe("https://connector-gateway.lovable.dev/resend/emails");
    expect(sentHeaders.get("Authorization")).toBe("Bearer gateway-test");
    expect(sentHeaders.get("X-Connection-Api-Key")).toBe("connector-test");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  test("does not retry a rejected send on the provider's direct API", async () => {
    fetchSpy = spyOn(globalThis, "fetch").mockResolvedValue(new Response("rejected", { status: 401 }));
    const response = await resendFetch("/emails", {}, "connector-test", "gateway-test");
    expect(response.status).toBe(401);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  test("missing credentials block network requests", async () => {
    fetchSpy = spyOn(globalThis, "fetch");
    await expect(resendFetch("/emails", {}, "", "gateway-test")).rejects.toThrow("not configured");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});