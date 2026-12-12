import { useState, useEffect, useCallback } from 'react';
import { fetchSiteContent } from '../services/portfolioService';
import { useRealtimeTable } from './useRealtimeTable';

export const DEFAULT_SITE_IMAGES: Record<string, string> = {
  hero_portrait: '/profile_transparent.png',
  about_portrait: '/profile_white.jpg',
  contact_bg: '/footer_bg.png',
  skills_bg: '/skills_bg.png',
  brand_logo: '/logo.png',
};

export const SITE_IMAGE_SLOTS = [
  {
    key: 'hero_portrait',
    label: 'Hero Portrait Cutout',
    section: 'Hero Section',
    defaultUrl: '/profile_transparent.png',
    description: 'Central transparent portrait cutout shown in the main hero banner',
  },
  {
    key: 'about_portrait',
    label: 'About Profile Photo',
    section: 'About Section',
    defaultUrl: '/profile_white.jpg',
    description: 'Square/portrait card photo displayed in the About Me section',
  },
  {
    key: 'contact_bg',
    label: 'Contact Background',
    section: 'Contact / Footer',
    defaultUrl: '/footer_bg.png',
    description: 'Artistic background graphic behind the contact section',
  },
  {
    key: 'skills_bg',
    label: 'Skills Background',
    section: 'Skills Section',
    defaultUrl: '/skills_bg.png',
    description: 'Atmospheric backdrop image behind the tech stack skills',
  },
  {
    key: 'brand_logo',
    label: 'Brand Logo Image',
    section: 'Navigation & Branding',
    defaultUrl: '/logo.png',
    description: 'Main brand logo image for the website header and admin',
  },
];

// Shared module-level cache so multiple sections don't fire duplicate requests
let cachedSiteImages: Record<string, string> = { ...DEFAULT_SITE_IMAGES };
let inflightImagesPromise: Promise<Record<string, string>> | null = null;
const imageListeners = new Set<(imgs: Record<string, string>) => void>();

function fetchSharedSiteImages(): Promise<Record<string, string>> {
  if (!inflightImagesPromise) {
    inflightImagesPromise = fetchSiteContent('site_images')
      .then((data) => {
        if (data && typeof data === 'object') {
          cachedSiteImages = { ...DEFAULT_SITE_IMAGES, ...data };
          imageListeners.forEach((cb) => cb(cachedSiteImages));
        }
        return cachedSiteImages;
      })
      .finally(() => {
        inflightImagesPromise = null;
      });
  }
  return inflightImagesPromise;
}

export function useSiteImages() {
  const [images, setImages] = useState<Record<string, string>>(cachedSiteImages);

  const loadImages = useCallback(() => {
    fetchSharedSiteImages();
  }, []);

  useEffect(() => {
    imageListeners.add(setImages);
    fetchSharedSiteImages();
    return () => {
      imageListeners.delete(setImages);
    };
  }, []);

  useRealtimeTable('site_content', loadImages, 'key=eq.site_images');

  return images;
}

