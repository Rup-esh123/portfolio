import React from 'react';
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiC,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiFirebase,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiFigma,
  SiNumpy,
  SiPandas,
  SiVercel,
  SiScikitlearn,
} from 'react-icons/si';
import { FaJava, FaCode, FaDatabase, FaBrain, FaTools, FaCompass } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import {
  Database,
  Server,
  ShieldCheck,
  Plug,
  Sparkles,
  MessageSquareCode,
  Wand2,
  BarChart3,
  Workflow,
  LineChart,
  CheckCircle2,
  Lock,
  Scale,
  Cpu,
  BrainCircuit,
} from 'lucide-react';

export type SkillIconType = React.ComponentType<{
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
}>;

export interface TechnologyItem {
  name: string;
  color: string;
  icon: SkillIconType;
}

export interface SkillSubsection {
  title: string;
  subtitle: string;
  technologies: TechnologyItem[];
}

export interface SkillCategory {
  number: string;
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: SkillIconType;
  previewTechs: TechnologyItem[];
  technologies: TechnologyItem[];
  subsections?: SkillSubsection[];
}

// Custom minimal Canva SVG icon
const CanvaIcon: React.FC<{ size?: number | string; className?: string; style?: React.CSSProperties }> = ({
  size = 24,
  className = '',
  style,
}) =>
  React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      className,
      style,
      'aria-hidden': true,
    },
    React.createElement('circle', {
      cx: 12,
      cy: 12,
      r: 10,
      stroke: 'currentColor',
      strokeWidth: 1.8,
    }),
    React.createElement('path', {
      d: 'M15.2 9.2C14.4 8.4 13.4 8 12.2 8C9.8 8 8 9.8 8 12.2C8 14.5 9.7 16.2 12 16.2C13.5 16.2 14.7 15.5 15.4 14.4',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
    })
  );

const PROGRAMMING_LANGUAGES: TechnologyItem[] = [
  { name: 'Python', color: '#3776AB', icon: SiPython },
  { name: 'Java', color: '#E76F00', icon: FaJava },
  { name: 'JavaScript', color: '#F7DF1E', icon: SiJavascript },
  { name: 'TypeScript', color: '#3178C6', icon: SiTypescript },
  { name: 'C', color: '#6495ED', icon: SiC },
  { name: 'C++', color: '#00599C', icon: SiCplusplus },
  { name: 'SQL', color: '#22D3B8', icon: Database },
];

const FRONTEND_TECHS: TechnologyItem[] = [
  { name: 'React.js', color: '#61DAFB', icon: SiReact },
  { name: 'Next.js', color: '#E5E7EB', icon: SiNextdotjs },
  { name: 'Tailwind CSS', color: '#38BDF8', icon: SiTailwindcss },
  { name: 'Vite', color: '#646CFF', icon: SiVite },
  { name: 'HTML5', color: '#E34F26', icon: SiHtml5 },
  { name: 'CSS3', color: '#1572B6', icon: SiCss },
];

const BACKEND_TECHS: TechnologyItem[] = [
  { name: 'Node.js', color: '#5FA04E', icon: SiNodedotjs },
  { name: 'Express.js', color: '#9CA3AF', icon: SiExpress },
  { name: 'REST APIs', color: '#22D3B8', icon: Server },
  { name: 'JWT', color: '#D63AFF', icon: SiJsonwebtokens },
  { name: 'Authentication', color: '#34D399', icon: ShieldCheck },
  { name: 'API Integration', color: '#38BDF8', icon: Plug },
];

const DATABASE_CLOUD_TECHS: TechnologyItem[] = [
  { name: 'PostgreSQL', color: '#4169E1', icon: SiPostgresql },
  { name: 'MySQL', color: '#4479A1', icon: SiMysql },
  { name: 'MongoDB', color: '#47A248', icon: SiMongodb },
  { name: 'Supabase', color: '#3ECF8E', icon: SiSupabase },
  { name: 'Firebase', color: '#FFCA28', icon: SiFirebase },
  { name: 'pgvector', color: '#22D3B8', icon: Cpu },
];

const AI_ML_TECHS: TechnologyItem[] = [
  { name: 'Machine Learning', color: '#F7931E', icon: SiScikitlearn },
  { name: 'Natural Language Processing (NLP)', color: '#22D3B8', icon: MessageSquareCode },
  { name: 'Large Language Models (LLMs)', color: '#A78BFA', icon: BrainCircuit },
  { name: 'Synthetic Data Generation', color: '#38BDF8', icon: Sparkles },
  { name: 'Prompt Engineering', color: '#34D399', icon: Wand2 },
];

const TOOLS_PLATFORMS_TECHS: TechnologyItem[] = [
  { name: 'Git', color: '#F05032', icon: SiGit },
  { name: 'GitHub', color: '#E5E7EB', icon: SiGithub },
  { name: 'Docker', color: '#2496ED', icon: SiDocker },
  { name: 'Postman', color: '#FF6C37', icon: SiPostman },
  { name: 'Visual Studio Code', color: '#007ACC', icon: VscVscode },
  { name: 'Figma', color: '#F24E1E', icon: SiFigma },
  { name: 'Canva', color: '#00C4CC', icon: CanvaIcon },
  { name: 'NumPy', color: '#4DABCF', icon: SiNumpy },
  { name: 'Pandas', color: '#9F7AEA', icon: SiPandas },
  { name: 'Vercel', color: '#E5E7EB', icon: SiVercel },
];

