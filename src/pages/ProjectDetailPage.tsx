import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Sun,
  Moon,
  CheckCircle2,
} from 'lucide-react';
import { SiReact } from 'react-icons/si';
import { FaServer, FaDatabase, FaBrain, FaTools } from 'react-icons/fa';
import { resolveSkillIcon } from '../data/skillsData';
import { Reveal } from '../components/ui/Reveal';
import { ProjectMockup } from '../components/ui/ProjectMockup';
import { ProjectNavigation } from '../components/ui/ProjectNavigation';
import { ThemeMode, ThemeColors } from '../types/portfolio';
import { ACCENT } from '../constants/portfolioData';
import {
  getProjectDetail,
  getAdjacentProjects,
  ProjectDetail
} from '../data/projectDetailsData';
import { fetchProjectBySlug } from '../services/portfolioService';
import { useRealtimeTable } from '../hooks/useRealtimeTable';
import { sanitizeSafeUrl } from '../utils/security';

interface ProjectDetailPageProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  c: ThemeColors;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  theme,
  toggleTheme,
  c
}) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectDetail | undefined>(() =>
    slug ? getProjectDetail(slug) : undefined
  );

  const loadProject = useCallback(() => {
    if (!slug) return;
    fetchProjectBySlug(slug).then((cmsProject) => {
      if (cmsProject) {
        setProject((prev) => {
          if (!prev) {
            return {
              slug: cmsProject.slug,
              name: cmsProject.name,
              category: cmsProject.tags?.[0] || 'Web Application',
              status: (cmsProject.status as any) || 'Live',
              statusColor: (cmsProject.status || '').toLowerCase().includes('live') ? '#22D3B8' : '#7C5CFF',
              shortDescription: cmsProject.description || '',
              liveDemoUrl: cmsProject.demo_url,
              githubUrl: cmsProject.github_url || 'https://github.com/rupeshsaha',
              overview: {
                summary: cmsProject.full_description || cmsProject.description || '',
                purpose: cmsProject.tagline || '',
                intendedUsers: ['Developers', 'End users'],
              },
              problemStatement: {
                problem: cmsProject.problem || 'Legacy manual processes are inefficient and error-prone.',
                impact: cmsProject.impact || 'Streamlines operations and enhances accuracy significantly.',
              },
              keyFeatures: (cmsProject.features || []).map((f) => ({
                title: f.split(':')[0] || 'Feature',
                description: f.split(':')[1] || f,
              })),
              techStack: {
                frontend: cmsProject.tech_stack || [],
                backend: [],
                database: [],
                tools: [],
              },
              architecture: {
                summary: cmsProject.solution || '',
                components: [],
                dataFlow: [],
              },
              challenges: (cmsProject.challenges || []).map((c) => ({
                challenge: c.split('—')[0] || c,
                solution: c.split('—')[1] || 'Resolved with optimized architecture',
              })),
              futureImprovements: cmsProject.learnings || [],
            };
          }
          return {
            ...prev,
            name: cmsProject.name || prev.name,
            liveDemoUrl: cmsProject.demo_url || prev.liveDemoUrl,
            githubUrl: cmsProject.github_url || prev.githubUrl,
            shortDescription: cmsProject.description || prev.shortDescription,
            overview: {
              ...prev.overview,
              summary: cmsProject.full_description || prev.overview.summary,
              purpose: cmsProject.tagline || prev.overview.purpose,
            },
            problemStatement: {
              problem: cmsProject.problem || prev.problemStatement.problem,
              impact: cmsProject.impact || prev.problemStatement.impact,
            },
            architecture: {
              ...prev.architecture,
              summary: cmsProject.solution || prev.architecture.summary,
            },
          };
        });
      }
    });
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!slug) return;
    setProject(getProjectDetail(slug));
    loadProject();
  }, [slug, loadProject]);

  useRealtimeTable('projects', loadProject);

  // Handle invalid route by falling back gracefully
  if (!project) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
        style={{ background: c.bg, color: c.ink }}
      >
        <h1 className="text-3xl font-bold mb-3">Project Not Found</h1>
        <p className="text-sm mb-6" style={{ color: c.muted }}>
          The project you are looking for does not exist or has been relocated.
        </p>
        <Link
          to="/projects"
          className="px-5 py-2.5 rounded-full text-sm font-medium border"
          style={{ background: c.surface, borderColor: c.border, color: c.ink }}
        >
          ← Return to Projects
        </Link>
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const isDark = theme === 'dark';

  const renderTechBadge = (techName: string) => {
    const aliasMap: Record<string, string> = {
      react: 'React.js',
      'fastapi / flask': 'Python',
      'embedded c++ / arduino': 'C++',
      'sqlite / dataset store': 'SQL',
      'postgresql / supabase': 'PostgreSQL',
    };
    const lookup = aliasMap[techName.toLowerCase().trim()] || techName;
    const { icon: TechIcon, color } = resolveSkillIcon(lookup);
    return (
      <span
        key={techName}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          borderColor: c.border,
          color: c.ink,
        }}
      >
        <TechIcon size={13} style={{ color }} className="shrink-0" />
        <span>{techName}</span>
      </span>
    );
  };

  return (
    <div
      style={{
        background: c.bg,
        color: c.ink,
        fontFamily: 'Inter, sans-serif'
      }}
      className="min-h-screen antialiased flex flex-col justify-between selection:bg-[#22D3B8] selection:text-black"
    >
      {/* ── UNIVERSAL STICKY TOP NAVIGATION BAR WITH SLIDING PROJECT BAR ── */}
      <header
        className="sticky top-0 z-40 w-full px-5 sm:px-7 md:px-10 lg:px-12 py-3.5 sm:py-4 backdrop-blur-md transition-colors pointer-events-auto"
        style={{
          background: isDark ? 'rgba(11, 12, 14, 0.88)' : 'rgba(250, 250, 247, 0.88)',
          borderBottom: `1px solid ${c.border}`
        }}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            style={{ color: c.ink }}
            className="font-extrabold uppercase leading-none text-sm sm:text-base tracking-tight select-none hover:opacity-80 transition-opacity shrink-0"
          >
            rupesh
            <br />
            saha<span style={{ color: ACCENT }}>.</span>
          </Link>

          {/* Desktop Sliding Project Navigation inside Universal Navbar */}
          <div className="hidden lg:flex flex-1 justify-center min-w-0 px-2">
            <ProjectNavigation activeSlug={project.slug} c={c} />
          </div>

          {/* Controls: Back & Theme Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <button
              onClick={() => navigate(-1)}
              className="glass-btn group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 min-h-[40px]"
              style={{
                color: c.ink,
              }}
            >
              <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Back</span>
            </button>

            <button
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="glass-btn w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                color: c.ink
              }}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Horizontally Scrollable Project Navigation */}
        <div className="lg:hidden mt-3 flex justify-start">
          <ProjectNavigation activeSlug={project.slug} c={c} className="w-full" />
        </div>
      </header>

      {/* ── MAIN CONTENT CONTAINER ── */}
      <main className="flex-1 py-10 sm:py-16 md:py-20 px-5 sm:px-8 md:px-12 max-w-5xl mx-auto w-full space-y-16 sm:space-y-24">
        {/* ── SECTION 1: PROJECT HEADER ── */}
        <section>
          <Reveal>
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-mono mb-6" style={{ color: c.muted }}>
              <Link to="/" className="hover:underline hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/projects" className="hover:underline hover:text-white transition-colors">
                Projects
              </Link>
              <span>/</span>
              <span style={{ color: c.ink }} className="font-semibold">
                {project.name}
              </span>
            </nav>

            {/* Category & Status Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4">
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-medium"
                style={{ background: c.surface2, color: c.muted, border: `1px solid ${c.border}` }}
              >
                {project.category}
              </span>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
                  borderColor: `${project.statusColor}40`,
                  color: project.statusColor
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: project.statusColor }}
                />
                <span>{project.status}</span>
              </div>
            </div>

            {/* Title */}
            <h1
              className="font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight mb-4 sm:mb-6"
              style={{ color: c.ink }}
            >
              {project.name}
            </h1>

            {/* Short Description */}
            <p
              className="text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mb-8"
              style={{ color: c.muted }}
            >
              {project.shortDescription}
            </p>

            {/* Action Buttons: Live Demo & GitHub (Glassmorphism) */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {sanitizeSafeUrl(project.liveDemoUrl) && (
                <a
                  href={sanitizeSafeUrl(project.liveDemoUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-md border border-[#22D3B8]/50 shadow-[0_8px_28px_rgba(34,211,184,0.28),inset_0_1px_0_rgba(255,255,255,0.4)]"
                  style={{
                    background: 'rgba(34, 211, 184, 0.88)',
                    color: '#0B0C0E'
                  }}
                >
                  <span>Live Demo</span>
                  <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {sanitizeSafeUrl(project.githubUrl) && (
                <a
                  href={sanitizeSafeUrl(project.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn group inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    color: c.ink
                  }}
                >
                  <Github size={17} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </Reveal>
        </section>

        {/* ── SECTION 2: PROJECT PREVIEW ── */}
        <section>
          <Reveal>
            <div
              className="glass-surface w-full aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden p-2 sm:p-4 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(34,211,184,0.12)]"
            >
              <div className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden shadow-inner">
                <ProjectMockup projectName={project.name} />
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── SECTION 3: OVERVIEW ── */}
        <section className="space-y-6">
          <Reveal>
            <div className="border-b pb-4 mb-6" style={{ borderColor: c.border }}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: c.ink }}>
                01. Overview
              </h2>
            </div>

            <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: c.muted }}>
              {project.overview.summary}
            </p>

            <div className="glass-surface p-5 sm:p-7 rounded-2xl mb-6">
              <h3 className="text-base sm:text-lg font-semibold mb-2" style={{ color: c.ink }}>
                Core Purpose
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: c.muted }}>
                {project.overview.purpose}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-mono uppercase tracking-wider mb-3" style={{ color: c.muted }}>
                Intended Users
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.overview.intendedUsers.map((user, i) => (
                  <div
                    key={i}
                    className="glass-surface p-4 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm"
                    style={{ color: c.ink }}
                  >
                    <CheckCircle2 size={16} className="text-[#22D3B8] shrink-0 mt-0.5" />
                    <span>{user}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── SECTION 4: KEY FEATURES ── */}
        <section className="space-y-6">
          <Reveal>
            <div className="border-b pb-4 mb-6" style={{ borderColor: c.border }}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: c.ink }}>
                02. Key Features
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {project.keyFeatures.map((feat, i) => (
                <div
                  key={i}
                  className="glass-surface p-5 sm:p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3B8]/40 group"
                >
                  <div>
                    <div className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center font-mono text-xs font-bold bg-[#22D3B8]/10 text-[#22D3B8]">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-semibold text-base mb-2" style={{ color: c.ink }}>
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: c.muted }}>
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ── SECTION 5: TECHNOLOGY STACK ── */}
        <section className="space-y-6">
          <Reveal>
            <div className="border-b pb-4 mb-6" style={{ borderColor: c.border }}>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: c.ink }}>
                03. Technology Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Frontend */}
              <div className="glass-surface p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3 font-semibold text-sm" style={{ color: c.ink }}>
                  <SiReact size={16} style={{ color: '#61DAFB' }} />
                  <span>Frontend</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.frontend.map(renderTechBadge)}
                </div>
              </div>

              {/* Backend */}
              <div className="glass-surface p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3 font-semibold text-sm" style={{ color: c.ink }}>
                  <FaServer size={15} className="text-[#7C5CFF]" />
                  <span>Backend</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.backend.map(renderTechBadge)}
                </div>
              </div>

              {/* Database */}
              <div className="glass-surface p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3 font-semibold text-sm" style={{ color: c.ink }}>
                  <FaDatabase size={15} className="text-emerald-400" />
                  <span>Database</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.database.map(renderTechBadge)}
                </div>
              </div>

              {/* Tools & AI */}
              <div className="glass-surface p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3 font-semibold text-sm" style={{ color: c.ink }}>
                  {project.techStack.aiMl ? (
                    <FaBrain size={15} className="text-amber-400" />
                  ) : (
                    <FaTools size={15} className="text-sky-400" />
                  )}
                  <span>{project.techStack.aiMl ? 'AI / ML & Tools' : 'Tools & Infra'}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...project.techStack.tools, ...(project.techStack.aiMl || [])].map(renderTechBadge)}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── SECTION 6: PROJECT NAVIGATION ── */}
        <section className="pt-8 border-t" style={{ borderColor: c.border }}>
          <Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {/* Previous Project */}
              <Link
                to={`/projects/${prev.slug}`}
                className="glass-surface p-5 sm:p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border flex items-center justify-center transition-transform group-hover:-translate-x-1" style={{ borderColor: c.border }}>
                    <ArrowLeft size={16} style={{ color: c.ink }} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Previous Project</div>
                    <div className="font-bold text-base sm:text-lg" style={{ color: c.ink }}>
                      {prev.name}
                    </div>
                  </div>
                </div>
              </Link>

              {/* Next Project */}
              <Link
                to={`/projects/${next.slug}`}
                className="glass-surface p-5 sm:p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-between group text-right"
              >
                <div className="ml-auto flex items-center gap-3">
                  <div>
                    <div className="text-xs font-mono text-slate-400">Next Project</div>
                    <div className="font-bold text-base sm:text-lg" style={{ color: c.ink }}>
                      {next.name}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border flex items-center justify-center transition-transform group-hover:translate-x-1" style={{ borderColor: c.border }}>
                    <ArrowRight size={16} style={{ color: c.ink }} />
                  </div>
                </div>
              </Link>
            </div>

            <div className="flex justify-center pb-8">
              <Link
                to="/projects"
                className="glass-btn px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
                style={{ color: c.ink }}
              >
                ← Back to All Projects
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
};

