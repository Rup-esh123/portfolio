import { useState, useEffect, useCallback } from 'react';
import { fetchSiteContent } from '../services/portfolioService';
import { useRealtimeTable } from './useRealtimeTable';

export function useSiteContent<T extends Record<string, any>>(key: string, defaultContent: T): T {
  const [content, setContent] = useState<T>(defaultContent);

  const loadContent = useCallback(() => {
    let isMounted = true;
    fetchSiteContent(key).then((data) => {
      if (isMounted && data && typeof data === 'object') {
        setContent((prev) => ({ ...prev, ...data }));
      }
    });
    return () => {
      isMounted = false;
    };
  }, [key]);

  useEffect(() => {
    return loadContent();
  }, [loadContent]);

  useRealtimeTable('site_content', loadContent, `key=eq.${key}`);

  return content;
}
