const GATEWAY = "https://connector-gateway.lovable.dev/resend";

// RESEND_API_KEY belongs to the linked connector, not to Resend's public API.
export async function resendFetch(
  path: string,
  init: RequestInit,
  apiKey = Deno.env.get("RESEND_API_KEY"),
  gatewayKey = Deno.env.get("LOVABLE_API_KEY"),
): Promise<Response> {
  if (!apiKey || !gatewayKey) throw new Error("Email service credentials are not configured");
  if (!path.startsWith("/") || path.startsWith("//")) throw new Error("Invalid email service path");
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${gatewayKey}`);
  headers.set("X-Connection-Api-Key", apiKey);
  return fetch(`${GATEWAY}${path}`, { ...init, headers });
}

interface EmailResult {
  data: { id: string } | null;
  error: { message: string } | null;
}

export function createResendClient(apiKey?: string) {
  return {
    emails: {
      async send(payload: Record<string, unknown>): Promise<EmailResult> {
        const response = await resendFetch("/emails", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }, apiKey);
        const body: unknown = await response.json();
        const result = body && typeof body === "object" ? body as Record<string, unknown> : {};
        if (!response.ok) {
          const message = typeof result.message === "string" ? result.message : `Email provider returned ${response.status}`;
          return { data: null, error: { message } };
        }
        if (typeof result.id !== "string") return { data: null, error: { message: "Email provider did not return a message ID" } };
        return { data: { id: result.id }, error: null };
      },
    },
  };
}
