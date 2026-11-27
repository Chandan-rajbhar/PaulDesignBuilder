import React, { useState } from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface PressableStateCallbackType {
  pressed: boolean;
  hovered: boolean;
}

export interface PressableProps extends Omit<BaseRNProps, 'style'>, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  onPress?: (event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  style?: React.CSSProperties | ((state: PressableStateCallbackType) => React.CSSProperties) | (React.CSSProperties | undefined)[];
}

export const Pressable = React.forwardRef<HTMLButtonElement, PressableProps>(({
  onPress,
  disabled = false,
  style,
  children,
  accessibilityLabel,
  accessibilityRole = 'button',
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  onKeyDown,
  className,
  ...rest
}, ref) => {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const resolvedStyle = typeof style === 'function'
    ? style({ pressed, hovered })
    : flattenStyle(style as any);

  const defaultStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 'none',
    padding: 0,
    margin: 0,
    cursor: disabled ? 'not-allowed' : 'pointer',
    touchAction: 'manipulation',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    transition: 'transform 0.15s ease, opacity 0.15s ease, background-color 0.15s ease',
    opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
    transform: pressed && !disabled ? 'scale(0.98)' : 'none',
    boxSizing: 'border-box',
    ...resolvedStyle,
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.key === ' ') e.preventDefault();
      onPress?.(e);
    }
    onKeyDown?.(e);
  };

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      aria-label={accessibilityLabel}
      role={accessibilityRole}
      style={defaultStyle}
      className={className}
      onClick={(e) => {
        if (!disabled && onPress) {
          onPress(e);
        }
      }}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        setPressed(false);
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        if (!disabled) setPressed(true);
        onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        setPressed(false);
        onMouseUp?.(e);
      }}
      onTouchStart={() => {
        if (!disabled) setPressed(true);
      }}
      onTouchEnd={() => {
        setPressed(false);
      }}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {typeof children === 'function' ? (children as any)({ pressed, hovered }) : children}
    </button>
  );
});

Pressable.displayName = 'RNPressable';
