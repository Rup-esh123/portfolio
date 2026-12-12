import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  sanitizeSafeUrl,
  validateUploadFile,
  sanitizeStorageFolder,
  withTimeout,
} from '../utils/security';
import {
  CMSProject,
  CMSSkill,
  CMSAchievement,
  CMSExperience,
  CMSEducation,
  CMSSocialLink,
} from '../types/cms';
import {
  PROJECTS as LOCAL_PROJECTS,
  SKILLS as LOCAL_SKILLS,
  JOURNEY as LOCAL_JOURNEY,
} from '../constants/portfolioData';
import { PROJECT_DETAILS, getProjectSlug } from '../data/projectDetailsData';
import { ACHIEVEMENT_ITEMS } from '../data/achievementsData';
import { SKILL_CATEGORIES } from '../data/skillsData';

// Helper to map a local project into CMSProject
function localProjectToCMS(name: string): CMSProject {
  const p = LOCAL_PROJECTS.find((item) => item.name === name) || LOCAL_PROJECTS[0];
  const slug = getProjectSlug(p.name);
  const detail = PROJECT_DETAILS[slug];

  return {
    id: slug,
    name: p.name,
    slug: slug,
    tagline: detail?.overview?.purpose || p.description,
    description: p.description || '',
    full_description: detail?.overview?.summary || p.description,
    problem: detail?.problemStatement?.problem,
    solution: detail?.architecture?.summary,
    impact: detail?.problemStatement?.impact,
    status: p.status,
    tags: detail ? [detail.category, ...(p.tech || [])] : p.tech,
    features: detail?.keyFeatures?.map((f) => `${f.title}: ${f.description}`) || [],
    tech_stack: detail
      ? [
          ...(detail.techStack.frontend || []),
          ...(detail.techStack.backend || []),
          ...(detail.techStack.database || []),
          ...(detail.techStack.tools || []),
        ]
      : p.tech,
    metrics: [],
    challenges: detail?.challenges?.map((c) => `${c.challenge} — Solution: ${c.solution}`) || [],
    learnings: detail?.futureImprovements || [],
    demo_url: detail?.liveDemoUrl,
    github_url: detail?.githubUrl,
    icon: p.icon,
    icon_bg: p.iconBg,
    border_color: p.borderColor,
    display_order: Math.max(1, LOCAL_PROJECTS.findIndex((item) => item.name === name) + 1),
    published: true,
  };
}

// ==============================================================================
// PUBLIC DATA FETCHING
// ==============================================================================

export async function fetchPublishedProjects(): Promise<CMSProject[]> {
  const localList = LOCAL_PROJECTS.map((p) => localProjectToCMS(p.name));

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('projects')
          .select('*')
          .eq('published', true)
          .order('display_order', { ascending: true }),
        6000,
        'fetchPublishedProjects'
      );

      if (!error && data && data.length > 0) {
        const dbProjects = data as CMSProject[];
        // Any local project not yet in Supabase (like DHRUVA) is merged seamlessly
        const missingLocal = localList.filter(
          (lp) => !dbProjects.some((dp) => dp.slug === lp.slug || dp.name.toLowerCase() === lp.name.toLowerCase())
        );
        return [...missingLocal, ...dbProjects].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  // Fallback to local constants
  return localList;
}

export async function fetchAllProjects(): Promise<CMSProject[]> {
  const localList = LOCAL_PROJECTS.map((p) => localProjectToCMS(p.name));

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        const dbProjects = data as CMSProject[];
        const missingLocal = localList.filter(
          (lp) => !dbProjects.some((dp) => dp.slug === lp.slug || dp.name.toLowerCase() === lp.name.toLowerCase())
        );
        return [...missingLocal, ...dbProjects].sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  return localList;
}

export async function fetchProjectBySlug(slug: string): Promise<CMSProject | null> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('projects')
          .select('*')
          .eq('slug', slug)
          .maybeSingle(),
        6000,
        'fetchProjectBySlug'
      );

      if (!error && data) {
        return data as CMSProject;
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  // Fallback
  const found = LOCAL_PROJECTS.find((p) => getProjectSlug(p.name) === slug);
  if (found) {
    return localProjectToCMS(found.name);
  }
  return null;
}

