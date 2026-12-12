export type ThemeMode = 'dark' | 'light';

export interface ThemeColors {
  bg: string;
  surface: string;
  surface2: string;
  border: string;
  ink: string;
  muted: string;
}

export type ThemeConfig = Record<ThemeMode, ThemeColors>;

export interface SkillItem {
  name: string;
  color: string;
}

export interface ProjectItem {
  name: string;
  status: string;
  statusColor: string;
  gradient: string;
  tech: string[];
  description?: string;
  icon?: 'TrendingUp' | 'Globe' | 'Plus' | 'Layers' | 'Compass';
  borderColor?: string;
  iconBg?: string;
}

export interface AchievementItem {
  icon: string;
  text: string;
}

export interface JourneyItem {
  initials: string;
  title: string;
  org: string;
  date: string;
}

export type JourneyTab = 'experience' | 'internship' | 'education';

export type JourneyData = Record<JourneyTab, JourneyItem[]>;
