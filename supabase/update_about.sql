-- Update about bio_paragraphs in Supabase site_content table
UPDATE public.site_content
SET
  value = jsonb_set(
    coalesce(value, '{}'::jsonb),
    '{bio_paragraphs}',
    '[
      "I am a Computer Science & Engineering student with a strong interest in software development, full-stack development, AI, and turning interesting ideas into useful products. I enjoy learning new things, experimenting, and challenge myself with things I'\''ve never built before.",
      "I'\''m committed to becoming a better developer every day, not just by learning new technologies but by applying them to real-world projects. I believe in consistency, taking ownership of my work, and never settling for what I already know. My goal is to build meaningful products, contribute to impactful teams, and eventually turn my own ideas into successful ventures."
    ]'::jsonb
  ),
  updated_at = now()
WHERE key = 'about';
