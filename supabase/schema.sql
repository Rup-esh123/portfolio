-- ==============================================================================
-- SUPABASE DATABASE SCHEMA & INITIAL MIGRATION
-- Project: Rupesh Saha Portfolio Admin CMS
-- ==============================================================================

-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";

-- 2. ADMIN USERS TABLE
-- Verified administrators authorized to manage portfolio content
create table if not exists admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin',
  created_at timestamptz default now()
);

-- 3. HELPER FUNCTION: Check if requesting user is an authorized admin
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.admin_users
    where id = auth.uid()
  );
end;
$$ language plpgsql security definer;

-- 4. PROJECTS TABLE
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  tagline text,
  description text,
  full_description text,
  problem text,
  solution text,
  impact text,
  status text not null default 'Live',
  tags text[] default '{}',
  features text[] default '{}',
  tech_stack text[] default '{}',
  metrics jsonb default '[]'::jsonb,
  challenges text[] default '{}',
  learnings text[] default '{}',
  demo_url text,
  github_url text,
  icon text default 'TrendingUp',
  icon_bg text default 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  border_color text default 'rgba(34, 211, 184, 0.2)',
  image_url text,
  display_order int default 0,
  published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 5. SKILLS TABLE
create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text default 'Technical',
  color text default '#22D3B8',
  icon text default 'Code',
  display_order int default 0,
  created_at timestamptz default now()
);

-- 6. ACHIEVEMENTS TABLE
create table if not exists achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text,
  date text,
  description text,
  badge_url text,
  certificate_url text,
  display_order int default 0,
  published boolean default true,
  created_at timestamptz default now()
);

-- 7. EXPERIENCE TABLE
create table if not exists experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  period text not null,
  location text,
  description text,
  achievements text[] default '{}',
  display_order int default 0,
  created_at timestamptz default now()
);

-- 8. EDUCATION TABLE
create table if not exists education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  period text not null,
  details text,
  display_order int default 0,
  created_at timestamptz default now()
);

-- 9. SITE CONTENT (Key-Value configuration for hero, about, footer, etc.)
create table if not exists site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- 10. SOCIAL LINKS
create table if not exists social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  icon text default 'Globe',
  display_order int default 0,
  created_at timestamptz default now()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS across all tables
alter table admin_users enable row level security;
alter table projects enable row level security;
alter table skills enable row level security;
alter table achievements enable row level security;
alter table experience enable row level security;
alter table education enable row level security;
alter table site_content enable row level security;
alter table social_links enable row level security;

-- ADMIN_USERS: Only authorized admins can see the admin list
create policy "Admins can view admin_users"
  on admin_users for select
  using (public.is_admin());

create policy "Admins can insert admin_users"
  on admin_users for insert
  with check (public.is_admin());

-- PROJECTS: Public can read published projects; Admins can read all & write
create policy "Public can view published projects"
  on projects for select
  using (published = true or public.is_admin());

create policy "Admins can insert projects"
  on projects for insert
  with check (public.is_admin());

create policy "Admins can update projects"
  on projects for update
  using (public.is_admin());

create policy "Admins can delete projects"
  on projects for delete
  using (public.is_admin());

-- SKILLS: Public read; Admin write
create policy "Public can view skills"
  on skills for select
  using (true);

create policy "Admins can manage skills"
  on skills for all
  using (public.is_admin())
  with check (public.is_admin());

-- ACHIEVEMENTS: Public can view published achievements; Admin write
create policy "Public can view achievements"
  on achievements for select
  using (published = true or public.is_admin());

create policy "Admins can manage achievements"
  on achievements for all
  using (public.is_admin())
  with check (public.is_admin());

-- EXPERIENCE: Public read; Admin write
create policy "Public can view experience"
  on experience for select
  using (true);

create policy "Admins can manage experience"
  on experience for all
  using (public.is_admin())
  with check (public.is_admin());

-- EDUCATION: Public read; Admin write
create policy "Public can view education"
  on education for select
  using (true);

create policy "Admins can manage education"
  on education for all
  using (public.is_admin())
  with check (public.is_admin());

-- SITE_CONTENT: Public read; Admin write
create policy "Public can view site content"
  on site_content for select
  using (true);

