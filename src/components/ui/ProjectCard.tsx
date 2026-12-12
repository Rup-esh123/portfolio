import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem, ThemeColors } from '../../types/portfolio';
import { Reveal } from './Reveal';
import { ProjectMockup } from './ProjectMockup';
import { getProjectSlug } from '../../data/projectDetailsData';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  c: ThemeColors;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project: p, c }) => {
  const slug = getProjectSlug(p.name);
  const techPills = (p.tech || []).slice(0, 5);

  return (
    <Reveal className="h-full">
      <Link
        to={`/projects/${slug}`}
        className="rs-card glass-surface group flex flex-col h-full rounded-2xl p-3 sm:p-3.5 transition-all duration-300 hover:border-[#22D3B8]/60 focus:outline-none"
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
    </Reveal>
  );
};
