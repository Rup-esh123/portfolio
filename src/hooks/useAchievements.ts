import { useState, useEffect, useCallback } from 'react';
import { ACHIEVEMENT_ITEMS, AchievementEntry } from '../data/achievementsData';
import { fetchAchievements } from '../services/portfolioService';
import { CMSAchievement } from '../types/cms';
import { useRealtimeTable } from './useRealtimeTable';

function mapCmsAchievements(items: CMSAchievement[]): AchievementEntry[] {
  const published = items.filter((a) => a.published !== false);
  if (published.length === 0) return ACHIEVEMENT_ITEMS;

  return published.map((a, idx) => {
    const staticMatch = ACHIEVEMENT_ITEMS.find(
      (s) => s.title.toLowerCase() === a.title.toLowerCase()
    );

    if (staticMatch) {
      return {
        ...staticMatch,
        number: String(idx + 1).padStart(3, '0'),
        title: a.title,
        issuer: a.issuer || staticMatch.issuer,
        achievement: a.description || staticMatch.achievement,
        linkUrl: a.certificate_url || staticMatch.linkUrl,
      };
    }

    const isHackathon =
      (a.issuer || '').toLowerCase().includes('hackathon') ||
      a.title.toLowerCase().includes('hackathon') ||
      a.title.toLowerCase().includes('sih');

    return {
      number: String(idx + 1).padStart(3, '0'),
      subtitle: a.issuer ? `${a.issuer}${a.date ? ` • ${a.date}` : ''}` : a.date || 'Milestone',
      title: a.title,
      achievement: a.description || a.title,
      category: isHackathon ? 'HACKATHON' : 'CERTIFICATION',
      issuer: a.issuer || undefined,
      highlight: a.date || (isHackathon ? 'Recognition' : 'Certified'),
      iconType: isHackathon ? 'trophy' : 'award',
      linkUrl: a.certificate_url || undefined,
      linkLabel: isHackathon ? 'View Achievement' : 'View Certificate',
    };
  });
}

export function useAchievements(): AchievementEntry[] {
  const [achievements, setAchievements] = useState<AchievementEntry[]>(ACHIEVEMENT_ITEMS);

  const loadAchievements = useCallback(() => {
    let isMounted = true;
    fetchAchievements().then((items) => {
      if (isMounted && items && items.length > 0) {
        setAchievements(mapCmsAchievements(items));
      } else if (isMounted) {
        setAchievements(ACHIEVEMENT_ITEMS);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    return loadAchievements();
  }, [loadAchievements]);

  useRealtimeTable('achievements', loadAchievements);

  return achievements;
}
