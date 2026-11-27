import React from 'react';
import { Pressable, Text, ActivityIndicator } from '../rn';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'timber';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  onPress?: (e: any) => void;
  accessibilityLabel?: string;
  style?: React.CSSProperties;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon,
  trailingIcon,
  onPress,
  accessibilityLabel,
  style,
  className,
  type = 'button',
}) => {
  const heightMap = {
    sm: '38px',
    md: '48px',
    lg: '52px',
  };

  const paddingMap = {
    sm: '0 14px',
    md: '0 20px',
    lg: '0 24px',
  };

  const getVariantStyles = (pressed: boolean, hovered: boolean): React.CSSProperties => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: hovered ? 'var(--color-surface-container, #e5eeff)' : 'var(--color-surface-container-low, #eff4ff)',
          color: 'var(--color-on-surface, #131c28)',
          border: '1px solid var(--color-border-delicate, #e2e0d8)',
        };
      case 'timber':
        return {
          backgroundColor: 'var(--color-secondary-container, #fecea1)',
          color: 'var(--color-on-secondary-container, #795632)',
          border: 'none',
        };
      case 'outline':
        return {
          backgroundColor: hovered ? 'rgba(63, 107, 90, 0.06)' : 'transparent',
          color: 'var(--color-primary, #3F6B5A)',
          border: '1.5px solid var(--color-primary, #3F6B5A)',
        };
      case 'ghost':
        return {
          backgroundColor: hovered ? 'rgba(63, 107, 90, 0.08)' : 'transparent',
          color: 'var(--color-primary, #3F6B5A)',
          border: 'none',
        };
      case 'primary':
      default:
        return {
          backgroundColor: pressed
            ? 'var(--color-primary-dark, #265343)'
            : hovered
            ? '#345a4b'
            : 'var(--color-primary, #3F6B5A)',
          color: 'var(--color-on-primary, #ffffff)',
          border: 'none',
          boxShadow: hovered ? '0 4px 14px rgba(63, 107, 90, 0.28)' : 'var(--shadow-sm)',
        };
    }
  };

  return (
    <Pressable
      type={type}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel={accessibilityLabel}
      className={className}
      style={({ pressed, hovered }) => ({
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: fullWidth ? '100%' : 'auto',
        minHeight: '44px', // Touch target minimum 44px
        height: heightMap[size],
        padding: paddingMap[size],
        borderRadius: 'var(--radius-btn, 14px)',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transform: pressed && !disabled && !loading ? 'scale(0.98)' : 'none',
        transition: 'all 0.18s ease',
        boxSizing: 'border-box',
        ...getVariantStyles(pressed, hovered),
        ...style,
      })}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#ffffff' : 'var(--color-primary)'}
        />
      ) : (
        <>
          {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
          <Text
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: size === 'sm' ? '13px' : '15px',
              fontWeight: 600,
              color: 'inherit',
              letterSpacing: '-0.01em',
              lineHeight: '1',
            }}
          >
            {children}
          </Text>
          {trailingIcon && <span style={{ display: 'flex', alignItems: 'center' }}>{trailingIcon}</span>}
        </>
      )}
    </Pressable>
  );
};
