import React from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface TextProps extends BaseRNProps, Omit<React.HTMLAttributes<HTMLElement>, 'style'> {
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label' | 'strong' | 'em';
  numberOfLines?: number;
}

export const Text = React.forwardRef<HTMLElement, TextProps>(({
  as: Component = 'span',
  style,
  children,
  accessibilityLabel,
  accessibilityRole,
  numberOfLines,
  className,
  ...rest
}, ref) => {
  const flattened = flattenStyle(style);

  const lineClampStyle: React.CSSProperties = numberOfLines
    ? {
        display: '-webkit-box',
        WebkitLineClamp: numberOfLines,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }
    : {};

  const defaultStyle: React.CSSProperties = {
    boxSizing: 'border-box',
    ...lineClampStyle,
    ...flattened,
  };

  const Comp = Component as any;

  return (
    <Comp
      ref={ref}
      aria-label={accessibilityLabel}
      role={accessibilityRole}
      style={defaultStyle}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
});

Text.displayName = 'RNText';
