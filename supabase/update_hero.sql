-- Update hero headline in Supabase site_content table
UPDATE public.site_content
SET
  value = jsonb_set(
    coalesce(value, '{}'::jsonb),
    '{headline}',
    '"Turning ideas into digital solutions — always learning and evolving with technology."'::jsonb
  ),
  updated_at = now()
WHERE key = 'hero';
