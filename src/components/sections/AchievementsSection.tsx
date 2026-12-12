import React from 'react';
import { Reveal } from '../ui/Reveal';
import { AchievementCard } from '../achievements/AchievementCard';
import { useAchievements } from '../../hooks/useAchievements';
import { ThemeColors } from '../../types/portfolio';

interface AchievementsSectionProps {
  c: ThemeColors;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ c }) => {
  const achievements = useAchievements();

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 overflow-hidden"
      style={{ borderBottom: `1px solid ${c.border}` }}
    >
      {/* Subtle Ambient Color Composition matching Skills & Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[125px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 184, 0.16), transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header matching Projects & Skills */}
        <Reveal className="mb-10 sm:mb-12">
          <h2
            className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-3 sm:mb-4"
            style={{ color: c.ink }}
          >
            Achievements
          </h2>
          <p className="text-sm sm:text-base max-w-2xl" style={{ color: c.muted }}>
            Milestones, certifications and moments that mark my journey.
          </p>
        </Reveal>

        {/* Balanced 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {achievements.map((item, idx) => (
            <Reveal key={item.number} className="h-full">
              <AchievementCard item={item} c={c} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