export async function fetchSkills(): Promise<CMSSkill[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('skills')
          .select('*')
          .order('display_order', { ascending: true }),
        6000,
        'fetchSkills'
      );

      if (!error && data && data.length > 0) {
        return data as CMSSkill[];
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  return LOCAL_SKILLS.map((s, idx) => ({
    id: `skill-${idx}`,
    name: s.name,
    category: 'Technical',
    color: s.color,
    icon: 'Code',
    display_order: idx + 1,
  }));
}

export async function fetchAchievements(): Promise<CMSAchievement[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('achievements')
          .select('*')
          .order('display_order', { ascending: true }),
        6000,
        'fetchAchievements'
      );

      if (!error && data) {
        return data as CMSAchievement[];
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  // No local fallback — return empty so admin page shows empty state
  return [];
}

export async function fetchExperience(): Promise<CMSExperience[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('experience')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data as CMSExperience[];
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  return LOCAL_JOURNEY.experience.map((item, idx) => ({
    id: `exp-${idx}`,
    company: item.org,
    role: item.title,
    period: item.date,
    location: 'Remote',
    description: `${item.title} at ${item.org}`,
    achievements: [],
    display_order: idx + 1,
  }));
}

export async function fetchEducation(): Promise<CMSEducation[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('education')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data as CMSEducation[];
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data:', err);
    }
  }

  return LOCAL_JOURNEY.education.map((item, idx) => ({
    id: `edu-${idx}`,
    institution: item.org,
    degree: item.title,
    period: item.date,
    details: `${item.title} at ${item.org}`,
    display_order: idx + 1,
  }));
}

export async function fetchSiteContent(key: string): Promise<Record<string, any> | null> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await withTimeout(
        supabase
          .from('site_content')
          .select('value')
          .eq('key', key)
          .maybeSingle(),
        6000,
        'fetchSiteContent'
      );

      if (!error && data) {
        return data.value;
      }
    } catch (err) {
      console.warn('Supabase fetch failed for site content:', err);
    }
  }
  return null;
}

export async function fetchSocialLinks(): Promise<CMSSocialLink[]> {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('social_links')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data as CMSSocialLink[];
      }
    } catch (err) {
      console.warn('Supabase fetch failed for social links:', err);
    }
  }

  return [
    { id: '1', platform: 'GitHub', url: 'https://github.com/rupeshsaha', icon: 'Github', display_order: 1 },
    { id: '2', platform: 'LinkedIn', url: 'https://linkedin.com/in/rupesh-saha', icon: 'Linkedin', display_order: 2 },
    { id: '3', platform: 'Twitter', url: 'https://twitter.com/rupeshsaha_', icon: 'Twitter', display_order: 3 },
    { id: '4', platform: 'Email', url: 'mailto:rupeshsaha.dev@gmail.com', icon: 'Mail', display_order: 4 },
  ];
}

// ==============================================================================
// ADMIN CMS CRUD OPERATIONS
// ==============================================================================

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUUID = (id?: string): boolean => Boolean(id && UUID_REGEX.test(id));

export async function saveProject(project: Partial<CMSProject>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) {
    return { data: null, error: new Error('Supabase is not configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.') };
  }

  const payload = {
    ...project,
    demo_url: project.demo_url ? sanitizeSafeUrl(project.demo_url) ?? '' : project.demo_url,
    github_url: project.github_url ? sanitizeSafeUrl(project.github_url) ?? '' : project.github_url,
    image_url: project.image_url ? sanitizeSafeUrl(project.image_url) ?? '' : project.image_url,
    updated_at: new Date().toISOString(),
  };

  if (isUUID(project.id)) {
    return await supabase
      .from('projects')
      .update(payload)
      .eq('id', project.id)
      .select();
  } else {
    const { id, ...newProject } = payload;
    return await supabase
      .from('projects')
      .insert([newProject])
      .select();
  }
}

export async function deleteProject(id: string): Promise<{ error: any }> {
  if (!id || !isUUID(id)) return { error: null };
  if (!isSupabaseConfigured) {
    return { error: new Error('Supabase is not configured.') };
  }
  return await supabase.from('projects').delete().eq('id', id);
}

export async function saveSkill(skill: Partial<CMSSkill>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) {
    return { data: null, error: new Error('Supabase is not configured.') };
  }
  if (isUUID(skill.id)) {
    return await supabase.from('skills').update(skill).eq('id', skill.id).select();
  }
  const { id, ...newSkill } = skill;
  return await supabase.from('skills').insert([newSkill]).select();
}

export async function deleteSkill(id: string): Promise<{ error: any }> {
  if (!id || !isUUID(id)) return { error: null };
  if (!isSupabaseConfigured) return { error: new Error('Supabase is not configured.') };
  return await supabase.from('skills').delete().eq('id', id);
}

