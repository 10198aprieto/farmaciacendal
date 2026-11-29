create type public.app_role as enum ('admin');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.grant_pharmacy_admin()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if lower(new.email) = 'farmaciacendal@gmail.com' and new.email_confirmed_at is not null then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_admin after insert or update of email_confirmed_at on auth.users
for each row execute function public.grant_pharmacy_admin();

create table public.site_settings (key text primary key, value jsonb not null, updated_at timestamptz not null default now());
create table public.services (id uuid primary key default gen_random_uuid(), icon text not null default 'heart', title text not null, description text not null default '', position int not null default 0, created_at timestamptz not null default now());
create table public.articles (id uuid primary key default gen_random_uuid(), slug text not null unique, category text not null default '', title text not null, excerpt text not null default '', body text not null default '', image_url text, published boolean not null default true, created_at timestamptz not null default now());
create table public.photos (id uuid primary key default gen_random_uuid(), url text not null, path text, caption text not null default '', position int not null default 0, created_at timestamptz not null default now());
create table public.notices (id uuid primary key default gen_random_uuid(), title text not null, body text not null default '', active boolean not null default true, created_at timestamptz not null default now());
create table public.contact_messages (id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 100), email text not null check (char_length(email) between 3 and 255), subject text not null check (char_length(subject) between 3 and 150), message text not null check (char_length(message) between 10 and 2000), created_at timestamptz not null default now());

grant select on public.site_settings, public.services, public.articles, public.photos, public.notices to anon, authenticated;
grant insert, update, delete on public.site_settings, public.services, public.articles, public.photos, public.notices to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;
grant all on public.site_settings, public.services, public.articles, public.photos, public.notices, public.contact_messages to service_role;

alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.articles enable row level security;
alter table public.photos enable row level security;
alter table public.notices enable row level security;
alter table public.contact_messages enable row level security;

create policy "Public read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "Public read services" on public.services for select to anon, authenticated using (true);
create policy "Read published articles" on public.articles for select to anon using (published);
create policy "Read articles signed in" on public.articles for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "Public read photos" on public.photos for select to anon, authenticated using (true);
create policy "Read active notices" on public.notices for select to anon using (active);
create policy "Read notices signed in" on public.notices for select to authenticated using (active or (select public.has_role((select auth.uid()), 'admin')));

create policy "Admin insert settings" on public.site_settings for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update settings" on public.site_settings for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert services" on public.services for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update services" on public.services for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete services" on public.services for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert articles" on public.articles for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update articles" on public.articles for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete articles" on public.articles for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert photos" on public.photos for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update photos" on public.photos for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete photos" on public.photos for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin insert notices" on public.notices for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin update notices" on public.notices for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete notices" on public.notices for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Anyone can send messages" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "Admin read messages" on public.contact_messages for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete messages" on public.contact_messages for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Admin read photo files" on storage.objects for select to authenticated using (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admin upload photo files" on storage.objects for insert to authenticated with check (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admin delete photo files" on storage.objects for delete to authenticated using (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));

insert into public.site_settings (key, value) values
('contact', '{"address":"Calle Carromajada, 9, La Flecha","city":"47195 Arroyo de la Encomienda (Valladolid)","phone":"983 40 93 35"}'),
('hours', '[{"day":"Lunes a viernes","time":"9:15 – 20:30"},{"day":"Sábado","time":"10:00 – 14:00"},{"day":"Domingo","time":"Cerrado"}]');

insert into public.services (icon, title, description, position) values
('heart','Atención farmacéutica personalizada','Te escuchamos y te acompañamos con un trato cercano y adaptado a ti.',1),
('pill','Dispensación de medicamentos','Dispensación con receta e indicaciones claras sobre su uso correcto.',2),
('chat','Consejo farmacéutico','Resolvemos tus dudas sobre tratamientos, síntomas leves y prevención.',3),
('sparkles','Dermocosmética','Asesoramiento para elegir el cuidado más adecuado para tu piel.',4),
('baby','Cuidado infantil','Productos y consejos para el bienestar de los más pequeños.',5),
('droplet','Higiene y cuidado personal','Una selección de productos para tu cuidado diario.',6),
('leaf','Salud y bienestar','Complementos y productos para cuidarte por dentro y por fuera.',7);

insert into public.articles (slug, category, title, excerpt, body) values
('proteccion-solar-todo-el-ano','Protección solar','Protección solar: no solo en verano','La radiación UV está presente todo el año. Te contamos cómo proteger tu piel cada día.', E'La radiación ultravioleta llega a nuestra piel incluso en días nublados y durante el invierno. Por eso, el fotoprotector es un gesto diario recomendable.\n\nElige un protector adecuado a tu tipo de piel y aplícalo en cantidad suficiente, renovándolo si pasas tiempo al aire libre.\n\nVen a la farmacia y te ayudamos a elegir la textura y el índice de protección que mejor te encajen.'),
('rutina-basica-cuidado-piel','Cuidado de la piel','Una rutina básica para cuidar tu piel','Limpieza, hidratación y protección: los tres pilares de una piel sana.', E'Una buena rutina no tiene por qué ser complicada. Limpiar, hidratar y proteger son los pasos esenciales.\n\nCada piel es diferente: lo importante es conocer sus necesidades y ser constante.\n\nSi tienes dudas sobre qué productos usar, consúltanos sin compromiso.'),
('habitos-saludables','Bienestar','Pequeños hábitos para sentirte mejor','Hidratación, descanso y movimiento: cambios sencillos con un gran impacto.', E'Beber agua a lo largo del día, dormir lo suficiente y moverte un poco cada día son hábitos que suman.\n\nUna alimentación variada, rica en frutas y verduras, es la mejor base para tu bienestar.\n\nEn la farmacia podemos orientarte si necesitas apoyo adicional.'),
('botiquin-infantil','Salud infantil','El botiquín básico para los peques','Qué tener a mano en casa para pequeños incidentes del día a día.', E'Un termómetro, suero fisiológico, gasas, antiséptico y tiritas son básicos en cualquier casa con niños.\n\nRevisa periódicamente las fechas de caducidad y guarda el botiquín fuera de su alcance.\n\nAnte cualquier duda sobre medicamentos infantiles, consulta siempre con tu pediatra o farmacéutico.'),
('higiene-de-manos','Higiene personal','La importancia de una buena higiene de manos','Un gesto sencillo que ayuda a prevenir muchas infecciones.', E'Lavarse las manos con agua y jabón durante al menos 20 segundos es una de las medidas de prevención más eficaces.\n\nCuando no tengas agua a mano, un gel hidroalcohólico es una buena alternativa.\n\nCuida también la hidratación de tus manos si te las lavas con frecuencia.'),
('prevencion-resfriados','Salud y prevención','Cómo prevenir resfriados en época de frío','Consejos prácticos para reforzar tus defensas y cuidarte en invierno.', E'Ventilar la casa, lavarse las manos y mantener una alimentación equilibrada ayuda a protegerte.\n\nSi notas síntomas, descansa e hidrátate bien.\n\nPásate por la farmacia y te aconsejaremos cómo aliviar los síntomas leves.');