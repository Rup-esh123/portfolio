import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Sun, Moon, Layers } from 'lucide-react';
import { SiReact } from 'react-icons/si';
import { Reveal } from '../components/ui/Reveal';
import { CategoryNavigation } from '../components/skills/CategoryNavigation';
import { TechnologyCard } from '../components/skills/TechnologyCard';
import { PreviousNextNavigation } from '../components/skills/PreviousNextNavigation';
import { useSkillCategories } from '../hooks/useSkillCategories';
import { ThemeMode, ThemeColors } from '../types/portfolio';
import { ACCENT } from '../constants/portfolioData';

interface SkillCategoryPageProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  c: ThemeColors;
}

export const SkillCategoryPage: React.FC<SkillCategoryPageProps> = ({
  theme,
  toggleTheme,
  c,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const categories = useSkillCategories();
  const category = slug ? categories.find((cat) => cat.slug === slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (category) {
      document.title = `${category.title} — Rupesh Saha`;
    }
  }, [slug, category]);

  if (!category) {
    return <Navigate to="/skills/programming-languages" replace />;
  }

  const currentIndex = Math.max(0, categories.findIndex((cat) => cat.slug === category.slug));
  const prev = categories[(currentIndex - 1 + categories.length) % categories.length];
  const next = categories[(currentIndex + 1) % categories.length];
  const CategoryIcon = category.icon;
  const isDark = theme === 'dark';

  // Even grid columns based on item count for balanced single/even rows
  const getGridColsClass = (count: number) => {
    if (count === 7) return 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7';
    if (count === 6) return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';
    if (count === 5 || count === 10) return 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5';
    return 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4';
  };

  return (
    <div
      style={{
        background: c.bg,
        color: c.ink,
        fontFamily: 'Inter, sans-serif',
      }}
      className="min-h-screen antialiased flex flex-col relative overflow-x-clip"
    >
      {/* Subtle Ambient Color Composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 overflow-hidden z-0"
      >
        <div
          className="absolute top-24 left-1/4 w-[420px] h-[420px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 184, 0.16), transparent 70%)' }}
        />
        <div
          className="absolute bottom-16 right-1/4 w-[380px] h-[380px] rounded-full blur-[130px] opacity-15"
          style={{ background: 'radial-gradient(circle, rgba(124, 92, 255, 0.14), transparent 70%)' }}
        />
      </div>

      {/* ── UNIVERSAL TOP HEADER BAR WITH INTEGRATED CATEGORY NAVBAR ── */}
      <header
        className="sticky top-0 z-40 w-full px-5 sm:px-7 md:px-10 lg:px-12 py-3.5 sm:py-4 backdrop-blur-md transition-colors pointer-events-auto"
        style={{
          background: isDark ? 'rgba(11, 12, 14, 0.88)' : 'rgba(250, 250, 247, 0.88)',
          borderBottom: `1px solid ${c.border}`,
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            style={{ color: c.ink }}
            className="font-extrabold uppercase leading-none text-sm sm:text-base tracking-tight select-none hover:opacity-80 transition-opacity shrink-0"
          >
            rupesh
            <br />
            saha<span style={{ color: ACCENT }}>.</span>
          </Link>

          {/* Desktop Category Navigation inside Universal Navbar */}
          <div className="hidden lg:flex flex-1 justify-center min-w-0 px-2">
            <CategoryNavigation activeSlug={category.slug} c={c} />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <Link
              to="/#skills"
              className="glass-btn group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 min-h-[40px]"
              style={{ color: c.ink }}
            >
              <ArrowLeft
                size={15}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              <span>Back</span>
            </Link>

            <button
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="glass-btn w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ color: c.ink }}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Horizontally Scrollable Category Navigation inside Universal Navbar */}
        <div className="lg:hidden mt-3 flex justify-start">
          <CategoryNavigation activeSlug={category.slug} c={c} className="w-full" />
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="relative z-10 flex-1 py-8 sm:py-12 md:py-16 px-5 sm:px-8 md:px-12 max-w-6xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* ── PAGE HEADING ── */}
        <Reveal>
          <div className="pb-6 border-b" style={{ borderColor: c.border }}>
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="glass-surface inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold"
                style={{ color: ACCENT }}
              >
                <CategoryIcon size={14} />
                <span>Category {category.number}</span>
              </span>

              <span
                className="glass-surface px-3 py-1 rounded-full text-xs font-mono"
                style={{ color: c.muted }}
              >
                {category.technologies.length} Technologies
              </span>
            </div>

            <h1
              className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-3"
              style={{ color: c.ink }}
            >
              {category.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg max-w-2xl" style={{ color: c.muted }}>
              {category.description}
            </p>
          </div>
        </Reveal>

        {/* ── TECHNOLOGY DISPLAY ── */}
        {category.subsections ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch" key={category.slug}>
            {category.subsections.map((sub, subIdx) => (
              <Reveal key={sub.title} className="h-full">
                <section className="glass-surface rounded-2xl sm:rounded-3xl p-5 sm:p-7 space-y-5 h-full flex flex-col">
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b"
                    style={{ borderColor: c.border }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0"
                        style={{
                          background: 'rgba(34, 211, 184, 0.08)',
                          borderColor: 'rgba(34, 211, 184, 0.25)',
                          color: ACCENT,
                        }}
                      >
                        {subIdx === 0 ? (
                          <SiReact size={17} style={{ color: '#61DAFB' }} />
                        ) : (
                          <Layers size={17} />
                        )}
                      </div>
                      <div>
                        <h2 className="font-bold text-lg sm:text-xl tracking-tight" style={{ color: c.ink }}>
                          {sub.title}
                        </h2>
                        <p className="text-xs sm:text-sm" style={{ color: c.muted }}>
                          {sub.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono shrink-0" style={{ color: ACCENT }}>
                      {sub.technologies.length} items
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
                    {sub.technologies.map((tech, idx) => (
                      <TechnologyCard key={tech.name} tech={tech} c={c} index={idx} />
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        ) : (
          <div
            key={category.slug}
            className={`grid ${getGridColsClass(category.technologies.length)} gap-3.5 sm:gap-4`}
          >
            {category.technologies.map((tech, idx) => (
              <TechnologyCard key={tech.name} tech={tech} c={c} index={idx} />
            ))}
          </div>
        )}

        {/* ── PREVIOUS / NEXT CATEGORY NAVIGATION ── */}
        <PreviousNextNavigation
          prev={prev}
          next={next}
          currentIndex={currentIndex}
          c={c}
        />
      </main>
    </div>
  );
};
