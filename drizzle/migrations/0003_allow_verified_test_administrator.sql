CREATE OR REPLACE FUNCTION public.grant_pharmacy_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
begin
  if lower(new.email) in ('farmaciacendal@gmail.com', 'arroyobusmaps@gmail.com') and new.email_confirmed_at is not null then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end;
$$;
REVOKE EXECUTE ON FUNCTION public.grant_pharmacy_admin() FROM PUBLIC, anon, authenticated;
CREATE TEMP TABLE admin_grant_probe (id uuid, email text, email_confirmed_at timestamptz) ON COMMIT DROP;
CREATE TRIGGER admin_grant_probe_trigger AFTER INSERT ON admin_grant_probe FOR EACH ROW EXECUTE FUNCTION public.grant_pharmacy_admin();
DO $$
DECLARE
  probe_id uuid := gen_random_uuid();
  candidate text;
  reached_role_insert boolean;
BEGIN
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
    INSERT INTO admin_grant_probe VALUES (probe_id, candidate, null);
  END LOOP;
  INSERT INTO admin_grant_probe VALUES (probe_id, 'unauthorized@example.org', now());
END;
$$;