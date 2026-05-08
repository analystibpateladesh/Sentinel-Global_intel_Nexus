-- Fix function search_path (others already set)
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- Restrict bucket listing: drop broad public select policy and replace with read-by-path-only via signed URLs / direct path access still works since we can fetch files by URL through the storage REST endpoint when bucket is public. To prevent listing, remove the SELECT-all policy.
DROP POLICY IF EXISTS "evidence files public read" ON storage.objects;
-- Keep bucket public so direct file URLs work; no SELECT policy on storage.objects means LIST is denied to anon, but Supabase public buckets serve files via /object/public/ URLs without policy checks.