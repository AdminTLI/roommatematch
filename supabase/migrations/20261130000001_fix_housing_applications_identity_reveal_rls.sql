-- [CRITICAL BUG FIX - PII/GDPR LEAK]
-- housing_applications UPDATE RLS missing WITH CHECK allows hosts to prematurely
-- reveal applicant identities via the authenticated Supabase client.
--
-- Attack scenario:
--   1. A host uses the browser's Supabase JS client to call:
--        supabase.from('housing_applications')
--          .update({ identity_revealed: true })
--          .eq('id', '<app_id>')
--      bypassing the app's accept/offer flow.
--   2. The old policy had no WITH CHECK, so PostgreSQL fell back to the USING
--      expression (listing_id in host's own listings), which the update satisfies.
--   3. The host then calls GET /api/host/applications and receives revealed_members
--      (first_name, last_name, university_email, avatar_url) for a student who was
--      supposed to stay anonymous until formally accepted.
--
-- Fix:
--   1. A BEFORE UPDATE trigger blocks any non-service-role session from flipping
--      identity_revealed false → true.  The only legitimate setter is the app-server
--      service-role client used in app/api/host/applications/[id]/route.ts.
--   2. The host UPDATE policy gains an explicit WITH CHECK so PostgreSQL no longer
--      implicitly reuses USING — making the access contract clear and auditable.

-- 1. Trigger function: prevent non-service-role sessions from revealing applicant identity.

CREATE OR REPLACE FUNCTION private.prevent_client_identity_reveal()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'pg_catalog', 'public', 'private', 'auth'
AS $$
DECLARE
  jwt_role text;
BEGIN
  -- Only fire when identity_revealed is flipping false → true.
  IF NEW.identity_revealed IS TRUE AND OLD.identity_revealed IS DISTINCT FROM TRUE THEN
    -- Prefer JWT claim role (PostgREST request context); fall back to auth.role().
    -- createAdminClient() uses the service-role JWT → role = 'service_role'.
    -- Direct authenticated browser clients → role = 'authenticated'.
    jwt_role := coalesce(
      auth.jwt() ->> 'role',
      current_setting('request.jwt.claim.role', true),
      auth.role()
    );

    IF jwt_role IS DISTINCT FROM 'service_role' THEN
      RAISE EXCEPTION 'housing_applications.identity_revealed may only be set by the application server'
        USING ERRCODE = 'insufficient_privilege',
              DETAIL  = 'Use the accept or send_offer action via the host API route.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- authenticated must EXECUTE so the trigger can fire and raise the explicit deny;
-- anon stays revoked. Matches other private.* trigger grants in this repo.
REVOKE ALL ON FUNCTION private.prevent_client_identity_reveal() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.prevent_client_identity_reveal() TO authenticated, service_role;

-- Fire only when identity_revealed column is part of the UPDATE set.
DROP TRIGGER IF EXISTS tg_prevent_client_identity_reveal ON public.housing_applications;
CREATE TRIGGER tg_prevent_client_identity_reveal
  BEFORE UPDATE OF identity_revealed ON public.housing_applications
  FOR EACH ROW
  EXECUTE FUNCTION private.prevent_client_identity_reveal();

-- 2. Harden the host UPDATE RLS policy with an explicit WITH CHECK so the access
--    contract is documented and not implicitly derived from USING.

DROP POLICY IF EXISTS "Hosts update applications for own listings" ON public.housing_applications;
CREATE POLICY "Hosts update applications for own listings" ON public.housing_applications
  FOR UPDATE TO authenticated
  USING (
    listing_id IN (
      SELECT hl.id FROM public.housing_listings hl
      JOIN public.host_profiles hp ON hp.id = hl.host_id
      WHERE hp.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    -- After the UPDATE the row must still belong to one of the host's listings.
    -- Combined with the trigger above, this closes all client-side mutation vectors
    -- that could expose applicant PII before the formal accept flow completes.
    listing_id IN (
      SELECT hl.id FROM public.housing_listings hl
      JOIN public.host_profiles hp ON hp.id = hl.host_id
      WHERE hp.user_id = (SELECT auth.uid())
    )
  );
