CREATE OR REPLACE FUNCTION public.get_active_rounds_for_reviewer()
 RETURNS TABLE(id uuid, name text, round_number integer, status text, default_deadline date, has_assignments boolean, assignment_count bigint)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR (NOT has_role(auth.uid(), 'reviewer'::app_role)
     AND NOT has_role(auth.uid(), 'admin'::app_role)) THEN
    RAISE EXCEPTION 'Access denied';
  END IF;
  RETURN QUERY
  SELECT rr.id, rr.name, rr.round_number, rr.status, rr.default_deadline,
    EXISTS(SELECT 1 FROM public.product_reviews pr WHERE pr.review_round_id = rr.id AND pr.assigned_to = auth.uid()),
    (SELECT COUNT(*) FROM public.product_reviews pr WHERE pr.review_round_id = rr.id AND pr.assigned_to = auth.uid())
  FROM public.review_rounds rr
  WHERE rr.status = 'active'
    AND (has_role(auth.uid(), 'admin'::app_role)
      OR EXISTS(SELECT 1 FROM public.product_reviews pr WHERE pr.review_round_id = rr.id AND pr.assigned_to = auth.uid()))
  ORDER BY rr.round_number DESC;
END;
$function$;
REVOKE ALL ON FUNCTION public.get_active_rounds_for_reviewer() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_active_rounds_for_reviewer() TO authenticated, service_role;