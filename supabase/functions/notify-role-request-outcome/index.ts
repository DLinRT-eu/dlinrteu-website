import { resendFetch } from "../_shared/resend-send.ts";
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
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

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.108.2";

const resend = createResend(Deno.env.get("RESEND_API_KEY"));

const ALLOWED_ORIGINS = [
  "https://dlinrt.eu",
  "https://www.dlinrt.eu",
  "http://localhost:5173",
  "http://localhost:3000"
];

function getCorsHeaders(origin: string | null): HeadersInit {
  const isAllowed = origin && (ALLOWED_ORIGINS.includes(origin) || origin.endsWith('.lovable.app'));
  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  };
}

interface NotificationRequest {
  requestId: string;
  userId: string;
  email: string;
  firstName: string;
  role: string;
  approved: boolean;
  rejectionReason?: string;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(['admin', 'reviewer', 'company']);

const escapeHtml = (s: string): string =>
  s.replace(/&/g, '&amp;')
   .replace(/</g, '&lt;')
   .replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;')
   .replace(/'/g, '&#39;');

function validatePayload(body: unknown):
  | { ok: true; data: NotificationRequest }
  | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request body' };
  const b = body as Record<string, unknown>;

  const requestId = typeof b.requestId === 'string' ? b.requestId.trim() : '';
  const userId = typeof b.userId === 'string' ? b.userId.trim() : '';
  const email = typeof b.email === 'string' ? b.email.trim() : '';
  const firstName = typeof b.firstName === 'string' ? b.firstName.trim() : '';
  const role = typeof b.role === 'string' ? b.role.trim().toLowerCase() : '';
  const approved = typeof b.approved === 'boolean' ? b.approved : null;
  const rejectionReason = typeof b.rejectionReason === 'string' ? b.rejectionReason.trim() : undefined;

  if (!UUID_RE.test(requestId)) return { ok: false, error: 'Invalid requestId' };
  if (!UUID_RE.test(userId)) return { ok: false, error: 'Invalid userId' };
  if (!EMAIL_RE.test(email) || email.length > 255) return { ok: false, error: 'Invalid email' };
  if (firstName.length === 0 || firstName.length > 100) return { ok: false, error: 'Invalid firstName (1-100 chars)' };
  if (!ALLOWED_ROLES.has(role)) return { ok: false, error: 'Invalid role' };
  if (approved === null) return { ok: false, error: 'approved must be boolean' };
  if (rejectionReason !== undefined && rejectionReason.length > 1000) {
    return { ok: false, error: 'rejectionReason exceeds 1000 chars' };
  }
  if (rejectionReason && /(https?:\/\/|www\.)/i.test(rejectionReason)) {
    return { ok: false, error: 'rejectionReason must not contain links' };
  }
  if (approved && rejectionReason) return { ok: false, error: 'rejectionReason only applies to rejections' };

  return { ok: true, data: { requestId, userId, email, firstName, role, approved, rejectionReason } };
}

const getRoleDescription = (role: string): string => {
  switch (role) {
    case 'admin': return 'Administrator access with full system management capabilities';
    case 'reviewer': return 'Reviewer access to evaluate and review product submissions';
    case 'company': return 'Company representative access to manage product certifications';
    default: return 'Access to additional platform features';
  }
};

const getRoleCapabilities = (role: string): string[] => {
  switch (role) {
    case 'admin': return ['Manage user accounts and roles', 'Assign review tasks to reviewers', 'Access security and analytics dashboards', 'Manage newsletter and communications'];
    case 'reviewer': return ['Review assigned products', 'Provide feedback on product submissions', 'Access reviewer dashboard', 'Manage your review workload'];
    case 'company': return ['Submit products for certification', 'Respond to reviewer feedback', 'Manage company product portfolio', 'Access certification status'];
    default: return ['Access platform features'];
  }
};

const handler = async (req: Request): Promise<Response> => {
  const origin = req.headers.get("origin");
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Verify service role key or admin user authorization
  const authHeader = req.headers.get("Authorization");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  
  const expectedBearer = `Bearer ${serviceRoleKey ?? ""}`;
  const isServiceRole = !!serviceRoleKey && authHeader === expectedBearer;
  
  if (!isServiceRole) {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ success: false, error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });
    
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    
    if (userError || !userData?.user) {
      return new Response(
        JSON.stringify({ success: false, error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    
    const adminClient = createClient(supabaseUrl, serviceRoleKey!);
    const { data: roles } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .eq("role", "admin");
    
    if (!roles || roles.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Admin access required" }),
        { status: 403, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
  }

  try {
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid JSON body' }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const parsed = validatePayload(rawBody);
    if (!parsed.ok) {
      return new Response(
        JSON.stringify({ success: false, error: parsed.error }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    const { requestId, userId, role, approved, rejectionReason } = parsed.data;

    // Escaped versions for safe HTML interpolation
    let firstName = parsed.data.firstName;
    const safeRejectionReason = rejectionReason ? escapeHtml(rejectionReason) : undefined;

    console.log(`Processing role request ${approved ? 'approval' : 'rejection'} for role:`, role);

    // Check notification preferences (registration_updates category)
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Outcome, role and recipient come from the stored, recently decided request,
    // never from the caller.
    const { data: request } = await supabase
      .from("role_requests")
      .select("user_id, requested_role, status, reviewed_at, updated_at")
      .eq("id", requestId)
      .maybeSingle();
    const decidedAt = request?.reviewed_at ?? request?.updated_at;
    const decidedRecently = !!decidedAt && Date.now() - new Date(decidedAt).getTime() < 60 * 60 * 1000;
    if (!request || request.user_id !== userId || request.requested_role !== role ||
        request.status !== (approved ? "approved" : "rejected") || !decidedRecently) {
      return new Response(
        JSON.stringify({ success: false, error: 'No matching recent decision for this request' }),
        { status: 409, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const { data: targetProfile } = await supabase
      .from("profiles")
      .select("email, first_name, notification_preferences")
      .eq("id", userId)
      .single();

    // The recipient is always the address stored on the profile, never a
    // caller-supplied address.
    const email = targetProfile?.email;
    if (targetProfile?.first_name) firstName = targetProfile.first_name;
    const safeFirstName = escapeHtml(firstName);
    if (!email) {
      return new Response(
        JSON.stringify({ success: false, error: 'Recipient profile not found' }),
        { status: 404, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }


    const prefs = (targetProfile?.notification_preferences as any) || {};
    const categoryPrefs = prefs?.categories?.registration_updates;
    if (categoryPrefs?.email === false) {
      console.log(`User ${userId} has disabled email for registration_updates, skipping`);
      return new Response(JSON.stringify({ 
        success: true, 
        skipped: true,
        reason: 'User has disabled email notifications for this category'
      }), { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    const siteUrl = "https://dlinrt.eu";
    const roleDisplay = role.charAt(0).toUpperCase() + role.slice(1);

    let subject: string;
    let htmlContent: string;

    if (approved) {
      const capabilities = getRoleCapabilities(role);
      subject = `DLinRT.eu - ${roleDisplay} Role Granted`;
      htmlContent = `
        <!DOCTYPE html>
        <html>
          <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Role Request Approved</h1>
            </div>
            <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb; border-top: none;">
              <p style="font-size: 16px; margin-top: 0;">Hello ${safeFirstName},</p>
              <p style="font-size: 16px;">Great news! Your request for the <strong style="color: #667eea;">${roleDisplay}</strong> role has been <strong style="color: #10b981;">approved</strong>.</p>
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 25px 0; border: 2px solid #667eea;">
                <h2 style="margin-top: 0; color: #667eea; font-size: 18px;">${roleDisplay} Role</h2>
                <p style="color: #6b7280; margin-bottom: 15px;">${getRoleDescription(role)}</p>
                <h3 style="color: #374151; font-size: 14px; margin-bottom: 10px;">You can now:</h3>
                <ul style="margin: 0; padding-left: 20px;">
                  ${capabilities.map(cap => `<li style="margin: 5px 0;">${cap}</li>`).join('')}
                </ul>
              </div>
              <div style="text-align: center; margin: 30px 0;">
                <a href="${siteUrl}/dashboard" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">Go to Dashboard</a>
              </div>
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
                <p style="margin: 5px 0;"><strong>Need help?</strong> Contact us at <a href="mailto:info@dlinrt.eu" style="color: #667eea;">info@dlinrt.eu</a></p>
                <p style="margin: 5px 0; color: #9ca3af;">This is an automated notification from DLinRT.eu.</p>
              </div>
            </div>
          </body>
        </html>
      `;
    } else {
      subject = `DLinRT.eu - ${roleDisplay} Role Request Update`;
      htmlContent = `
        <!DOCTYPE html>
        <html>
          <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Role Request Update</h1>
            </div>
            <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb; border-top: none;">
              <p style="font-size: 16px; margin-top: 0;">Hello ${safeFirstName},</p>
              <p style="font-size: 16px;">We have reviewed your request for the <strong>${roleDisplay}</strong> role on DLinRT.eu.</p>
              <div style="background: #fef2f2; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #fecaca;">
                <p style="margin: 0; color: #991b1b;">Unfortunately, your request was not approved at this time.${safeRejectionReason ? `<br><br><strong>Reason:</strong> ${safeRejectionReason}` : ''}</p>
              </div>
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #e5e7eb;">
                <h3 style="margin-top: 0; color: #374151; font-size: 16px;">What can you do?</h3>
                <ul style="margin: 10px 0; padding-left: 20px; color: #4b5563;">
                  <li style="margin: 8px 0;">Contact us if you have questions about this decision</li>
                  <li style="margin: 8px 0;">Provide additional information to support your request</li>
                  <li style="margin: 8px 0;">Submit a new request with updated justification</li>
                </ul>
              </div>
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
                <p style="margin: 5px 0;"><strong>Questions?</strong> Contact us at <a href="mailto:info@dlinrt.eu" style="color: #667eea;">info@dlinrt.eu</a></p>
                <p style="margin: 5px 0; color: #9ca3af;">This is an automated notification from DLinRT.eu.</p>
              </div>
            </div>
          </body>
        </html>
      `;
    }

    const emailResponse = await resend.emails.send({
      from: "DLinRT.eu <info@dlinrt.eu>",
      reply_to: "info@dlinrt.eu",
      to: [email],
      subject,
      html: htmlContent,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in notify-role-request-outcome function:", error);
    return new Response(
      JSON.stringify({ success: false, error: 'Internal server error' }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
