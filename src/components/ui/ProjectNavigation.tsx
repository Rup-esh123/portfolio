import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROJECT_SLUGS, PROJECT_DETAILS } from '../../data/projectDetailsData';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';

interface ProjectNavigationProps {
  activeSlug: string;
  c: ThemeColors;
  className?: string;
}

export const ProjectNavigation: React.FC<ProjectNavigationProps> = ({
  activeSlug,
  c,
  className = '',
}) => {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = navRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSlug]);

  return (
    <nav
      ref={navRef}
      aria-label="Portfolio projects"
      className={`glass-surface rounded-full px-2 py-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full ${className}`}
    >
      {PROJECT_SLUGS.map((slug, idx) => {
        const proj = PROJECT_DETAILS[slug];
        if (!proj) return null;
        const isActive = slug === activeSlug;
        const num = String(idx + 1).padStart(2, '0');
        const label = proj.name === 'Smart Plant Monitoring & Irrigation' ? 'Smart Plant IoT' : proj.name;

        return (
          <Link
            key={slug}
            to={`/projects/${slug}`}
            data-active={isActive}
            className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-[11px] xl:text-xs font-medium transition-all duration-200 flex items-center gap-1.5 border"
            style={{
              background: isActive ? 'rgba(34, 211, 184, 0.14)' : 'transparent',
              borderColor: isActive ? 'rgba(34, 211, 184, 0.45)' : 'transparent',
              color: isActive ? ACCENT : c.muted,
            }}
          >
            <span className="font-mono text-[10px] opacity-75">{num}</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
