drop policy "Public read settings" on public.site_settings;
create policy "Public read settings" on public.site_settings for select to anon, authenticated
  using (key in ('contact', 'hours') or (select public.has_role((select auth.uid()), 'admin')));

drop policy "Anyone can send messages" on public.contact_messages;
create policy "Anyone can send messages" on public.contact_messages for insert to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 100
    and char_length(trim(subject)) between 3 and 150
    and char_length(trim(message)) between 10 and 2000
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 255
  );