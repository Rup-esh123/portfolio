import React, { ReactNode } from 'react';
import { ThemeColors } from '../../types/portfolio';

interface TagProps {
  children: ReactNode;
  c: ThemeColors;
  dot?: string;
}

export const Tag: React.FC<TagProps> = ({ children, c, dot }) => {
  return (
    <span
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-transform hover:scale-105"
      style={{
        background: c.surface,
        border: `1px solid ${c.border}`,
        color: c.ink,
      }}
    >
      {dot && <span className="w-2.5 h-2.5 rounded-full" style={{ background: dot }} />}
      {children}
    </span>
  );
};
