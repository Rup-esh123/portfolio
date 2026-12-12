import React, { lazy, Suspense } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { ThemeColors } from '../../types/portfolio';
import { useSiteImages } from '../../hooks/useSiteImages';

const DinoGame = lazy(() => import('../ui/DinoGame').then((m) => ({ default: m.DinoGame })));

interface ContactSectionProps {
  c: ThemeColors;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const siteImages = useSiteImages();
  return (
    <section
      id="contact"
      className="relative pt-24 sm:pt-32 pb-6 sm:pb-8 px-5 sm:px-8 md:px-12 overflow-hidden w-full"
      style={{ background: '#020305', color: '#FFFFFF', borderTop: '1px solid #14161C' }}
    >
      {/* Background Hands Image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <img
          src={siteImages.contact_bg || "/footer_bg.png"}
          alt="Hands touching artwork"
          width={640}
          height={361}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-45 mix-blend-screen brightness-90"
        />
        {/* Soft edge gradients for seamless integration */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020305] via-transparent to-[#020305]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020305]/70 via-transparent to-[#020305]/70" />
      </div>

      {/* Dramatic Top-Down Light Ray Spotlight Beam (Constrained to prevent overflow) */}
      <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden max-w-full">
        {/* Main Light Ray Beam */}
        <div
          className="w-[90vw] max-w-[650px] h-[450px] sm:h-[550px] opacity-35"
          style={{
            background:
              'conic-gradient(from 150deg at 50% 0%, rgba(255, 255, 255, 0.4) 0deg, rgba(255, 255, 255, 0.12) 25deg, transparent 55deg, transparent 305deg, rgba(255, 255, 255, 0.12) 335deg, rgba(255, 255, 255, 0.4) 360deg)',
            filter: 'blur(30px)',
          }}
        />
        {/* Top Radial Glow Core */}
        <div
          className="absolute top-0 w-[80vw] max-w-[420px] h-[300px] sm:h-[350px] opacity-60"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 80%)',
            filter: 'blur(35px)',
          }}
        />
      </div>

      {/* Main Content */}
      <Reveal className="relative z-10 max-w-4xl mx-auto text-center px-2">
        {/* Classy Editorial Fountain-Pen Signature */}
        <div className="mb-6 sm:mb-8 select-none">
          <h2
            className="inline-block text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-normal tracking-normal leading-none -rotate-2 bg-gradient-to-b from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(255,255,255,0.12)] px-4 py-2"
            style={{ fontFamily: "'Pinyon Script', 'Great Vibes', cursive" }}
          >
            Rupesh Saha
          </h2>
        </div>

        {/* Single-Line Classy Headline */}
        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-9 sm:mb-12 tracking-tight sm:whitespace-nowrap mx-auto leading-snug drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] bg-gradient-to-b from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent">
          Let&apos;s build something extraordinary together.
        </p>

        {/* Highlighted Classy Glassmorphism Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="https://github.com/Rup-esh123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-full text-sm font-medium text-white bg-white/[0.08] backdrop-blur-md border border-white/25 shadow-[0_6px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-[#22D3B8]/70 hover:bg-[#22D3B8]/15 hover:text-[#22D3B8] hover:shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 min-h-[44px]"
          >
            <Github size={18} className="transition-transform duration-300 group-hover:scale-110" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/rupesh-saha-4a4362322"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-full text-sm font-medium text-white bg-white/[0.08] backdrop-blur-md border border-white/25 shadow-[0_6px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-[#22D3B8]/70 hover:bg-[#22D3B8]/15 hover:text-[#22D3B8] hover:shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 min-h-[44px]"
          >
            <Linkedin size={18} className="transition-transform duration-300 group-hover:scale-110" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:rupeshsaha15@gmail.com"
            aria-label="Email"
            className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-full text-sm font-medium text-white bg-white/[0.08] backdrop-blur-md border border-white/25 shadow-[0_6px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-[#22D3B8]/70 hover:bg-[#22D3B8]/15 hover:text-[#22D3B8] hover:shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 min-h-[44px]"
          >
            <Mail size={18} className="transition-transform duration-300 group-hover:scale-110" />
            <span>Email Me</span>
          </a>
        </div>
      </Reveal>

      {/* Interactive Chrome Dino Easter Egg (Full-Width Stretched) */}
      <Reveal className="relative z-10 w-full">
        <Suspense fallback={<div className="w-full h-[220px]" />}>
          <DinoGame />
        </Suspense>
      </Reveal>
    </section>
  );
};

