import React from 'react';
import { Pressable } from '../rn';

export interface IconButtonProps {
  icon: React.ReactNode;
  onPress?: () => void;
  accessibilityLabel: string;
  size?: number;
  translucent?: boolean;
  elevated?: boolean;
  style?: React.CSSProperties;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onPress,
  accessibilityLabel,
  size = 44, // Minimum 44x44 touch target
  translucent = false,
  elevated = false,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed, hovered }) => ({
        width: `${size}px`,
        height: `${size}px`,
        minWidth: '44px',
        minHeight: '44px',
        borderRadius: '9999px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: translucent
          ? 'rgba(255, 255, 255, 0.85)'
          : hovered
          ? 'var(--color-surface-container, #e5eeff)'
          : 'var(--color-surface-container-low, #eff4ff)',
        backdropFilter: translucent ? 'blur(10px)' : undefined,
        WebkitBackdropFilter: translucent ? 'blur(10px)' : undefined,
        color: 'var(--color-on-surface, #131c28)',
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: elevated ? 'var(--shadow-sm)' : 'none',
        transform: pressed ? 'scale(0.94)' : 'none',
        transition: 'all 0.15s ease',
        ...style,
      })}
    >
      {icon}
    </Pressable>
  );
};