const CORE_COMPETENCIES_TECHS: TechnologyItem[] = [
  { name: 'Statistics', color: '#22D3B8', icon: BarChart3 },
  { name: 'Data Processing', color: '#38BDF8', icon: Workflow },
  { name: 'Data Visualization', color: '#A78BFA', icon: LineChart },
  { name: 'Model Evaluation', color: '#34D399', icon: CheckCircle2 },
  { name: 'Differential Privacy', color: '#F59E0B', icon: Lock },
  { name: 'Responsible AI', color: '#22D3B8', icon: Scale },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    slug: 'programming-languages',
    route: '/skills/programming-languages',
    title: 'Programming Languages',
    shortTitle: 'Programming Languages',
    description: 'Languages I use to solve problems and build software.',
    icon: FaCode,
    previewTechs: [
      PROGRAMMING_LANGUAGES[0],
      PROGRAMMING_LANGUAGES[1],
      PROGRAMMING_LANGUAGES[2],
      PROGRAMMING_LANGUAGES[3],
    ],
    technologies: PROGRAMMING_LANGUAGES,
  },
  {
    number: '02',
    slug: 'full-stack-development',
    route: '/skills/full-stack-development',
    title: 'Full Stack Development',
    shortTitle: 'Full Stack Development',
    description: 'Technologies behind modern web applications.',
    icon: SiReact,
    previewTechs: [
      FRONTEND_TECHS[0], // React.js
      FRONTEND_TECHS[1], // Next.js
      BACKEND_TECHS[0],  // Node.js
      FRONTEND_TECHS[2], // Tailwind CSS
    ],
    technologies: [...FRONTEND_TECHS, ...BACKEND_TECHS],
    subsections: [
      {
        title: 'Frontend Development',
        subtitle: 'Responsive interfaces, state management, and modern build tooling.',
        technologies: FRONTEND_TECHS,
      },
      {
        title: 'Backend Development',
        subtitle: 'Scalable server APIs, authentication flows, and external integrations.',
        technologies: BACKEND_TECHS,
      },
    ],
  },
  {
    number: '03',
    slug: 'database-cloud',
    route: '/skills/database-cloud',
    title: 'Database & Cloud',
    shortTitle: 'Database & Cloud',
    description: 'Managing data, storage and cloud infrastructure.',
    icon: FaDatabase,
    previewTechs: [
      DATABASE_CLOUD_TECHS[0],
      DATABASE_CLOUD_TECHS[2],
      DATABASE_CLOUD_TECHS[3],
      DATABASE_CLOUD_TECHS[4],
    ],
    technologies: DATABASE_CLOUD_TECHS,
  },
  {
    number: '04',
    slug: 'ai-ml-data-analytics',
    route: '/skills/ai-ml-data-analytics',
    title: 'AI / ML & Data Analytics',
    shortTitle: 'AI / ML & Data Analytics',
    description: 'Exploring intelligent systems and data-driven solutions.',
    icon: FaBrain,
    previewTechs: [
      AI_ML_TECHS[0],
      AI_ML_TECHS[1],
      AI_ML_TECHS[2],
      AI_ML_TECHS[4],
    ],
    technologies: AI_ML_TECHS,
  },
  {
    number: '05',
    slug: 'tools-platforms',
    route: '/skills/tools-platforms',
    title: 'Tools & Platforms',
    shortTitle: 'Tools & Platforms',
    description: 'Tools that power my development workflow.',
    icon: FaTools,
    previewTechs: [
      TOOLS_PLATFORMS_TECHS[0],
      TOOLS_PLATFORMS_TECHS[2],
      TOOLS_PLATFORMS_TECHS[3],
      TOOLS_PLATFORMS_TECHS[5],
    ],
    technologies: TOOLS_PLATFORMS_TECHS,
  },
  {
    number: '06',
    slug: 'core-competencies',
    route: '/skills/core-competencies',
    title: 'Core Competencies',
    shortTitle: 'Core Competencies',
    description: 'Fundamental concepts and technical knowledge.',
    icon: FaCompass,
    previewTechs: [
      CORE_COMPETENCIES_TECHS[0],
      CORE_COMPETENCIES_TECHS[2],
      CORE_COMPETENCIES_TECHS[4],
      CORE_COMPETENCIES_TECHS[5],
    ],
    technologies: CORE_COMPETENCIES_TECHS,
  },
];

export function getSkillCategoryBySlug(slug: string): SkillCategory | undefined {
  return SKILL_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getAdjacentSkillCategories(slug: string): {
  prev: SkillCategory;
  next: SkillCategory;
  currentIndex: number;
} {
  const currentIndex = Math.max(
    0,
    SKILL_CATEGORIES.findIndex((cat) => cat.slug === slug)
  );
  const prevIndex = (currentIndex - 1 + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
  const nextIndex = (currentIndex + 1) % SKILL_CATEGORIES.length;
  return {
    prev: SKILL_CATEGORIES[prevIndex],
    next: SKILL_CATEGORIES[nextIndex],
    currentIndex,
  };
}

const ALL_STATIC_TECHS: TechnologyItem[] = SKILL_CATEGORIES.flatMap((cat) => cat.technologies);

export function resolveSkillIcon(name: string): { icon: SkillIconType; color: string } {
  const norm = name.toLowerCase().trim();
  const match = ALL_STATIC_TECHS.find((t) => t.name.toLowerCase().trim() === norm);
  if (match) {
    return { icon: match.icon, color: match.color };
  }
  return { icon: FaCode, color: '#22D3B8' };
}
