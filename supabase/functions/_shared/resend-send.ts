// Sends to Resend directly with RESEND_API_KEY; when that key is the linked
// connector's key (rejected by Resend), retries through the Lovable connector gateway.
const DIRECT = "https://api.resend.com";
const GATEWAY = "https://connector-gateway.lovable.dev/resend";

export async function resendFetch(path: string, init: RequestInit, apiKey: string | undefined): Promise<Response> {
  const key = apiKey ?? "";
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${key}`);
  const direct = await fetch(`${DIRECT}${path}`, { ...init, headers });
  if (direct.ok || ![400, 401, 403].includes(direct.status)) return direct;
  const directBody = await direct.clone().text();
  if (!/api key/i.test(directBody)) return direct;
  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  if (!lovableKey || !key) {
    console.error(`Resend direct ${direct.status}; gateway skipped (missing key)`);
    return direct;
  }
  await direct.body?.cancel();
  const gw = new Headers(init.headers);
  gw.set("Authorization", `Bearer ${lovableKey}`);
  gw.set("X-Connection-Api-Key", key);
  const viaGateway = await fetch(`${GATEWAY}${path}`, { ...init, headers: gw });
  if (!viaGateway.ok) {
    const body = await viaGateway.clone().text();
    console.error(`Resend direct ${direct.status}; gateway ${viaGateway.status}: ${body.slice(0, 300)}`);
  }
  return viaGateway;
}
