import { useState, useEffect, useCallback } from 'react';
import { fetchSiteContent } from '../services/portfolioService';
import { useRealtimeTable } from './useRealtimeTable';

const RESUME_CACHE_KEY = 'portfolio_resume_url_cache';

export function useResume() {
  const [resumeUrl, setResumeUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(RESUME_CACHE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [loading, setLoading] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(RESUME_CACHE_KEY);
    } catch {
      return true;
    }
  });

  const loadResume = useCallback(async () => {
    try {
      const resumeData = await fetchSiteContent('resume');
      if (resumeData?.url !== undefined) {
        const nextUrl = resumeData.url || '';
        setResumeUrl(nextUrl);
        try {
          if (nextUrl) localStorage.setItem(RESUME_CACHE_KEY, nextUrl);
          else localStorage.removeItem(RESUME_CACHE_KEY);
        } catch {
          // ignore storage errors
        }
        return;
      }
      const aboutData = await fetchSiteContent('about');
      if (aboutData?.resume_url) {
        setResumeUrl(aboutData.resume_url);
        try {
          localStorage.setItem(RESUME_CACHE_KEY, aboutData.resume_url);
        } catch {
          // ignore storage errors
        }
      }
    } catch (err) {
      console.warn('Failed to load resume URL:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResume();
  }, [loadResume]);

  useRealtimeTable('site_content', loadResume);

  return { resumeUrl, loading };
}
