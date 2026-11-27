import React from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface ActivityIndicatorProps extends BaseRNProps {
  size?: 'small' | 'large' | number;
  color?: string;
}

export const ActivityIndicator: React.FC<ActivityIndicatorProps> = ({
  size = 'small',
  color = 'var(--color-primary)',
  style,
  accessibilityLabel = 'Loading',
}) => {
  const pixelSize = typeof size === 'number' ? size : size === 'large' ? 36 : 20;

  const spinnerStyle: React.CSSProperties = {
    display: 'inline-block',
    width: `${pixelSize}px`,
    height: `${pixelSize}px`,
    border: `2.5px solid ${color}`,
    borderTopColor: 'transparent',
    borderRadius: '50%',
    animation: 'rn-spin 0.8s linear infinite',
    boxSizing: 'border-box',
    ...flattenStyle(style),
  };

  return (
    <>
      <style>{`
        @keyframes rn-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div
        role="progressbar"
        aria-label={accessibilityLabel}
        style={spinnerStyle}
      />
    </>
  );
};