export async function saveAchievement(item: Partial<CMSAchievement>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase is not configured.') };
  const sanitized = {
    ...item,
    certificate_url: item.certificate_url ? sanitizeSafeUrl(item.certificate_url) ?? '' : item.certificate_url,
  };
  if (isUUID(item.id)) {
    return await supabase.from('achievements').update(sanitized).eq('id', item.id).select();
  }
  const { id, ...newItem } = sanitized;
  return await supabase.from('achievements').insert([newItem]).select();
}

export async function deleteAchievement(id: string): Promise<{ error: any }> {
  if (!id || !isUUID(id)) return { error: null };
  if (!isSupabaseConfigured) return { error: new Error('Supabase is not configured.') };
  return await supabase.from('achievements').delete().eq('id', id);
}

export async function saveExperience(item: Partial<CMSExperience>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase is not configured.') };
  if (isUUID(item.id)) {
    return await supabase.from('experience').update(item).eq('id', item.id).select();
  }
  const { id, ...newItem } = item;
  return await supabase.from('experience').insert([newItem]).select();
}

export async function deleteExperience(id: string): Promise<{ error: any }> {
  if (!id || !isUUID(id)) return { error: null };
  if (!isSupabaseConfigured) return { error: new Error('Supabase is not configured.') };
  return await supabase.from('experience').delete().eq('id', id);
}

export async function saveEducation(item: Partial<CMSEducation>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase is not configured.') };
  if (isUUID(item.id)) {
    return await supabase.from('education').update(item).eq('id', item.id).select();
  }
  const { id, ...newItem } = item;
  return await supabase.from('education').insert([newItem]).select();
}

export async function deleteEducation(id: string): Promise<{ error: any }> {
  if (!id || !isUUID(id)) return { error: null };
  if (!isSupabaseConfigured) return { error: new Error('Supabase is not configured.') };
  return await supabase.from('education').delete().eq('id', id);
}

export async function saveSiteContent(key: string, value: any): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase is not configured.') };
  return await supabase
    .from('site_content')
    .upsert({ key, value, updated_at: new Date().toISOString() })
    .select();
}

export async function saveSocialLink(item: Partial<CMSSocialLink>): Promise<{ data: any; error: any }> {
  if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase is not configured.') };
  const sanitized = {
    ...item,
    url: item.url ? sanitizeSafeUrl(item.url) ?? '' : item.url,
  };
  if (item.id && !['1', '2', '3', '4'].includes(item.id)) {
    return await supabase.from('social_links').update(sanitized).eq('id', item.id).select();
  }
  const { id, ...newItem } = sanitized;
  return await supabase.from('social_links').insert([newItem]).select();
}

export async function deleteSocialLink(id: string): Promise<{ error: any }> {
  if (!isSupabaseConfigured) return { error: new Error('Supabase is not configured.') };
  return await supabase.from('social_links').delete().eq('id', id);
}

// Media upload to Supabase Storage with MIME, extension, size, and path validation
export async function uploadMedia(file: File, folder = 'uploads'): Promise<{ url: string | null; error: any }> {
  if (!isSupabaseConfigured) {
    return { url: null, error: new Error('Supabase is not configured.') };
  }

  const validation = validateUploadFile(file);
  if (!validation.valid) {
    return { url: null, error: new Error(validation.error || 'Invalid file.') };
  }

  const safeFolder = sanitizeStorageFolder(folder);
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const path = `${safeFolder}/${Date.now()}-${cleanName}`;

  const { data, error } = await supabase.storage
    .from('portfolio-media')
    .upload(path, file, { cacheControl: '3600', upsert: true, contentType: file.type || undefined });

  if (error) {
    return { url: null, error };
  }

  const { data: publicUrlData } = supabase.storage
    .from('portfolio-media')
    .getPublicUrl(data.path);

  return { url: publicUrlData.publicUrl, error: null };
}

export async function listMedia(folder = 'uploads'): Promise<{ data: any[]; error: any }> {
  if (!isSupabaseConfigured) {
    return { data: [], error: new Error('Supabase is not configured.') };
  }

  const { data, error } = await supabase.storage
    .from('portfolio-media')
    .list(folder, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } });

  return { data: data || [], error };
}

