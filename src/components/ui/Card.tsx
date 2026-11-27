import React from 'react';
import { View, ViewProps } from '../rn';

export interface CardProps extends ViewProps {
  elevated?: boolean;
  padding?: string | number;
  radius?: string | number;
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLElement, CardProps>(({
  elevated = false,
  padding = '16px',
  radius = 'var(--radius-card, 16px)',
  interactive = false,
  style,
  children,
  className,
  ...rest
}, ref) => {
  return (
    <View
      ref={ref}
      style={{
        backgroundColor: 'var(--color-surface-container-lowest, #ffffff)',
        borderRadius: radius,
        border: '1px solid var(--color-border-delicate, #e2e0d8)',
        boxShadow: elevated ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        padding,
        transition: interactive ? 'transform 0.2s ease, box-shadow 0.2s ease' : undefined,
        cursor: interactive ? 'pointer' : undefined,
        ...(Array.isArray(style) ? Object.assign({}, ...style) : style),
      }}
      className={className}
      {...rest}
    >
      {children}
    </View>
  );
});

Card.displayName = 'UICard';
