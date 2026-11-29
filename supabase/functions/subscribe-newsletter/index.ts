import { resendFetch } from "../_shared/resend-send.ts";
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { isSuppressed, logEmailSend, resendMessageId } from "../_shared/email-delivery.ts";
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
import { getOrCreateAudienceId, upsertContact } from "../_shared/resend-audience.ts";
import { createResubscribeToken } from "../_shared/resubscribe-token.ts";

const resend = createResend(Deno.env.get("RESEND_API_KEY"));

// Best-effort: push contact to the Resend audience. Never blocks signup.
async function syncContactToResend(email: string, firstName: string, lastName: string): Promise<void> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return;
  try {
    const audienceId = await getOrCreateAudienceId(apiKey);
    await upsertContact(apiKey, audienceId, {
      email: email.toLowerCase(),
      first_name: firstName,
      last_name: lastName,
      unsubscribed: false,
    });
  } catch (e) {
    console.warn("subscribe-newsletter: Resend audience sync failed", (e as Error).message);
  }
}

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
    const { firstName, lastName, email, consentGiven } = parsedBody;
    const escapeHtml = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    const safeFirst = escapeHtml(firstName);
    const safeLast = escapeHtml(lastName);
    const safeEmail = escapeHtml(email);

    console.log("Received newsletter subscription request");

    // Validate required fields and email format
    const isValidEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!firstName?.trim() || !lastName?.trim() || !isValidEmail || !consentGiven ||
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

    if (existingSubscriber) {
      if (!existingSubscriber.unsubscribed_at) {
        return new Response(
          JSON.stringify({ success: true, message: "Thank you. If this address can be subscribed, you will receive a confirmation email shortly." }),
          { 
            status: 200, 
            headers: { "Content-Type": "application/json", ...corsHeaders } 
          }
        );
      } else {
        // Previously unsubscribed: require email confirmation before reactivating,
        // so only the mailbox owner can undo an unsubscribe.
        const token = await createResubscribeToken({
          email: email.toLowerCase(),
          firstName,
          lastName,
          expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        const confirmUrl = `${Deno.env.get('SUPABASE_URL')}/functions/v1/confirm-newsletter-resubscribe?token=${token}`;

        try {
          await resend.emails.send({
            from: "DLinRT Newsletter <info@dlinrt.eu>",
            reply_to: "info@dlinrt.eu",
            to: [email],
            subject: "Confirm your DLinRT newsletter subscription",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
                  Confirm your subscription
                </h2>
                <p>Hello ${safeFirst},</p>
                <p>We received a request to re-subscribe this email address to the DLinRT newsletter. Because this address was previously unsubscribed, we need your confirmation before reactivating it.</p>
                <p style="text-align: center; margin: 30px 0;">
                  <a href="${confirmUrl}" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                    Confirm subscription
                  </a>
                </p>
                <p style="color: #666; font-size: 14px;">This link expires in 7 days. If you did not request this, you can simply ignore this email — your unsubscribe stays in effect.</p>
              </div>
            `,
          });
          await logEmailSend(supabase, {
            functionName: "subscribe-newsletter",
            recipient: email,
            subject: "Confirm your DLinRT newsletter subscription",
            status: "sent",
          });
        } catch (emailError) {
          console.error('Error sending resubscribe confirmation email:', emailError);
          await logEmailSend(supabase, {
            functionName: "subscribe-newsletter",
            recipient: email,
            subject: "Confirm your DLinRT newsletter subscription",
            status: "failed",
            error: emailError instanceof Error ? emailError.message : String(emailError),
          });
          throw new Error('Failed to send confirmation email');
        }

        return new Response(
          JSON.stringify({ success: true, message: "Thank you. If this address can be subscribed, you will receive a confirmation email shortly." }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }
    } else {
      // Insert new subscriber
      const { error: insertError } = await supabase
        .from('newsletter_subscribers')
        .insert({
          first_name: firstName,
          last_name: lastName,
          email: email,
          consent_given: consentGiven
        });

      if (insertError) {
        console.error('Error inserting subscriber:', insertError);
        throw new Error('Failed to subscribe to newsletter');
      }
    }

    // Push to Resend audience (best-effort, non-blocking)
    await syncContactToResend(email, firstName, lastName);

    // Skip mail to addresses that previously hard-bounced or complained
    if (await isSuppressed(supabase, email)) {
      await logEmailSend(supabase, {
        functionName: "subscribe-newsletter",
        recipient: email,
        subject: "Welcome to the DLinRT Newsletter!",
        status: "suppressed",
        error: "Recipient previously hard-bounced or complained",
      });
      return new Response(
        JSON.stringify({ success: true, message: "Thank you. If this address can be subscribed, you will receive a confirmation email shortly." }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Send welcome email to subscriber
    const welcomeEmailResponse = await resend.emails.send({
      from: "DLinRT Newsletter <info@dlinrt.eu>",
      reply_to: "info@dlinrt.eu",
      to: [email],
      subject: "Welcome to the DLinRT Newsletter!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            Welcome to DLinRT Newsletter, ${safeFirst}!
          </h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #374151; line-height: 1.6;">
              Thank you for subscribing to our newsletter! You'll now receive the latest updates about 
              deep learning solutions in radiotherapy, new product listings, and important announcements 
              from the DLinRT community.
            </p>
          </div>
          
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3 style="color: #374151; margin-top: 0;">What to expect:</h3>
            <ul style="color: #4b5563; line-height: 1.6;">
              <li>Monthly updates on new AI products and tools</li>
              <li>Industry news and research highlights</li>
              <li>Community announcements and events</li>
              <li>Expert insights from radiotherapy professionals</li>
            </ul>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 12px;">
            <p>This email was sent from DLinRT.eu</p>
            <p>Visit us at <a href="https://dlinrt.eu" style="color: #2563eb;">DLinRT.eu</a></p>
            <p style="margin-top: 15px;">
              <a href="https://dlinrt.eu/unsubscribe" style="color: #6b7280; text-decoration: underline;">Unsubscribe from this newsletter</a>
              &nbsp;|&nbsp;
              <a href="mailto:info@dlinrt.eu" style="color: #6b7280; text-decoration: underline;">Contact us</a>
            </p>
          </div>
        </div>
      `,
    });

    await logEmailSend(supabase, {
      functionName: "subscribe-newsletter",
      recipient: email,
      subject: "Welcome to the DLinRT Newsletter!",
      status: "sent",
      resendId: resendMessageId(welcomeEmailResponse),
    });

    // No per-signup admin notification: subscribers are visible in the admin
    // newsletter screen, and one email per signup floods the team inbox.
    console.log("Welcome email sent successfully");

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
