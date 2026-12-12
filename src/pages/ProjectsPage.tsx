import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, Moon } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ThemeMode, ThemeColors, ProjectItem } from '../types/portfolio';
import { ALL_PROJECTS, ACCENT } from '../constants/portfolioData';
import { fetchPublishedProjects } from '../services/portfolioService';
import { useRealtimeTable } from '../hooks/useRealtimeTable';

interface ProjectsPageProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  c: ThemeColors;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ theme, toggleTheme, c }) => {
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(ALL_PROJECTS);

  const loadProjects = useCallback(() => {
    fetchPublishedProjects().then((items) => {
      if (items && items.length > 0) {
        setProjectsList(
          items.map((p, idx) => {
            const localMatch = ALL_PROJECTS.find((lp) => lp.name.toLowerCase() === p.name.toLowerCase());
            return {
              name: p.name,
              status: p.status || 'Live',
              statusColor: (p.status || '').toLowerCase().includes('live') ? '#22D3B8' : '#7C5CFF',
              gradient: ALL_PROJECTS[idx % ALL_PROJECTS.length]?.gradient || 'linear-gradient(135deg,#D9F4EC,#A8E4D0)',
              tech: (p.tech_stack && p.tech_stack.length > 0 ? p.tech_stack : p.tags) || localMatch?.tech || [],
              description: p.description || localMatch?.description,
              icon: (p.icon as any) || 'TrendingUp',
              iconBg: p.icon_bg,
              borderColor: p.border_color,
            };
          })
        );
      }
    });
  }, []);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
    loadProjects();
  }, [loadProjects]);

  useRealtimeTable('projects', loadProjects);

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        background: c.bg,
        color: c.ink,
        fontFamily: 'Inter, sans-serif',
      }}
      className="min-h-screen antialiased flex flex-col justify-between"
    >
      {/* Top Navigation Bar - Aligned exactly like the homepage header */}
      <header
        className="sticky top-0 z-40 w-full px-5 sm:px-7 md:px-10 lg:px-12 py-4 sm:py-5 md:py-6 backdrop-blur-md transition-colors flex items-center justify-between pointer-events-auto"
        style={{
          background: isDark ? 'rgba(11, 12, 14, 0.88)' : 'rgba(250, 250, 247, 0.88)',
          borderBottom: `1px solid ${c.border}`,
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{ color: c.ink }}
          className="font-extrabold uppercase leading-none text-sm sm:text-base tracking-tight select-none hover:opacity-80 transition-opacity"
        >
          rupesh
          <br />
          saha<span style={{ color: ACCENT }}>.</span>
        </Link>

        {/* Navigation Controls: Back Button & Theme Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link
            to="/"
            className="glass-btn group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 min-h-[40px]"
            style={{
              color: c.ink,
            }}
          >
            <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back</span>
          </Link>

          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="glass-btn w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              color: c.ink,
            }}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 py-12 sm:py-16 md:py-24 px-5 sm:px-8 md:px-12 max-w-6xl mx-auto w-full">
        {/* Page Header */}
        <Reveal className="mb-10 sm:mb-14">
          <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-3 sm:mb-4" style={{ color: c.ink }}>
            Projects
          </h1>
          <p className="max-w-lg text-sm sm:text-base md:text-lg" style={{ color: c.muted }}>
            A comprehensive collection of applications, developer tools, and projects I've built.
          </p>
        </Reveal>

        {/* Complete Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projectsList.map((p, idx) => (
            <ProjectCard key={p.name} project={p} index={idx} c={c} />
          ))}
        </div>
      </main>
    </div>
  );
};
