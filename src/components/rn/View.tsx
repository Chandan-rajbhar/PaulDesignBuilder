import React from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface ViewProps extends BaseRNProps, Omit<React.HTMLAttributes<HTMLDivElement>, 'style'> {
  as?: keyof JSX.IntrinsicElements;
  pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only';
}

export const View = React.forwardRef<HTMLElement, ViewProps>(({
  as: Component = 'div',
  style,
  children,
  accessibilityLabel,
  accessibilityRole,
  pointerEvents,
  className,
  ...rest
}, ref) => {
  const flattened = flattenStyle(style);

  const cssPointerEvents: React.CSSProperties['pointerEvents'] =
    pointerEvents === 'box-none' ? 'none' : pointerEvents === 'box-only' ? 'auto' : pointerEvents;

  const defaultStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    boxSizing: 'border-box',
    position: 'relative',
    ...(cssPointerEvents ? { pointerEvents: cssPointerEvents } : {}),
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

View.displayName = 'RNView';
