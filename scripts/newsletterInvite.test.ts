import { describe, expect, test, mock } from "bun:test";

mock.module("@/integrations/supabase/client", () => ({ supabase: {} }));
const { shouldSendNewsletterInvite } = await import("../src/utils/newsletterInvite");

describe("newsletter consent invite gating", () => {
  const verified = { email: "A@uni.eu", email_confirmed_at: "2026-12-21T00:00:00Z" };

  test("sent only for the verified account that declined at signup", () => {
    expect(shouldSendNewsletterInvite("a@uni.eu", verified)).toBe(true);
  });
  test("not sent before the address is verified", () => {
    expect(shouldSendNewsletterInvite("a@uni.eu", { email: "a@uni.eu", email_confirmed_at: undefined })).toBe(false);
  });
  test("not sent for another address or without a pending marker", () => {
    expect(shouldSendNewsletterInvite("b@uni.eu", verified)).toBe(false);
    expect(shouldSendNewsletterInvite(null, verified)).toBe(false);
  });
});
