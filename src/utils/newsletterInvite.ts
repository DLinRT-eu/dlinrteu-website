import type { User } from '@supabase/supabase-js';

const PENDING_KEY = 'dlinrt_newsletter_invite_pending';

export function shouldSendNewsletterInvite(
  pendingEmail: string | null,
  user: Pick<User, 'email' | 'email_confirmed_at'> | null,
): boolean {
  if (!pendingEmail || !user?.email || !user.email_confirmed_at) return false;
  return pendingEmail.toLowerCase() === user.email.toLowerCase();
}

export function markNewsletterInvitePending(email: string): void {
  try {
    localStorage.setItem(PENDING_KEY, email.toLowerCase());
  } catch {
    // Storage unavailable: the invite is simply skipped.
  }
}

// Best-effort: runs once after the new account verifies its address and signs in.
export async function sendPendingNewsletterInvite(user: User): Promise<void> {
  let pendingEmail: string | null = null;
  try {
    pendingEmail = localStorage.getItem(PENDING_KEY);
  } catch {
    return;
  }
  if (!shouldSendNewsletterInvite(pendingEmail, user)) return;
  try {
    localStorage.removeItem(PENDING_KEY);
    const { supabase } = await import('@/integrations/supabase/client');
    await supabase.functions.invoke('send-newsletter-consent-invite', { body: {} });
  } catch (inviteErr) {
    console.warn('Newsletter consent invite failed (non-blocking):', inviteErr);
  }
}
