import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaTrophy, FaAward, FaCertificate, FaMedal } from 'react-icons/fa';
import { AchievementEntry } from '../../data/achievementsData';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';
import { sanitizeSafeUrl } from '../../utils/security';

interface AchievementCardProps {
  item: AchievementEntry;
  c: ThemeColors;
  index: number;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ item, c, index }) => {
  const renderIcon = () => {
    switch (item.iconType) {
      case 'trophy':
        return <FaTrophy size={18} />;
      case 'award':
        return <FaAward size={19} />;
      case 'sparkles':
        return <FaCertificate size={18} />;
      case 'medal':
      default:
        return <FaMedal size={18} />;
    }
  };

  return (
    <div
      className="glass-surface group rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-[#22D3B8]/50"
      style={{
        animation: 'fadeSlideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        animationDelay: `${index * 80}ms`,
      }}
    >
      <div>
        {/* Top Row: Icon + Number on Left, Category Label on Right */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
              style={{
                background: 'rgba(34, 211, 184, 0.08)',
                borderColor: 'rgba(34, 211, 184, 0.25)',
                color: ACCENT,
              }}
            >
              {renderIcon()}
            </div>
            <span
              className="text-xs font-mono tracking-widest font-semibold"
              style={{ color: ACCENT }}
            >
              {item.number}
            </span>
          </div>

          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border shrink-0"
            style={{
              borderColor: c.border,
              background: 'rgba(255, 255, 255, 0.03)',
              color: c.muted,
            }}
          >
            {item.category}
          </span>
        </div>

        {/* Subtitle / Credential Tag */}
        <div
          className="text-xs font-mono tracking-tight mb-1.5"
          style={{ color: c.muted }}
        >
          {item.subtitle}
        </div>

        {/* Prominent Achievement Title */}
        <h3
          className="font-bold text-lg sm:text-xl tracking-tight mb-3 transition-colors group-hover:text-[#22D3B8]"
          style={{ color: c.ink }}
        >
          {item.title}
        </h3>

        {/* Achievement Statement */}
        <p
          className="text-xs sm:text-sm leading-relaxed mb-2"
          style={{ color: c.ink, opacity: 0.9 }}
        >
          {item.achievement}
        </p>

        {/* Optional Supporting Description */}
        {item.description && (
          <p
            className="text-xs leading-relaxed"
            style={{ color: c.muted }}
          >
            {item.description}
          </p>
        )}
      </div>

      {/* Bottom Metadata & Optional Certificate / Achievement Link */}
      <div
        className="pt-4 mt-6 border-t flex flex-wrap items-center justify-between gap-2.5"
        style={{ borderColor: c.border }}
      >
        <div className="flex flex-wrap items-center gap-2">
          {/* Highlight Pill */}
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border"
            style={{
              background: 'rgba(34, 211, 184, 0.1)',
              borderColor: 'rgba(34, 211, 184, 0.35)',
              color: ACCENT,
            }}
          >
            {item.highlight}
          </span>

          {/* Issuer Pill */}
          {item.issuer && (
            <span
              className="px-2.5 py-1 rounded-full text-[11px] font-mono border"
              style={{
                borderColor: c.border,
                color: c.muted,
              }}
            >
              {item.issuer}
            </span>
          )}

          {/* Score Pill */}
          {item.score && (
            <span
              className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border"
              style={{
                borderColor: c.border,
                color: c.ink,
              }}
            >
              Score: {item.score}
            </span>
          )}
        </div>

        {sanitizeSafeUrl(item.linkUrl) && (
          <a
            href={sanitizeSafeUrl(item.linkUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 hover:text-[#22D3B8]"
            style={{ color: c.ink }}
          >
            <span>{item.linkLabel}</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>
    </div>
  );
};
