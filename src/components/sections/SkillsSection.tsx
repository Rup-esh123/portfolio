import React from 'react';
import { Reveal } from '../ui/Reveal';
import { CategoryCard } from '../skills/CategoryCard';
import { useSkillCategories } from '../../hooks/useSkillCategories';
import { ThemeColors } from '../../types/portfolio';

interface SkillsSectionProps {
  c: ThemeColors;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ c }) => {
  const categories = useSkillCategories();

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* Subtle Ambient Color Composition for Glassmorphism */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-1/3 left-1/4 w-[420px] h-[420px] rounded-full blur-[120px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 184, 0.18), transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[380px] h-[380px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(124, 92, 255, 0.16), transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading & Subheading */}
        <Reveal className="mb-10 sm:mb-12">
          <h2
            className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-3 sm:mb-4"
            style={{ color: c.ink }}
          >
            Skills & Technologies
          </h2>
          <p className="text-sm sm:text-base max-w-2xl" style={{ color: c.muted }}>
            A collection of technologies, tools and concepts I work with.
          </p>
        </Reveal>

        {/* Six Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((category, idx) => (
            <Reveal key={category.slug} className="h-full">
              <CategoryCard category={category} c={c} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
