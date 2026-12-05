CREATE OR REPLACE FUNCTION public.get_company_invitation_by_token(_token text)
 RETURNS TABLE(email text, company_id text, company_name text, first_name text, last_name text, rep_position text, message text, status text, expires_at timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT email, company_id, company_name, first_name, last_name, rep_position, message, status, expires_at
  FROM public.company_invitations
  WHERE token = _token
    AND status = 'pending'
    AND expires_at > now()
  LIMIT 1;
$function$;