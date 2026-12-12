import React from 'react';
import { TechnologyItem } from '../../data/skillsData';
import { ThemeColors } from '../../types/portfolio';

interface TechnologyCardProps {
  tech: TechnologyItem;
  c: ThemeColors;
  index?: number;
}

export const TechnologyCard: React.FC<TechnologyCardProps> = ({ tech, c, index = 0 }) => {
  const Icon = tech.icon;

  return (
    <div
      className="glass-surface group rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 min-h-[82px] sm:min-h-[88px] transition-all duration-300 hover:-translate-y-1 hover:border-[#22D3B8]/50"
      style={{
        animation: 'fadeSlideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        animationDelay: `${index * 35}ms`,
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          borderColor: c.border,
        }}
      >
        <Icon size={18} style={{ color: tech.color }} />
      </div>

      <span
        className="text-xs font-medium leading-tight tracking-tight transition-colors group-hover:text-[#22D3B8] line-clamp-2"
        style={{ color: c.ink }}
      >
        {tech.name}
      </span>
    </div>
  );
};
