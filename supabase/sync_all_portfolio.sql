-- ==============================================================================
-- FULL PORTFOLIO SYNC & REALTIME ENABLEMENT SCRIPT
-- ==============================================================================
-- Run in Supabase Dashboard -> SQL Editor to sync all website data and enable
-- two-way Supabase Realtime updates across all tables.

-- 1. Enable Realtime Replication on portfolio tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
ALTER PUBLICATION supabase_realtime ADD TABLE public.skills;
ALTER PUBLICATION supabase_realtime ADD TABLE public.achievements;
ALTER PUBLICATION supabase_realtime ADD TABLE public.site_content;
ALTER PUBLICATION supabase_realtime ADD TABLE public.experience;
ALTER PUBLICATION supabase_realtime ADD TABLE public.education;

-- 2. Sync Hero & About content
INSERT INTO public.site_content (key, value, updated_at)
VALUES
(
  'hero',
  '{
    "badge": "Available for opportunities",
    "headline": "Turning ideas into digital solutions — always learning and evolving with technology."
  }'::jsonb,
  now()
),
(
  'about',
  '{
    "heading": "About Me",
    "bio_paragraphs": [
      "I am a Computer Science & Engineering student with a strong interest in software development, full-stack development, AI, and turning interesting ideas into useful products. I enjoy learning new things, experimenting, and challenge myself with things I'\''ve never built before.",
      "I'\''m committed to becoming a better developer every day, not just by learning new technologies but by applying them to real-world projects. I believe in consistency, taking ownership of my work, and never settling for what I already know. My goal is to build meaningful products, contribute to impactful teams, and eventually turn my own ideas into successful ventures."
    ],
    "location": "India",
    "email": "rupeshsaha15@gmail.com"
  }'::jsonb,
  now()
)
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

-- 3. Sync all 7 Projects
INSERT INTO public.projects (name, slug, description, status, tech_stack, display_order, published, updated_at)
VALUES
  ('DHRUVA', 'dhruva', 'A portal for polar research, knowledge repository, media and public outreach.', 'Live', ARRAY['React', 'Node.js', 'Supabase', 'RAG'], 1, true, now()),
  ('FinPilot AI', 'finpilot-ai', 'An AI-powered personal finance manager that analyses spending and suggests savings & investments.', 'Live', ARRAY['React', 'Node.js', 'AI/ML', 'Supabase'], 2, true, now()),
  ('Passport Sathi', 'passport-sathi', 'A passport automation system to streamline application, tracking and document management.', 'Live', ARRAY['React', 'Express', 'PostgreSQL', 'Supabase'], 3, true, now()),
  ('docTalk', 'doctalk', 'Online doctor consultation platform with appointments, video calls, e-prescriptions & tests.', 'In Progress', ARRAY['React', 'Node.js', 'PostgreSQL', 'Jitsi'], 4, true, now()),
  ('TrustRAG', 'trustrag', 'A RAG-based QA system that reduces LLM hallucination and improves answer reliability.', 'In Progress', ARRAY['Python', 'RAG', 'LLM', 'FAISS'], 5, true, now()),
  ('PlantGuard', 'plantguard', 'A CNN-based plant disease detection system that identifies and classifies plant diseases from leaf images.', 'Live', ARRAY['Python', 'TensorFlow', 'CNN', 'OpenCV'], 6, true, now()),
  ('Smart Plant Monitoring & Irrigation', 'smart-plant-monitoring', 'An IoT-based system that monitors soil moisture, temperature, and light, and automates plant irrigation.', 'Live', ARRAY['IoT', 'ESP32', 'DHT11', 'Relay', 'LCD'], 7, true, now())
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  status = EXCLUDED.status,
  tech_stack = EXCLUDED.tech_stack,
  display_order = EXCLUDED.display_order,
  published = EXCLUDED.published,
  updated_at = now();

-- 4. Sync 4 Achievements
DELETE FROM public.achievements;
INSERT INTO public.achievements (title, issuer, date, description, badge_url, display_order, published)
VALUES
  ('Smart India Hackathon 2026', 'SIH 2026 | Internal Hackathon Selection', 'Top 20 Teams', 'Selected among the Top 20 teams at the college-level internal hackathon for SIH 2026 with Team DHRUVA.', 'Top 20 Teams', 1, true),
  ('The Joy of Computing Using Python', 'NPTEL', 'Score: 91%', 'Achieved a Gold Certificate in the NPTEL course "The Joy of Computing Using Python".', 'Gold', 2, true),
  ('Generative AI Tools', 'NASSCOM', 'Gold', 'Earned a Gold Certificate from NASSCOM for successfully completing the Generative AI Tools certification.', 'Gold', 3, true),
  ('Programming in Java', 'NPTEL', 'Score: 82%', 'Achieved a Silver Certificate in the NPTEL course "Programming in Java".', 'Silver', 4, true);
