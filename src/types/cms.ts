export interface CMSProject {
  id?: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  full_description?: string;
  problem?: string;
  solution?: string;
  impact?: string;
  status: string;
  tags?: string[];
  features?: string[];
  tech_stack?: string[];
  metrics?: { label: string; value: string }[];
  challenges?: string[];
  learnings?: string[];
  demo_url?: string;
  github_url?: string;
  icon?: string;
  icon_bg?: string;
  border_color?: string;
  image_url?: string;
  display_order?: number;
  published?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CMSSkill {
  id?: string;
  name: string;
  category?: string;
  color?: string;
  icon?: string;
  display_order?: number;
  created_at?: string;
}

export interface CMSAchievement {
  id?: string;
  title: string;
  issuer?: string;
  date?: string;
  description?: string;
  badge_url?: string;
  certificate_url?: string;
  display_order?: number;
  published?: boolean;
  created_at?: string;
}

export interface CMSExperience {
  id?: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  description?: string;
  achievements?: string[];
  display_order?: number;
  created_at?: string;
}

export interface CMSEducation {
  id?: string;
  institution: string;
  degree: string;
  period: string;
  details?: string;
  display_order?: number;
  created_at?: string;
}

export interface CMSSocialLink {
  id?: string;
  platform: string;
  url: string;
  icon?: string;
  display_order?: number;
  created_at?: string;
}

export interface CMSSiteContent {
  key: string;
  value: Record<string, any>;
  updated_at?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: string;
  created_at?: string;
}

