import { useState, useEffect, useCallback } from 'react';
import {
  SKILL_CATEGORIES,
  SkillCategory,
  TechnologyItem,
  resolveSkillIcon,
} from '../data/skillsData';
import { fetchSkills } from '../services/portfolioService';
import { CMSSkill } from '../types/cms';
import { useRealtimeTable } from './useRealtimeTable';

function mergeDbSkills(dbSkills: CMSSkill[]): SkillCategory[] {
  if (!dbSkills || dbSkills.length === 0) return SKILL_CATEGORIES;

  // Check if DB has categorized skills matching our 6 categories
  const hasCategorized = dbSkills.some((s) =>
    SKILL_CATEGORIES.some(
      (cat) =>
        s.category?.toLowerCase() === cat.title.toLowerCase() ||
        s.category?.toLowerCase() === 'frontend development' ||
        s.category?.toLowerCase() === 'backend development'
    )
  );

  if (!hasCategorized) {
    return SKILL_CATEGORIES;
  }

  const toTechItem = (s: CMSSkill): TechnologyItem => {
    const resolved = resolveSkillIcon(s.name);
    return {
      name: s.name,
      color: s.color || resolved.color,
      icon: resolved.icon,
    };
  };

  return SKILL_CATEGORIES.map((cat) => {
    if (cat.subsections) {
      const updatedSubsections = cat.subsections.map((sub) => {
        const subItems = dbSkills
          .filter((s) => s.category?.toLowerCase() === sub.title.toLowerCase())
          .map(toTechItem);
        return {
          ...sub,
          technologies: subItems.length > 0 ? subItems : sub.technologies,
        };
      });

      const combined = updatedSubsections.flatMap((s) => s.technologies);
      return {
        ...cat,
        subsections: updatedSubsections,
        technologies: combined,
        previewTechs: combined.slice(0, 4),
      };
    }

    const catItems = dbSkills
      .filter((s) => s.category?.toLowerCase() === cat.title.toLowerCase())
      .map(toTechItem);

    if (catItems.length === 0) return cat;

    return {
      ...cat,
      technologies: catItems,
      previewTechs: catItems.slice(0, 4),
    };
  });
}

export function useSkillCategories(): SkillCategory[] {
  const [categories, setCategories] = useState<SkillCategory[]>(SKILL_CATEGORIES);

  const loadSkills = useCallback(() => {
    let isMounted = true;
    fetchSkills().then((dbSkills) => {
      if (isMounted && dbSkills) {
        setCategories(mergeDbSkills(dbSkills));
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    return loadSkills();
  }, [loadSkills]);

  useRealtimeTable('skills', loadSkills);

  return categories;
}
