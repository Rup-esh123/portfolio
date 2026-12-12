import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { ProjectMockup } from '../ui/ProjectMockup';
import { getProjectSlug } from '../../data/projectDetailsData';
import { ProjectItem, ThemeColors } from '../../types/portfolio';
import { PROJECTS, ACCENT } from '../../constants/portfolioData';
import { fetchPublishedProjects } from '../../services/portfolioService';
import { useRealtimeTable } from '../../hooks/useRealtimeTable';

interface WorkSectionProps {
  c: ThemeColors;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ c }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(PROJECTS);

  // Drag-to-scroll state for desktop mouse interaction without breaking card Link clicks
  const isDragging = useRef(false);
  const hasDragged = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const loadProjects = useCallback(() => {
    fetchPublishedProjects().then((items) => {
      if (items && items.length > 0) {
        setProjectsList(
          items.map((p, idx) => {
            const localMatch = PROJECTS.find((lp) => lp.name.toLowerCase() === p.name.toLowerCase());
            return {
              name: p.name,
              status: p.status || 'Live',
              statusColor: (p.status || '').toLowerCase().includes('live') ? '#22D3B8' : '#7C5CFF',
              gradient: PROJECTS[idx % PROJECTS.length]?.gradient || 'linear-gradient(135deg,#D9F4EC,#A8E4D0)',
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

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useRealtimeTable('projects', loadProjects);

  const getStepSize = (track: HTMLDivElement): number => {
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    if (first && second) {
      return second.offsetLeft - first.offsetLeft;
    }
    return first ? first.offsetWidth : track.clientWidth;
  };

  const syncScrollState = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(track.scrollLeft < maxScroll - 4);

    if (maxScroll <= 0) {
      setActiveCard(0);
      return;
    }

    const progress = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
    const idx = Math.round(progress * (projectsList.length - 1));
    setActiveCard(idx);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, [projectsList.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepSize(track);
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(maxScroll, Math.max(0, track.scrollLeft + direction * step));
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll <= 0) return;

    const targetLeft = (idx / Math.max(1, projectsList.length - 1)) * maxScroll;
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - track.offsetLeft;
    scrollStart.current = track.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    const delta = x - startX.current;
    if (Math.abs(delta) > 6) {
      hasDragged.current = true;
    }
    if (hasDragged.current) {
      e.preventDefault();
      track.scrollLeft = scrollStart.current - delta * 1.2;
    }
  };

  const stopDragging = () => {
    isDragging.current = false;
    setTimeout(() => {
      hasDragged.current = false;
    }, 50);
  };

  return (
    <section
      id="work"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* Subtle Ambient Color Composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-1/4 right-1/4 w-[440px] h-[440px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 184, 0.16), transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ── HEADER: Title & Subtitle on Left, Arrow Controls on Right ── */}
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2
                className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 sm:mb-3"
                style={{ color: c.ink }}
              >
                Projects
              </h2>
              <p className="text-sm sm:text-base" style={{ color: c.muted }}>
                A selection of things I've built and worked on.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollByStep(-1)}
                disabled={!canScrollLeft}
                className="glass-btn w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:pointer-events-none"
                style={{ color: c.ink }}
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollByStep(1)}
                disabled={!canScrollRight}
                className="glass-btn w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-35 disabled:pointer-events-none"
                style={{ color: c.ink }}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* ── HORIZONTAL SCROLLABLE CARDS TRACK ── */}
        <div
          ref={trackRef}
          onScroll={syncScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="relative flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory select-none py-1.5"
          style={{
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {projectsList.map((p) => {
            const slug = getProjectSlug(p.name);
            const techPills = (p.tech || []).slice(0, 5);

            return (
              <Link
                key={p.name}
                to={`/projects/${slug}`}
                draggable={false}
                onClick={(e) => {
                  if (hasDragged.current) {
                    e.preventDefault();
                  }
                }}
                className="rs-card glass-surface group shrink-0 snap-start w-[85%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)] rounded-2xl p-3 sm:p-3.5 flex flex-col transition-all duration-300 hover:border-[#22D3B8]/60 focus:outline-none"
              >
                {/* Framed 4:3 Preview Image */}
                <div
                  className="aspect-[4/3] w-full rounded-xl overflow-hidden border"
                  style={{ borderColor: c.border }}
                >
                  <ProjectMockup projectName={p.name} flush />
                </div>

                {/* Bottom Card Info: Title, Description, Tech Stack Pills & Arrow */}
                <div className="pt-4 px-1.5 pb-1.5 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h3
                      className="font-bold text-lg sm:text-xl tracking-tight truncate transition-colors group-hover:text-[#22D3B8]"
                      style={{ color: c.ink }}
                    >
                      {p.name}
                    </h3>
                    {p.description && (
                      <p
                        className="text-xs sm:text-sm leading-relaxed line-clamp-2 mt-1.5"
                        style={{ color: c.muted }}
                      >
                        {p.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {techPills.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium border"
                          style={{
                            borderColor: 'rgba(34, 211, 184, 0.28)',
                            background: 'rgba(34, 211, 184, 0.06)',
                            color: c.ink,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#22D3B8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── PAGINATION DOTS ── */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {projectsList.map((p, idx) => (
            <button
              key={p.name}
              type="button"
              aria-label={`View ${p.name}`}
              onClick={() => scrollToCard(idx)}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                background: idx === activeCard ? ACCENT : c.border,
                transform: idx === activeCard ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          ))}
        </div>

        {/* ── VIEW ALL PROJECTS BUTTON ── */}
        <div className="mt-7 flex justify-center">
          <Reveal>
            <Link
              to="/projects"
              className="glass-btn group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 hover:text-[#22D3B8] min-h-[44px]"
              style={{
                color: c.ink,
              }}
            >
              <span>View All Projects</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
