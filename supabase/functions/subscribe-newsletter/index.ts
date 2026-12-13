import { resendFetch } from "../_shared/resend-send.ts";
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { isSuppressed, logEmailSend } from "../_shared/email-delivery.ts";
// Resend shim — calls the HTTP API directly to avoid npm package resolution issues in Deno edge runtime
function createResend(apiKey: string | undefined) {
  return {
    emails: {
      async send(payload: Record<string, unknown>) {
        const res = await resendFetch("/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey ?? ""}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        const text = await res.text();
        let data: any = null;
        try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text }; }
        if (!res.ok) {
          const errMsg = (data && (data.message || data.error)) || `Resend HTTP ${res.status}`;
          throw new Error(typeof errMsg === "string" ? errMsg : JSON.stringify(errMsg));
        }
        return { data, error: null };
      },
    },
  };
}

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.108.2';
import { createResubscribeToken } from "../_shared/resubscribe-token.ts";

const resend = createResend(Deno.env.get("RESEND_API_KEY"));

// Allowed origins for security
const ALLOWED_ORIGINS = [
  "https://dlinrt.eu",
  "https://www.dlinrt.eu",
  "http://localhost:5173",
  "http://localhost:3000"
];

function getCorsHeaders(origin: string | null): HeadersInit {
  const allowedOrigin = origin && (ALLOWED_ORIGINS.includes(origin) || origin.endsWith('.lovable.app'))
    ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };
}

// Simple in-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Rate limiting configuration - standardized with other functions
const RATE_LIMIT_WINDOW = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 requests per 5 minutes per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const key = `newsletter:${ip}`;
  const current = rateLimitStore.get(key);

  if (!current || now > current.resetTime) {
    // Reset or create new entry
    rateLimitStore.set(key, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  // Increment count
  current.count++;
  rateLimitStore.set(key, current);
  return true;
}

interface NewsletterSubscriptionRequest {
  firstName: string;
  lastName: string;
  email: string;
  consentGiven: boolean;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("Newsletter subscription function called");
  
  const origin = req.headers.get("origin");
  const corsHeaders = getCorsHeaders(origin);

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { 
        status: 405, 
        headers: { "Content-Type": "application/json", ...corsHeaders } 
      }
    );
  }

  try {
    // Rate limiting check
    const clientIP = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    
    if (!checkRateLimit(clientIP)) {
      console.log(`Rate limit exceeded for IP: ${clientIP}`);
      return new Response(
        JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
        { 
          status: 429, 
          headers: { "Content-Type": "application/json", ...corsHeaders } 
        }
      );
    }

    const rawBody = await req.text();
    if (rawBody.length > 5000) {
      return new Response(
        JSON.stringify({ error: "Payload too large" }),
        { status: 413, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    let parsedBody: NewsletterSubscriptionRequest;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    const { firstName, lastName, email: submittedEmail, consentGiven } = parsedBody;
    const email = typeof submittedEmail === "string" ? submittedEmail.trim().toLowerCase() : "";
    const escapeHtml = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    const safeFirst = escapeHtml(firstName);

    console.log("Received newsletter subscription request");

    // Validate required fields and email format
    const isValidEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (typeof firstName !== "string" || typeof lastName !== "string" ||
        !firstName.trim() || !lastName.trim() || !isValidEmail || consentGiven !== true ||
        firstName.length > 100 || lastName.length > 100 || email.length > 255) {
      return new Response(
        JSON.stringify({ error: "All fields are required, consent must be given, and email must be valid" }),
        { 
          status: 400, 
          headers: { "Content-Type": "application/json", ...corsHeaders } 
        }
      );
    }

    // Initialize Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Check if email already exists
    const { data: existingSubscriber } = await supabase
      .from('newsletter_subscribers')
      .select('email, unsubscribed_at')
      .eq('email', email)
      .maybeSingle();

    const genericOk = () => new Response(
      JSON.stringify({ success: true, message: "Thank you. If this address can be subscribed, you will receive a confirmation email shortly." }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
    );
    if (existingSubscriber && !existingSubscriber.unsubscribed_at) return genericOk();
    if (await isSuppressed(supabase, email)) return genericOk();

    // Never create a subscriber or audience contact before mailbox confirmation.
    // The existing signed-link endpoint handles both new and returning subscribers.
    const token = await createResubscribeToken({
      email, firstName, lastName,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
    });
    const confirmUrl = `${Deno.env.get("SUPABASE_URL")}/functions/v1/confirm-newsletter-resubscribe?token=${token}`;
    const subject = "Confirm your DLinRT newsletter subscription";
    try {
      const response = await resend.emails.send({
        from: "DLinRT Newsletter <info@dlinrt.eu>",
        reply_to: "info@dlinrt.eu",
        to: [email], subject,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
          <h2>Confirm your subscription</h2>
          <p>Hello ${safeFirst},</p>
          <p>We received a request to subscribe this address to the DLinRT newsletter.
          You will only be added to our mailing list after you confirm.</p>
          <p><a href="${confirmUrl}">Confirm subscription</a></p>
          <p>This link expires in 7 days. If you did not request this, ignore this email;
          you will not be subscribed.</p></div>`,
      });
      await logEmailSend(supabase, {
        functionName: "subscribe-newsletter", recipient: email, subject,
        status: "sent", resendId: response.data?.id ?? null,
      });
    } catch {
      await logEmailSend(supabase, {
        functionName: "subscribe-newsletter", recipient: email, subject,
        status: "failed", error: "Confirmation email could not be sent",
      });
      throw new Error("Failed to send confirmation email");
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Thank you. If this address can be subscribed, you will receive a confirmation email shortly." 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in subscribe-newsletter function:", error);
    return new Response(
      JSON.stringify({ 
        error: "Failed to subscribe to newsletter"
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

// Pad POST responses to a uniform minimum duration so existing and new subscribers are indistinguishable by timing.
const MIN_RESPONSE_MS = 1500;
serve(async (req: Request) => {
  const started = Date.now();
  const res = await handler(req);
  if (req.method !== "POST") return res;
  const remaining = MIN_RESPONSE_MS - (Date.now() - started);
  if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));
  return res;
});
