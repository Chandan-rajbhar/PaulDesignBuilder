import React from 'react';
import { Text } from '../rn';

export interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'neutral' | 'sage' | 'outline' | 'warning';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'md',
  icon,
  pulse = false,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'primary':
        return {
          bg: 'var(--color-primary-fixed, #bdedd7)',
          text: 'var(--color-on-primary-fixed, #002116)',
          border: 'transparent',
        };
      case 'secondary':
        return {
          bg: 'var(--color-secondary-container, #fecea1)',
          text: 'var(--color-on-secondary-container, #795632)',
          border: 'transparent',
        };
      case 'sage':
        return {
          bg: 'rgba(63, 107, 90, 0.12)',
          text: 'var(--color-primary, #3F6B5A)',
          border: '1px solid rgba(63, 107, 90, 0.25)',
        };
      case 'warning':
        return {
          bg: 'var(--color-secondary-fixed, #ffdcbe)',
          text: 'var(--color-on-secondary-fixed, #2c1600)',
          border: 'transparent',
        };
      case 'outline':
        return {
          bg: 'transparent',
          text: 'var(--color-on-surface-variant, #414944)',
          border: '1px solid var(--color-border-delicate, #e2e0d8)',
        };
      case 'neutral':
      default:
        return {
          bg: 'var(--color-surface-container-low, #eff4ff)',
          text: 'var(--color-on-surface-variant, #414944)',
          border: '1px solid var(--color-border-delicate, #e2e0d8)',
        };
    }
  };

  const colors = getColors();
  const isSm = size === 'sm';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: isSm ? '2px 8px' : '4px 10px',
        borderRadius: '9999px',
        backgroundColor: colors.bg,
        color: colors.text,
        border: colors.border,
        fontSize: isSm ? '11px' : '12px',
        fontWeight: 600,
        lineHeight: 1.2,
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
      }}
    >
      {pulse && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'currentColor',
            display: 'inline-block',
            animation: 'badge-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          }}
        />
      )}
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <Text style={{ fontFamily: 'var(--font-sans)', color: 'inherit', fontWeight: 'inherit', fontSize: 'inherit' }}>
        {label}
      </Text>
      <style>{`
        @keyframes badge-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </span>
  );
};
