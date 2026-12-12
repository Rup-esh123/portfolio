-- ==============================================================================
-- INSERT DHRUVA PROJECT INTO SUPABASE DATABASE
-- ==============================================================================
-- Run this in your Supabase SQL Editor: Dashboard -> SQL Editor -> New Query

-- 1. Shift current display orders down so DHRUVA takes display_order = 1
UPDATE public.projects 
SET display_order = display_order + 1 
WHERE display_order >= 1 AND slug != 'dhruva';

-- 2. Insert or update DHRUVA
INSERT INTO public.projects (
  name,
  slug,
  tagline,
  description,
  full_description,
  problem,
  solution,
  impact,
  status,
  tags,
  features,
  tech_stack,
  metrics,
  challenges,
  learnings,
  demo_url,
  github_url,
  icon,
  icon_bg,
  border_color,
  display_order,
  published
) VALUES (
  'DHRUVA',
  'dhruva',
  'Polar Science Outreach & Knowledge Portal',
  'India''s Polar Science Outreach & Knowledge Portal exploring Arctic & Antarctic research, AI summaries, and interactive learning.',
  'DHRUVA is India''s dedicated Polar Science Outreach & Knowledge Portal. It bridges the gap between scientific expeditions in the Arctic, Antarctic, and Himalayas and the public, delivering peer-reviewed research, interactive learning modules, and an AI-powered conversational assistant (''Ask DHRUVA'').',
  'Decades of critical polar expedition data, glaciological discoveries, and climate research were locked away in static research papers and specialized repositories, making them inaccessible to students, educators, and the broader public.',
  'A high-performance modern Jamstack web architecture integrated with an AI knowledge pipeline and bilingual content layer.',
  'Democratizes polar research literacy, enhances awareness of global climate teleconnections, and inspires the next generation of polar scientists.',
  'Live',
  ARRAY['Polar Science & AI Knowledge Portal', 'React', 'TypeScript', 'Node.js', 'AI / RAG'],
  ARRAY[
    'Explore Research by Theme: Structured taxonomy categorizing polar expeditions, oceanographic studies, and atmospheric science.',
    'Ask DHRUVA (AI Companion): Conversational AI interface converting dense research into verified plain-language summaries.',
    'Interactive Learning & Media: Multimedia expedition galleries and educational modules.',
    'Bilingual Outreach: Fully localized in English & Hindi.',
    'Researcher Dashboard: Submission portal for polar scientists.'
  ],
  ARRAY['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'RAG / Vector Embeddings'],
  ARRAY['Arctic & Antarctic Expeditions Cataloged', 'Bilingual Support (EN/HI)', 'Integrated AI Q&A Engine'],
  ARRAY['Heterogeneous polar dataset taxonomy — Solution: Thematic hierarchy with cross-referenced expedition tags.'],
  ARRAY['3D digital twin of polar stations', 'Real-time satellite sea-ice extent telemetry streaming'],
  'https://dhruva.gov.in',
  'https://github.com/rupeshsaha/dhruva-polar-science',
  'Compass',
  'bg-blue-600/20 text-blue-300 border-blue-500/30',
  'rgba(59, 130, 246, 0.4)',
  1,
  true
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  tagline = EXCLUDED.tagline,
  description = EXCLUDED.description,
  full_description = EXCLUDED.full_description,
  problem = EXCLUDED.problem,
  solution = EXCLUDED.solution,
  impact = EXCLUDED.impact,
  status = EXCLUDED.status,
  tags = EXCLUDED.tags,
  features = EXCLUDED.features,
  tech_stack = EXCLUDED.tech_stack,
  metrics = EXCLUDED.metrics,
  challenges = EXCLUDED.challenges,
  learnings = EXCLUDED.learnings,
  demo_url = EXCLUDED.demo_url,
  github_url = EXCLUDED.github_url,
  icon = EXCLUDED.icon,
  icon_bg = EXCLUDED.icon_bg,
  border_color = EXCLUDED.border_color,
  display_order = EXCLUDED.display_order,
  published = EXCLUDED.published,
  updated_at = now();

-- Verify
SELECT id, name, slug, status, display_order, published FROM public.projects ORDER BY display_order ASC;
