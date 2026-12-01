ALTER TABLE public.photos ADD COLUMN IF NOT EXISTS published boolean NOT NULL DEFAULT true;
DROP POLICY IF EXISTS "Public read photos" ON public.photos;
CREATE POLICY "Read published photos" ON public.photos FOR SELECT TO anon USING (published);
CREATE POLICY "Read photos signed in" ON public.photos FOR SELECT TO authenticated USING (published OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));