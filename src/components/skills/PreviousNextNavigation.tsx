import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../../data/skillsData';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';

interface PreviousNextNavigationProps {
  prev: SkillCategory;
  next: SkillCategory;
  currentIndex: number;
  c: ThemeColors;
}

export const PreviousNextNavigation: React.FC<PreviousNextNavigationProps> = ({
  prev,
  next,
  currentIndex,
  c,
}) => {
  return (
    <div
      className="pt-8 sm:pt-10 border-t flex flex-col gap-6"
      style={{ borderColor: c.border }}
    >
      {/* Glassmorphism Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Previous Category Button */}
        <Link
          to={prev.route}
          className="glass-btn group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-95 min-h-[44px]"
          style={{ color: c.ink }}
        >
          <ChevronLeft
            size={16}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
            style={{ color: ACCENT }}
          />
          <div className="text-left">
            <span className="block text-[10px] font-mono uppercase tracking-wider" style={{ color: c.muted }}>
              Previous
            </span>
            <span className="font-semibold">{prev.title}</span>
          </div>
        </Link>

        {/* Center: Counter + Clickable Pagination Dots */}
        <div className="glass-surface px-4 py-2 rounded-full flex items-center gap-4 mx-auto sm:mx-0">
          <div className="flex items-center gap-1 text-xs font-mono font-medium" style={{ color: c.muted }}>
            <span style={{ color: ACCENT }} className="font-bold">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(SKILL_CATEGORIES.length).padStart(2, '0')}</span>
          </div>

          <div className="flex items-center gap-2">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const isActive = idx === currentIndex;
              return (
                <Link
                  key={cat.slug}
                  to={cat.route}
                  aria-label={`Go to ${cat.title}`}
                  title={cat.title}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    background: isActive ? ACCENT : c.border,
                    transform: isActive ? 'scale(1.2)' : 'scale(1)',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Next Category Button */}
        <Link
          to={next.route}
          className="glass-btn group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-95 min-h-[44px]"
          style={{ color: c.ink }}
        >
          <div className="text-right">
            <span className="block text-[10px] font-mono uppercase tracking-wider" style={{ color: c.muted }}>
              Next
            </span>
            <span className="font-semibold">{next.title}</span>
          </div>
          <ChevronRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            style={{ color: ACCENT }}
          />
        </Link>
      </div>
    </div>
  );
};