create policy "Admins can manage site content"
  on site_content for all
  using (public.is_admin())
  with check (public.is_admin());

-- SOCIAL_LINKS: Public read; Admin write
create policy "Public can view social links"
  on social_links for select
  using (true);

create policy "Admins can manage social links"
  on social_links for all
  using (public.is_admin())
  with check (public.is_admin());

-- ==============================================================================
-- STORAGE BUCKET: portfolio-media
-- ==============================================================================
-- Note: Create bucket 'portfolio-media' in Supabase Dashboard (Public: true)
-- Then apply these policies in SQL Editor:
/*
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public can view portfolio-media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Admins can upload portfolio-media"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-media' and public.is_admin());

create policy "Admins can update portfolio-media"
  on storage.objects for update
  using (bucket_id = 'portfolio-media' and public.is_admin());

create policy "Admins can delete portfolio-media"
  on storage.objects for delete
  using (bucket_id = 'portfolio-media' and public.is_admin());
*/

-- ==============================================================================
-- SEED DATA MIGRATION
-- ==============================================================================

-- PROJECTS
insert into projects (
  name, slug, tagline, description, full_description, problem, solution, impact,
  status, tags, features, tech_stack, metrics, challenges, learnings, demo_url,
  github_url, icon, icon_bg, border_color, display_order, published
) values
(
  'FinPilot AI',
  'finpilot-ai',
  'Real-time financial document intelligence and forecasting engine',
  'Autonomous AI agent providing real-time financial document intelligence and predictive forecasting.',
  'FinPilot AI is an autonomous, agentic financial document intelligence platform engineered for modern finance teams, portfolio managers, and risk analysts. It ingests thousands of pages of unstructured earnings calls, SEC filings (10-K, 10-Q), credit reports, and auditor notes, transforming them into high-fidelity structured financial data and predictive liquidity forecasts within seconds.',
  'Finance teams spend over 40% of their bandwidth manually extracting figures from disparate PDFs, reconciling mismatched spreadsheet records, and chasing auditor disclosures. This bottleneck slows down investment decisions and invites human error into risk assessments.',
  'We architected a hybrid Retrieval-Augmented Generation (RAG) system with dynamic tabular chunking, vector-symbolic reasoning, and streaming LLM analysis. FinPilot reads balance sheets with pixel-precise OCR, parses contextual footnotes, and runs Monte Carlo simulations on projected liquidity.',
  'Accelerated quarterly reporting cycles by 70%, reduced manual reconciliation errors by 98%, and processed over 150,000 document pages in enterprise pilot benchmarks.',
  'Live',
  array['AI / FinTech', 'TypeScript', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
  array['Multi-format PDF and spreadsheet tabular data parser', 'Hybrid semantic vector search with real-time citations', 'Predictive liquidity runway simulator using historical burn rates', 'Automated SEC filing comparison tool (10-K delta highlighter)', 'Zero-retention end-to-end encrypted financial document vault'],
  array['Next.js 14 (App Router)', 'TypeScript', 'Tailwind CSS', 'PostgreSQL (pgvector)', 'FastAPI / Python microservices', 'OpenAI & Anthropic LLMs', 'Vercel Serverless'],
  '[{"label": "Reconciliation Speed", "value": "70% Faster"}, {"label": "Data Accuracy", "value": "99.4%"}, {"label": "Documents Processed", "value": "150K+"}, {"label": "Latency per Query", "value": "< 1.2s"}]'::jsonb,
  array['Parsing multi-column financial statements with inconsistent table border layouts without losing column-header associations.', 'Minimizing hallucinations when generating numerical forecasts by enforcing strict constraint validation and deterministic formula verification layers.'],
  array['Agentic multi-step verification workflows significantly outperform single-shot prompt architectures for quantitative tasks.', 'Optimizing vector chunking specifically around financial reporting sections delivers drastically higher retrieval relevance than generic sliding windows.'],
  'https://finpilot-ai.demo',
  'https://github.com/rupeshsaha/finpilot-ai',
  'TrendingUp',
  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'rgba(16, 185, 129, 0.25)',
  1,
  true
),
(
  'Passport Sathi',
  'passport-sathi',
  'Smart passport assistance and tracking platform for citizens',
  'Citizen-first automated passport workflow platform with end-to-end appointment scheduling.',
  'Passport Sathi is a digital civic-tech platform designed to simplify the intricate process of passport issuance, renewal, and tracking for citizens. Built to replace fragmented portals and confusing guidelines, it provides an intuitive, step-by-step checklist, auto-validates document requirements according to official ministry checklists, and alerts users of open appointment slots in real-time.',
  'Obtaining and renewing passports often frustrates citizens due to ambiguous document specifications, sudden appointment slot openings that disappear within seconds, and fragmented status update systems across multiple departments.',
  'Passport Sathi eliminates ambiguity with an AI-assisted document pre-checker that verifies photograph dimensions and ID eligibility before submission, paired with an automated webhook-based appointment notifier and interactive application timeline tracker.',
  'Assisted over 12,000 citizens in securing timely appointment slots, reduced rejection rates due to non-compliant documents by 85%, and maintained a 4.9/5 citizen satisfaction rating.',
  'Live',
  array['CivicTech', 'React', 'Node.js', 'Tailwind CSS', 'MongoDB'],
  array['AI document compliance validator for photos, proofs, and affidavits', 'Real-time regional passport center slot tracker and instant SMS/Email alerts', 'Interactive stage-by-stage status tracker with estimated dispatch dates', 'Multilingual support in 4 regional languages for accessibility', 'Offline-friendly document preparation checklist generator'],
  array['React 18', 'Node.js / Express', 'MongoDB Atlas', 'Redis for slot polling cache', 'Tailwind CSS', 'AWS S3 (Encrypted Document Bucket)', 'Twilio API'],
  '[{"label": "Citizens Assisted", "value": "12,000+"}, {"label": "Doc Rejection Drop", "value": "85%"}, {"label": "Slot Alert Speed", "value": "< 500ms"}, {"label": "User Rating", "value": "4.9 / 5"}]'::jsonb,
  array['Handling high concurrency bursts when passport appointment slots open for limited regional windows.', 'Ensuring user data privacy and zero permanent storage of citizen identification credentials.'],
  array['Designing intuitive form flows for non-technical users demands extensive progressive disclosure principles.', 'Employing edge caching and Redis pub/sub dramatically lowers notification latency during traffic spikes.'],
  'https://passportsathi.in',
  'https://github.com/rupeshsaha/passport-sathi',
  'Globe',
  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'rgba(59, 130, 246, 0.25)',
  2,
  true
),
(
  'docTalk',
  'doctalk',
  'Conversational intelligence platform for complex documentation',
  'AI-powered workspace turning dense technical documentation into conversational knowledge graphs.',
  'docTalk is a conversational knowledge retrieval platform that allows developers, researchers, and enterprises to talk to their entire codebase, API references, and architecture documentation. Going beyond simple keyword search, docTalk constructs a connected knowledge graph of repositories, cross-referencing function signatures, dependencies, and change histories to deliver accurate, context-aware answers.',
  'Developers spend an estimated 20% of their engineering week hunting down undocumented API nuances, outdated Confluence pages, or digging through thousands of lines of legacy code just to understand system behavior.',
  'docTalk parses Git repositories, OpenAPI specs, and Markdown documentation into an AST-aware vector knowledge base. Users can ask natural language questions and receive synthesised answers complete with syntax-highlighted code snippets, architecture diagrams, and direct line links.',
  'Decreased engineering onboarding time from 3 weeks to 4 days across pilot organizations and answered over 80,000 technical queries with 94% developer satisfaction.',
  'Live',
  array['Developer Tools', 'TypeScript', 'Next.js', 'Vector DB', 'OpenAI'],
  array['AST-aware repository indexing with support for TypeScript, Python, and Go', 'Interactive multi-turn conversational interface with inline code execution previews', 'Automatic generation of Mermaid.js architecture diagrams from text prompts', 'Deep GitHub PR and Commit history context awareness', 'Private enterprise deployment support with local Ollama models'],
  array['TypeScript', 'Next.js 14', 'Tailwind CSS', 'LangChain', 'ChromaDB / Pinecone', 'Monaco Code Editor', 'Docker'],
  '[{"label": "Queries Answered", "value": "80K+"}, {"label": "Onboarding Reduced", "value": "78%"}, {"label": "Code Repos Indexed", "value": "250+"}, {"label": "Satisfaction Rate", "value": "94%"}]'::jsonb,
  array['Parsing complex monorepos with cross-package internal dependencies without context overflow.', 'Maintaining low conversational latency while synthesizing multi-file codebase relationships in real time.'],
  array['Semantic AST chunking produces far superior code understanding compared to fixed-token splitting.', 'Streaming response generation with optimistic UI rendering provides an immediate perception of speed.'],
  'https://doctalk.app',
  'https://github.com/rupeshsaha/doctalk',
  'Plus',
  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'rgba(168, 85, 247, 0.25)',
  3,
  true
),
(
  'TrustRAG',
  'trustrag',
  'Verifiable, hallucination-resistant RAG framework for critical systems',
  'High-assurance retrieval-augmented generation framework featuring citation-grounded verification.',
  'TrustRAG is an open-source, production-grade retrieval framework engineered specifically for mission-critical enterprise AI deployments where hallucinations carry severe compliance and legal risks. It introduces mathematical attribution scoring, token-level citation grounding, and bi-directional consistency verification between model outputs and underlying source literature.',
  'Standard LLM retrieval-augmented setups frequently hallucinate facts or conflate contradictory document passages, rendering them unusable in legal, medical, and compliance workflows that require 100% auditability.',
  'TrustRAG introduces an adversarial verification pipeline: every generated statement is decomposed into atomic claims and cross-referenced against retrieved source passages using natural language inference (NLI) scoring. Unsubstantiated claims are automatically flagged, pruned, or re-queried.',
  'Achieved zero undetected hallucinations across 50,000 synthetic adversarial benchmark queries and earned over 1,200 GitHub stars within its first three months.',
  'In Progress',
  array['AI Safety', 'Python', 'PyTorch', 'Vector Search', 'FastAPI'],
  array['Atomic claim decomposition and Natural Language Inference (NLI) verification', 'Token-level attribution highlighting with interactive source provenance', 'Support for hybrid dense-sparse retrieval (BM25 + ColBERT)', 'Pluggable evaluation metrics compatible with RAGAS and TruLens', 'FastAPI microservice with lightweight sub-50ms verification overhead'],
  array['Python 3.11', 'PyTorch', 'Hugging Face Transformers', 'FastAPI', 'Qdrant Vector Database', 'React Dashboard (Admin UI)', 'Docker'],
  '[{"label": "Hallucination Catch", "value": "99.8%"}, {"label": "GitHub Stars", "value": "1.2K+"}, {"label": "Benchmark Runs", "value": "50K+"}, {"label": "Verification Overhead", "value": "< 45ms"}]'::jsonb,
  array['Balancing high-precision claim verification with latency requirements in real-time streaming applications.', 'Handling contradictory sources gracefully by presenting dual viewpoints instead of forcing consensus.'],
  array['Decomposing compound sentences into atomic propositional facts is the single most effective way to eliminate subtle hallucinations.', 'Dense embedding models must be paired with lexical sparse retrieval for numerical and legal domain robustness.'],
  'https://trustrag.dev',
  'https://github.com/rupeshsaha/trustrag',
  'Layers',
  'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'rgba(245, 158, 11, 0.25)',
  4,
  true
)
on conflict (slug) do nothing;

-- SKILLS
insert into skills (name, category, color, icon, display_order) values
('JavaScript', 'Language', '#F7DF1E', 'SiJavascript', 1),
('TypeScript', 'Language', '#3178C6', 'SiTypescript', 2),
('React', 'Frontend', '#61DAFB', 'SiReact', 3),
('Next.js', 'Frontend', '#FFFFFF', 'SiNextdotjs', 4),
('Node.js', 'Backend', '#5FA04E', 'SiNodedotjs', 5),
('Tailwind CSS', 'Frontend', '#06B6D4', 'SiTailwindcss', 6),
('MongoDB', 'Database', '#47A248', 'SiMongodb', 7),
('PostgreSQL', 'Database', '#4169E1', 'SiPostgresql', 8),
('Supabase', 'Backend', '#3ECF8E', 'SiSupabase', 9),
('Git', 'DevOps', '#F05032', 'SiGit', 10),
('Docker', 'DevOps', '#2496ED', 'SiDocker', 11),
('Figma', 'Design', '#F24E1E', 'SiFigma', 12)
on conflict do nothing;

-- ACHIEVEMENTS
insert into achievements (title, issuer, date, description, display_order, published) values
(
  'Smart India Hackathon Finalist',
  'Ministry of Education, Govt. of India',
  '2023',
  'Selected among top national teams for developing an automated civic resolution AI platform.',
  1,
  true
),
(
  'AWS Certified Solutions Architect',
  'Amazon Web Services',
  '2024',
  'Demonstrated mastery in architecting resilient, secure, and distributed cloud infrastructures.',
  2,
  true
),
(
  '1st Place - University AI Hackathon',
  'MAKAUT',
  '2023',
  'Built a low-latency LLM agent with autonomous reasoning for emergency document synthesis.',
  3,
  true
)
on conflict do nothing;

-- EXPERIENCE
insert into experience (company, role, period, location, description, achievements, display_order) values
(
  'Freelance / Independent',
  'Full Stack & AI Engineer',
  '2023 - Present',
  'Remote',
  'Building end-to-end full stack web platforms, conversational AI agents, and high-performance developer tooling.',
  array[
    'Architected and launched FinPilot AI and docTalk, serving hundreds of daily active queries.',
    'Optimized Next.js and React client rendering pipelines, driving sub-second Core Web Vitals.',
    'Collaborated with global founders to deliver production-ready MVPs with PostgreSQL and Supabase.'
  ],
  1
)
on conflict do nothing;

-- EDUCATION
insert into education (institution, degree, period, details, display_order) values
(
  'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
  'Bachelor of Technology in Computer Science & Engineering',
  '2021 - 2025',
  'Focused on Distributed Computing, Artificial Intelligence, Database Systems, and Cloud Architectures.',
  1
)
on conflict do nothing;

-- SITE CONTENT
insert into site_content (key, value) values
(
  'hero',
  '{
    "name": "Rupesh Saha",
    "badge": "AVAILABLE FOR WORK",
    "headline": "Turning ideas into digital solutions - always learing and evolving with technology.",
    "subheadline": "Full-stack developer specializing in React, Next.js, TypeScript, and Generative AI architectures.",
    "cta_primary_text": "Explore Projects",
    "cta_primary_url": "#projects",
    "cta_secondary_text": "Get In Touch",
    "cta_secondary_url": "#contact"
  }'::jsonb
),
(
  'about',
  '{
    "heading": "About Me",
    "bio_paragraphs": [
      "I am a passionate software engineer focused on building elegant, resilient web applications and intelligent developer tooling. With a deep foundation in modern TypeScript, React, and Python, I turn complex business challenges into smooth, human-centered digital experiences.",
      "My work spans full-stack engineering, distributed databases, and high-assurance generative AI systems. Whether architecting scalable backend APIs or crafting fluid 60fps user interfaces, I prioritize maintainability, security, and exceptional performance."
    ],
    "location": "Kolkata, India",
    "email": "rupeshsaha.dev@gmail.com",
    "resume_url": "/resume.pdf"
  }'::jsonb
),
(
  'contact',
  '{
    "heading": "Let''s Build Something Exceptional",
    "description": "Have an exciting project, an AI concept, or an engineering role you''d like to discuss? My inbox is always open.",
    "email": "rupeshsaha.dev@gmail.com",
    "availability": "Open to select full-time roles & high-impact contracts."
  }'::jsonb
),
(
  'footer',
  '{
    "copyright": "© Rupesh Saha. Crafted with precision and care.",
    "status": "All systems operational"
  }'::jsonb
)
on conflict (key) do update set value = excluded.value;

-- SOCIAL LINKS
insert into social_links (platform, url, icon, display_order) values
('GitHub', 'https://github.com/rupeshsaha', 'Github', 1),
('LinkedIn', 'https://linkedin.com/in/rupesh-saha', 'Linkedin', 2),
('Twitter', 'https://twitter.com/rupeshsaha_', 'Twitter', 3),
('Email', 'mailto:rupeshsaha.dev@gmail.com', 'Mail', 4)
on conflict do nothing;

