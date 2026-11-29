drop policy "Public read settings" on public.site_settings;
create policy "Public read settings" on public.site_settings for select to anon
  using (key in ('contact', 'hours'));
create policy "Signed in read settings" on public.site_settings for select to authenticated
  using (key in ('contact', 'hours') or (select public.has_role((select auth.uid()), 'admin')));