export async function deleteMedia(path: string): Promise<{ error: any }> {
  if (!isSupabaseConfigured) {
    return { error: new Error('Supabase is not configured.') };
  }
  if (!path || path.includes('..') || path.startsWith('/')) {
    return { error: new Error('Invalid storage path.') };
  }

  const { error } = await supabase.storage
    .from('portfolio-media')
    .remove([path]);

  return { error };
}

/**
 * Syncs all current website data (Hero/About content, 7 Projects, 4 Achievements, 46 Skills)
 * directly to Supabase using the authenticated admin session.
 */
export async function syncAllPortfolioToDatabase(): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured) {
    return { success: false, error: 'Supabase is not configured.' };
  }

  try {
    // 1. Sync Hero & About site_content
    const { error: heroErr } = await saveSiteContent('hero', {
      badge: 'Available for opportunities',
      headline: 'Turning ideas into digital solutions — always learning and evolving with technology.',
    });
    if (heroErr) throw heroErr;

    const { error: aboutErr } = await saveSiteContent('about', {
      heading: 'About Me',
      bio_paragraphs: [
        "I am a Computer Science & Engineering student with a strong interest in software development, full-stack development, AI, and turning interesting ideas into useful products. I enjoy learning new things, experimenting, and challenge myself with things I've never built before.",
        "I'm committed to becoming a better developer every day, not just by learning new technologies but by applying them to real-world projects. I believe in consistency, taking ownership of my work, and never settling for what I already know. My goal is to build meaningful products, contribute to impactful teams, and eventually turn my own ideas into successful ventures.",
      ],
      location: 'India',
      email: 'rupeshsaha15@gmail.com',
    });
    if (aboutErr) throw aboutErr;

    // 2. Sync all 7 Projects
    for (let i = 0; i < LOCAL_PROJECTS.length; i++) {
      const lp = LOCAL_PROJECTS[i];
      const slug = getProjectSlug(lp.name);
      const detail = PROJECT_DETAILS[slug];
      const { error: projErr } = await supabase
        .from('projects')
        .upsert(
          {
            name: lp.name,
            slug,
            tagline: detail?.overview?.purpose || lp.description,
            description: lp.description || '',
            full_description: detail?.overview?.summary || lp.description || '',
            problem: detail?.problemStatement?.problem,
            solution: detail?.architecture?.summary,
            impact: detail?.problemStatement?.impact,
            status: lp.status,
            tags: detail ? [detail.category, ...lp.tech] : lp.tech,
            features: detail?.keyFeatures?.map((f) => `${f.title}: ${f.description}`) || [],
            tech_stack: lp.tech,
            challenges: detail?.challenges?.map((c) => `${c.challenge} — Solution: ${c.solution}`) || [],
            learnings: detail?.futureImprovements || [],
            demo_url: detail?.liveDemoUrl,
            github_url: detail?.githubUrl,
            icon: lp.icon,
            icon_bg: lp.iconBg,
            border_color: lp.borderColor,
            display_order: i + 1,
            published: true,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'slug' }
        );
      if (projErr) throw projErr;
    }

    // 3. Sync 4 Achievements (replace seeded demo records cleanly)
    await supabase.from('achievements').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const achRows = ACHIEVEMENT_ITEMS.map((item, idx) => ({
      title: item.title,
      issuer: item.issuer || item.subtitle,
      date: item.score ? `Score: ${item.score}` : item.highlight,
      description: item.achievement,
      badge_url: item.highlight,
      certificate_url: item.linkUrl || '',
      display_order: idx + 1,
      published: true,
    }));
    const { error: achErr } = await supabase.from('achievements').insert(achRows);
    if (achErr) throw achErr;

    // 4. Sync all Skills across 6 categories
    await supabase.from('skills').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    const skillRows: Array<{ name: string; category: string; color: string; icon: string; display_order: number }> = [];
    let order = 1;
    for (const cat of SKILL_CATEGORIES) {
      if (cat.subsections) {
        for (const sub of cat.subsections) {
          for (const t of sub.technologies) {
            skillRows.push({
              name: t.name,
              category: sub.title,
              color: t.color,
              icon: t.name,
              display_order: order++,
            });
          }
        }
      } else {
        for (const t of cat.technologies) {
          skillRows.push({
            name: t.name,
            category: cat.title,
            color: t.color,
            icon: t.name,
            display_order: order++,
          });
        }
      }
    }
    const { error: skillErr } = await supabase.from('skills').insert(skillRows);
    if (skillErr) throw skillErr;

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to sync data to database.' };
  }
}
