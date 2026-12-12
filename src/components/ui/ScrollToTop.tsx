import React from 'react';
import { ArrowUp } from 'lucide-react';
import { ThemeColors } from '../../types/portfolio';

interface ScrollToTopProps {
  c: ThemeColors;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ c }) => {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      aria-label="Back to top"
      onClick={scrollToTop}
      className="glass-btn fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
      style={{
        color: c.ink,
      }}
    >
      <ArrowUp size={18} />
    </button>
  );
};
