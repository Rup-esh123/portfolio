-- ==============================================================================
-- SUPABASE STORAGE BUCKET & HARDENED RLS POLICIES
-- Run in Supabase Dashboard -> SQL Editor
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760, -- 10 MB
  ARRAY[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can view portfolio-media" ON storage.objects;
CREATE POLICY "Public can view portfolio-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Admins can upload portfolio-media" ON storage.objects;
CREATE POLICY "Admins can upload portfolio-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update portfolio-media" ON storage.objects;
CREATE POLICY "Admins can update portfolio-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete portfolio-media" ON storage.objects;
CREATE POLICY "Admins can delete portfolio-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());
