import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SKILL_CATEGORIES } from '../../data/skillsData';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';

interface CategoryNavigationProps {
  activeSlug: string;
  c: ThemeColors;
  className?: string;
}

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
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
      aria-label="Skill categories"
      className={`glass-surface rounded-full px-2 py-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full ${className}`}
    >
      {SKILL_CATEGORIES.map((cat) => {
        const isActive = cat.slug === activeSlug;
        return (
          <Link
            key={cat.slug}
            to={cat.route}
            data-active={isActive}
            className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-[11px] xl:text-xs font-medium transition-all duration-200 flex items-center gap-1.5 border"
            style={{
              background: isActive ? 'rgba(34, 211, 184, 0.14)' : 'transparent',
              borderColor: isActive ? 'rgba(34, 211, 184, 0.45)' : 'transparent',
              color: isActive ? ACCENT : c.muted,
            }}
          >
            <span className="font-mono text-[10px] opacity-75">{cat.number}</span>
            <span>{cat.shortTitle}</span>
          </Link>
        );
      })}
    </nav>
  );
};
