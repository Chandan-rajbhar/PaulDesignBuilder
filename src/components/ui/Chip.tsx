import React from 'react';
import { Pressable, Text } from '../rn';

export interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  count?: number;
  icon?: React.ReactNode;
  size?: 'sm' | 'md';
  accessibilityLabel?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  active = false,
  onPress,
  count,
  icon,
  size = 'md',
  accessibilityLabel,
}) => {
  const isSm = size === 'sm';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || `${label} filter`}
      style={({ pressed, hovered }) => ({
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        height: isSm ? '30px' : '36px',
        paddingLeft: isSm ? '12px' : '16px',
        paddingRight: isSm ? '12px' : '16px',
        borderRadius: '9999px',
        backgroundColor: active
          ? 'var(--color-primary, #3F6B5A)'
          : hovered
          ? 'var(--color-surface-container, #e5eeff)'
          : 'var(--color-surface-container-low, #eff4ff)',
        color: active
          ? 'var(--color-on-primary, #ffffff)'
          : 'var(--color-on-surface-variant, #414944)',
        border: active
          ? '1px solid transparent'
          : '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: active ? 'var(--shadow-sm)' : 'none',
        flexShrink: 0,
        transform: pressed ? 'scale(0.96)' : 'none',
        transition: 'all 0.15s ease',
      })}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <Text
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: isSm ? '12px' : '13px',
          fontWeight: active ? 600 : 500,
          color: 'inherit',
          lineHeight: '1',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
        {count !== undefined && (
          <span
            style={{
              marginLeft: '5px',
              fontSize: '11px',
              opacity: active ? 0.9 : 0.7,
              fontWeight: 600,
            }}
          >
            ({count})
          </span>
        )}
      </Text>
    </Pressable>
  );
};
