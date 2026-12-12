import React from 'react';
import { Github, Linkedin, Mail, BadgeCheck, MapPin, Clock, GraduationCap } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { ScrollTextHighlight } from '../ui/ScrollTextHighlight';
import { ThemeColors } from '../../types/portfolio';
import { ACCENT } from '../../constants/portfolioData';
import { useSiteImages } from '../../hooks/useSiteImages';
import { useSiteContent } from '../../hooks/useSiteContent';

const DEFAULT_ABOUT = {
  heading: 'About Me',
  bio_paragraphs: [
    "I am a Computer Science & Engineering student passionate about full-stack development, AI, and building meaningful digital products. I enjoy exploring new technologies, solving problems, and turning ideas into practical solutions. Always eager to learn, collaborate, and take on new challenges.",
  ],
  location: 'India',
  email: 'rupeshsaha15@gmail.com',
};

interface AboutSectionProps {
  c: ThemeColors;
  clockText: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ c, clockText }) => {
  const siteImages = useSiteImages();
  const aboutContent = useSiteContent('about', DEFAULT_ABOUT);
  return (
    <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
        {/* Left Column: Text & Bio */}
        <Reveal>
          <h2 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6" style={{ color: c.ink }}>
            {aboutContent.heading || 'About Me'}
          </h2>
          <p className="text-base sm:text-lg mb-1" style={{ color: c.muted }}>
            Hi, I am
          </p>
          <h3 className="font-bold text-2xl sm:text-3xl mb-5 sm:mb-6 flex items-center gap-2" style={{ color: c.ink }}>
            Rupesh Saha <BadgeCheck size={22} color={ACCENT} />
          </h3>

          {/* Progressive Scroll-Bold Highlight Paragraphs */}
          {(() => {
            const dbBio = aboutContent.bio_paragraphs;
            const isLegacySeed =
              !dbBio ||
              dbBio.length === 0 ||
              dbBio[0]?.includes('passionate software engineer focused on building elegant') ||
              dbBio[0]?.includes('aspiring Software Engineer who enjoys building');
            const paragraphs = isLegacySeed ? DEFAULT_ABOUT.bio_paragraphs : dbBio;
            return paragraphs.map((paragraph: string, idx: number) => (
              <ScrollTextHighlight
                key={idx}
                text={paragraph}
                className="leading-relaxed mb-5 text-base sm:text-lg"
                inkColor={c.ink}
                mutedColor={c.muted}
              />
            ));
          })()}

          {/* Social Icons with Smooth Hover Animations & Glassmorphism */}
          <div className="flex items-center gap-3 sm:gap-4 mb-5">
            <a
              href="https://github.com/Rup-esh123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="group rs-icon-btn glass-btn rounded-full text-[var(--ink)] hover:!border-[#22D3B8]/70 hover:!bg-[#22D3B8]/15 hover:!text-[#22D3B8] hover:!shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Github size={20} className="transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a
              href="https://www.linkedin.com/in/rupesh-saha-4a4362322"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="group rs-icon-btn glass-btn rounded-full text-[var(--ink)] hover:!border-[#22D3B8]/70 hover:!bg-[#22D3B8]/15 hover:!text-[#22D3B8] hover:!shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Linkedin size={20} className="transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a
              href={`mailto:${aboutContent.email || 'rupeshsaha15@gmail.com'}`}
              aria-label="Email"
              className="group rs-icon-btn glass-btn rounded-full text-[var(--ink)] hover:!border-[#22D3B8]/70 hover:!bg-[#22D3B8]/15 hover:!text-[#22D3B8] hover:!shadow-[0_8px_28px_rgba(34,211,184,0.22)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Mail size={20} className="transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono mb-5" style={{ color: 'rgb(84, 206, 182)' }}>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap size={14} /> Adamas University
            </span>
            <span>|</span>
            <span>2024–2028</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono" style={{ color: 'rgb(84, 206, 182)' }}>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {aboutContent.location || 'India'}
            </span>
            <span>|</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} /> {clockText}
            </span>
          </div>
        </Reveal>

        {/* Right Column: Responsive Portrait Card */}
        <Reveal className="flex justify-center md:justify-end">
          <div
            data-cursor-portrait
            className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[4/5] rounded-2xl overflow-hidden flex items-end justify-center group shadow-xl transition-all duration-300"
            style={{
              background: `linear-gradient(160deg, ${c.surface}, ${c.surface2})`,
              border: `1px solid ${c.border}`,
            }}
          >
            <img
              src={siteImages.about_portrait || "/profile_white.jpg"}
              alt="Rupesh Saha"
              width={723}
              height={1024}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

