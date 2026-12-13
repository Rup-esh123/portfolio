import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: none) or (pointer: coarse)').matches ||
      'ontouchstart' in window
    );
  });

  // High-performance 120fps GPU coordinate references
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100, scale: 1 });
  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isPortraitRef = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Disable on coarse pointer (touch / mobile)
    const checkTouch = () => {
      const isCoarse = window.matchMedia('(hover: none) or (pointer: coarse)').matches;
      setIsTouchDevice(isCoarse || 'ontouchstart' in window);
    };

    checkTouch();
    window.addEventListener('resize', checkTouch, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Check if inside modal/popup or admin zone
      const target = e.target as HTMLElement | null;
      const isInsideModal = Boolean(
        document.body.classList.contains('has-modal-open') ||
        target?.closest('.confirm-popup, [role="dialog"], [aria-modal="true"], .admin-zone')
      );

      if (isInsideModal) {
        if (isVisibleRef.current) {
          isVisibleRef.current = false;
          setIsVisible(false);
        }
        return;
      }

      if (!isVisibleRef.current) {
        // Snap directly on first entrance to prevent off-screen swooshing
        if (pos.current.x === -100) {
          pos.current.x = e.clientX;
          pos.current.y = e.clientY;
        }
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      // Check if hovering over portrait images
      const hoveringPortrait = Boolean(target && target.closest('[data-cursor-portrait]'));
      if (isPortraitRef.current !== hoveringPortrait) {
        isPortraitRef.current = hoveringPortrait;
      }

      // Check if hovering over clickable/interactive elements
      const hoveringClickable = Boolean(
        target &&
        target.closest(
          'a, button, input, textarea, select, [role="button"], .rs-navlink, .rs-card, .rs-photo-tile, label, [data-clickable]'
        )
      );

      if (isHoveredRef.current !== hoveringClickable) {
        isHoveredRef.current = hoveringClickable;
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      if (!document.body.classList.contains('has-modal-open')) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    // Crisp, zero-lag GPU frame loop (delta-time normalized for 60Hz–144Hz+)
    let lastTime = performance.now();
    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const posFactor = 1 - Math.exp(-32 * dt);
      const scaleFactor = 1 - Math.exp(-18 * dt);
      const targetScale = isPortraitRef.current ? 3.2 : isHoveredRef.current ? 1.85 : 1;

      pos.current.x += (mouse.current.x - pos.current.x) * posFactor;
      pos.current.y += (mouse.current.y - pos.current.y) * posFactor;
      pos.current.scale += (targetScale - pos.current.scale) * scaleFactor;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%) scale(${pos.current.scale})`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []); // Run once on mount!

  if (isTouchDevice) return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[999999] rounded-full transition-opacity duration-150 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        width: '26px',
        height: '26px',
        backgroundColor: '#FFFFFF',
        mixBlendMode: 'difference',
        willChange: 'transform',
        transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(1)',
        transition: 'opacity 0.15s ease',
      }}
    />
  );
};
