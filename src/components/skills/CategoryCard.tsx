import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SkillCategory } from '../../data/skillsData';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';

interface CategoryCardProps {
  category: SkillCategory;
  c: ThemeColors;
  index: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, c, index }) => {
  const CategoryIcon = category.icon;

  return (
    <Link
      to={category.route}
      className="glass-surface group rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-[#22D3B8]/50 focus:outline-none"
      style={{
        transitionDelay: `${index * 35}ms`,
      }}
    >
      <div>
        {/* Top Row: Category Icon Badge, Number & Navigation Arrow */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
              style={{
                background: 'rgba(34, 211, 184, 0.08)',
                borderColor: 'rgba(34, 211, 184, 0.25)',
                color: ACCENT,
              }}
            >
              <CategoryIcon size={19} />
            </div>
            <span
              className="text-xs font-mono tracking-widest font-medium"
              style={{ color: ACCENT }}
            >
              {category.number}
            </span>
          </div>

          <div
            className="w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 group-hover:border-[#22D3B8]/60 group-hover:text-[#22D3B8]"
            style={{
              borderColor: c.border,
              color: c.muted,
            }}
          >
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>

        {/* Title & Description */}
        <h3
          className="font-bold text-lg sm:text-xl tracking-tight mb-2 transition-colors group-hover:text-[#22D3B8]"
          style={{ color: c.ink }}
        >
          {category.title}
        </h3>
        <p
          className="text-xs sm:text-sm leading-relaxed mb-6"
          style={{ color: c.muted }}
        >
          {category.description}
        </p>
      </div>

      {/* Bottom Row: Preview Logos + Technology Count */}
      <div
        className="pt-4 border-t flex items-center justify-between gap-3"
        style={{ borderColor: c.border }}
      >
        <div className="flex items-center gap-2">
          {category.previewTechs.map((tech) => {
            const TechIcon = tech.icon;
            return (
              <div
                key={tech.name}
                title={tech.name}
                className="w-8 h-8 rounded-lg flex items-center justify-center border transition-transform duration-300 hover:scale-115 group-hover:translate-y-[-1px]"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  borderColor: c.border,
                }}
              >
                <TechIcon size={15} style={{ color: tech.color }} />
              </div>
            );
          })}
        </div>

        <span
          className="text-[11px] font-mono tracking-tight shrink-0"
          style={{ color: c.muted }}
        >
          {category.technologies.length} {category.technologies.length === 1 ? 'skill' : 'items'}
        </span>
      </div>
    </Link>
  );
};
