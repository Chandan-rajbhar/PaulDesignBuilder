import React from 'react';

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = '16px',
  radius = '8px',
  style,
}) => {
  return (
    <>
      <style>{`
        @keyframes skeleton-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
      <div
        aria-hidden="true"
        style={{
          width,
          height,
          borderRadius: radius,
          backgroundColor: 'var(--color-surface-container-high, #e0e9f9)',
          backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0) 0, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)',
          backgroundSize: '200% 100%',
          animation: 'skeleton-shimmer 1.6s infinite',
          boxSizing: 'border-box',
          ...style,
        }}
      />
    </>
  );
};
