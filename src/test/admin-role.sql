-- Integration regression test for the real admin-grant trigger.
-- Run after the migration in a privileged SQL session. All fixtures are temporary.
CREATE TEMP TABLE admin_grant_probe (
  id uuid,
  email text,
  email_confirmed_at timestamptz
) ON COMMIT DROP;
CREATE TRIGGER admin_grant_probe_trigger
AFTER INSERT ON admin_grant_probe
FOR EACH ROW EXECUTE FUNCTION public.grant_pharmacy_admin();

DO $$
DECLARE
  probe_id uuid := gen_random_uuid();
  candidate text;
  reached_role_insert boolean;
BEGIN
  -- A nonexistent Auth ID makes an attempted admin grant fail its FK.
  -- This proves the real trigger attempted a grant without changing any account.
  FOREACH candidate IN ARRAY ARRAY['farmaciacendal@gmail.com', 'arroyobusmaps@gmail.com'] LOOP
    reached_role_insert := false;
    BEGIN
      INSERT INTO admin_grant_probe VALUES (probe_id, candidate, now());
    EXCEPTION WHEN foreign_key_violation THEN
      reached_role_insert := true;
    END;
    IF NOT reached_role_insert THEN
      RAISE EXCEPTION 'Verified authorized email did not receive a role';
    END IF;
    -- Unverified ownership must never result in a grant.
    INSERT INTO admin_grant_probe VALUES (probe_id, candidate, null);
  END LOOP;
  -- An unrelated verified account must never receive an admin role.
  INSERT INTO admin_grant_probe VALUES (probe_id, 'unauthorized@example.org', now());
END;
$$;