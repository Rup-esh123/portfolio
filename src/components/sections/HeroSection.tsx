import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { ThemeMode } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';
import { useSiteImages } from '../../hooks/useSiteImages';
import { useSiteContent } from '../../hooks/useSiteContent';

const DEFAULT_HERO = {
  badge: 'Available for opportunities',
  headline: 'Turning ideas into digital solutions — always learning and evolving with technology.',
};

interface HeroSectionProps {
  theme: ThemeMode;
  toggleTheme: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const siteImages = useSiteImages();
  const heroContent = useSiteContent('hero', DEFAULT_HERO);

  const navLinks = [
    { label: 'ME', href: '#about', isExternal: false },
    { label: 'RESUME', href: '/resume', isExternal: true },
    { label: 'PROJECTS', href: '#work', isExternal: false },
    { label: 'GET IN TOUCH', href: '#contact', isExternal: false },
  ];

  // Close mobile menu on escape key or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <section
      id="home"
      style={{
        backgroundColor: '#FAFAF7',
        color: '#111214',
      }}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-start lg:justify-between"
    >
      {/* ── 1. TOP HEADER BAR ── */}
      <header className="relative z-40 w-full px-5 sm:px-7 md:px-10 lg:px-12 pt-5 sm:pt-6 md:pt-8 lg:pt-10 flex items-center justify-between pointer-events-auto">
        {/* Logo / Name */}
        <a
          href="#home"
          style={{ color: '#111214' }}
          className="font-extrabold uppercase leading-none text-lg sm:text-xl md:text-2xl tracking-tight select-none hover:opacity-80 transition-opacity"
        >
          rupesh
          <br />
          saha<span style={{ color: ACCENT }}>.</span>
        </a>

        {/* Top Right Controls: Mobile Hamburger + Theme Toggle (far right) */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Mobile / Tablet Hamburger Menu Toggle Button */}
          <button
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full border border-black/10 ring-1 ring-inset ring-white/80 flex items-center justify-center transition-all duration-300 bg-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_28px_rgba(17,18,20,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:bg-white/55 hover:border-[#22D3B8]/50 hover:shadow-[0_10px_30px_rgba(34,211,184,0.16),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 active:scale-95"
            style={{
              color: '#111214',
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Theme Toggle Button */}
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-black/10 ring-1 ring-inset ring-white/80 flex items-center justify-center transition-all duration-300 bg-white/35 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_28px_rgba(17,18,20,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:bg-white/55 hover:border-[#22D3B8]/50 hover:shadow-[0_10px_30px_rgba(34,211,184,0.16),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:scale-105 active:scale-95"
            style={{
              color: '#111214',
            }}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      {/* ── 2. HERO DESCRIPTION & BADGE (Absolutely top-left on mobile; Bottom-Left on >= 1024px) ── */}
      <div className="absolute z-30 top-[82px] sm:top-[94px] md:top-[110px] left-5 sm:left-7 md:left-10 max-w-[280px] sm:max-w-sm md:max-w-md pointer-events-auto lg:top-auto lg:bottom-8 lg:left-8 lg:max-w-[400px] xl:max-w-[480px]">
        <Reveal>
          {/* Availability Badge (Glassmorphism) */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/35 border border-black/10 ring-1 ring-inset ring-white/80 shadow-[0_8px_28px_rgba(17,18,20,0.07),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 hover:bg-white/50 hover:border-[#22D3B8]/40 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22D3B8] rs-pulse" />
            <span className="text-xs sm:text-sm font-mono font-medium tracking-tight text-neutral-900">
              {heroContent.badge || 'Available for opportunities'}
            </span>
          </div>

          {/* Hero Description */}
          <p
            className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl leading-snug"
            style={{ color: '#111214' }}
          >
            {!heroContent.headline ||
            heroContent.headline === 'Engineering Scalable Web Systems & Intelligent AI Products' ||
            heroContent.headline.toLowerCase().includes('turning ideas into digital solutions') ? (
              <>
                Turning ideas into <span style={{ color: ACCENT }}>digital solutions</span> — always learning and evolving with technology.
              </>
            ) : (
              heroContent.headline
            )}
          </p>
        </Reveal>
      </div>

      {/* ── 3. CENTRAL PROFILE PORTRAIT CUTOUT (Visually dominant, immediately below text on < 1024px; Center on >= 1024px) ── */}
      <div className="flex-1 flex items-end justify-center z-10 select-none pointer-events-none w-full mt-1 sm:mt-2 md:mt-3 lg:mt-0 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-20 relative">
        {/* Background "Developer" Brush Artwork Behind Portrait */}
        <img
          src="/developer_bg.png"
          alt=""
          aria-hidden="true"
          width={1024}
          height={436}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute left-1/2 top-[38%] sm:top-[36%] md:top-[34%] lg:top-[26%] -translate-x-1/2 -translate-y-1/2 w-[100vw] sm:w-[95vw] md:w-[88vw] lg:w-[70vw] xl:w-[68vw] max-w-[1400px] lg:max-w-[1160px] h-auto object-contain opacity-85 pointer-events-none select-none z-0"
        />

        <img
          src={siteImages.hero_portrait || "/profile_transparent.png"}
          alt="Rupesh Saha Portrait"
          data-cursor-portrait
          width={723}
          height={1024}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="relative z-10 h-[56vh] max-h-[500px] sm:h-[64vh] sm:max-h-[580px] md:h-[70vh] md:max-h-[660px] lg:h-[88vh] lg:max-h-[860px] w-auto object-contain object-bottom drop-shadow-2xl transition-transform duration-700 hover:scale-[1.02] pointer-events-auto"
        />
      </div>

      {/* ── 4. DESKTOP BOTTOM-RIGHT NAVIGATION (>= 1024px only) ── */}
      <div className="hidden lg:block lg:absolute lg:bottom-8 lg:sm:bottom-12 lg:right-8 lg:sm:right-12 lg:z-20 text-right pointer-events-auto">
        <Reveal>
          <nav className="flex flex-col items-end gap-1.5">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                style={{ color: '#111214' }}
                className="rs-navlink block font-extrabold uppercase text-4xl xl:text-5xl 2xl:text-6xl leading-tight hover:opacity-85 transition-transform"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>

      {/* ── 5. MOBILE / TABLET NAVIGATION DRAWER OVERLAY (< 1024px only) ── */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'rgba(17, 18, 20, 0.65)',
          backdropFilter: 'blur(8px)',
        }}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm shadow-2xl p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            backgroundColor: '#FAFAF7',
            color: '#111214',
            borderLeft: '2px solid #111214',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar inside Drawer (Clean header without 'Navigation' label) */}
          <div className="flex items-center justify-end pb-4 border-b border-neutral-200">
            <button
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links: ME, RESUME, PROJECTS, GET IN TOUCH */}
          <nav className="flex flex-col gap-4 py-6 flex-1 justify-center">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-3xl font-extrabold uppercase tracking-tight py-2.5 border-b border-neutral-200/60 hover:text-[#22D3B8] transition-colors"
                style={{ color: '#111214' }}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} className="opacity-50" />
              </a>
            ))}
          </nav>

          {/* Drawer Footer info */}
          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-mono text-neutral-500">
            <span>Rupesh Saha</span>
            <span className="text-[#22D3B8] font-bold">● Portfolio</span>
          </div>
        </div>
      </div>
    </section>
  );
};


