import React, { useEffect, useRef, useState } from 'react';

interface ScrollTextHighlightProps {
  text: string;
  className?: string;
  inkColor: string;
  mutedColor: string;
}

export const ScrollTextHighlight: React.FC<ScrollTextHighlightProps> = ({
  text,
  className = '',
  inkColor,
  mutedColor,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let isNearViewport = false;
    let lastQuantized = -1;

    const updateProgress = () => {
      rafId = null;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight * 0.86;
      const end = windowHeight * 0.36;

      let p = (start - rect.top) / (start - end);
      p = Math.max(0, Math.min(1, p));
      const quantized = Math.round(p * 100) / 100;

      if (quantized !== lastQuantized) {
        lastQuantized = quantized;
        setProgress(quantized);
      }
    };

    const handleScroll = () => {
      if (isNearViewport && rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) {
          updateProgress();
        }
      },
      { rootMargin: '150px 0px' }
    );

    obs.observe(el);
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const words = text.split(' ');
  const totalWords = words.length;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const wordStart = i / totalWords;
        const wordEnd = (i + 1) / totalWords;
        const isHighlighted = progress >= wordEnd;
        const isPartial = progress > wordStart && progress < wordEnd;
        const wordProgress = isHighlighted
          ? 1
          : isPartial
            ? (progress - wordStart) / (wordEnd - wordStart)
            : 0;

        return (
          <span
            key={i}
            style={{
              color: wordProgress > 0.5 ? inkColor : mutedColor,
              fontWeight: wordProgress > 0.5 ? 600 : 400,
              opacity: 0.45 + wordProgress * 0.55,
              transition: 'color 0.22s ease, opacity 0.22s ease',
            }}
          >
            {word}{' '}
          </span>
        );
      })}
    </p>
  );
};
