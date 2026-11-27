import React from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface ScrollViewProps extends BaseRNProps {
  horizontal?: boolean;
  showsHorizontalScrollIndicator?: boolean;
  showsVerticalScrollIndicator?: boolean;
  contentContainerStyle?: React.CSSProperties | (React.CSSProperties | undefined)[];
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  className?: string;
}

export const ScrollView = React.forwardRef<HTMLDivElement, ScrollViewProps>(({
  horizontal = false,
  showsHorizontalScrollIndicator = false,
  showsVerticalScrollIndicator = false,
  contentContainerStyle,
  style,
  children,
  accessibilityLabel,
  accessibilityRole,
  onScroll,
  className,
}, ref) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: horizontal ? 'row' : 'column',
    overflowX: horizontal ? 'auto' : 'hidden',
    overflowY: horizontal ? 'hidden' : 'auto',
    WebkitOverflowScrolling: 'touch',
    position: 'relative',
    boxSizing: 'border-box',
    width: '100%',
    scrollbarWidth: (!showsHorizontalScrollIndicator && !showsVerticalScrollIndicator) ? 'none' : 'auto',
    msOverflowStyle: (!showsHorizontalScrollIndicator && !showsVerticalScrollIndicator) ? 'none' : 'auto',
    ...flattenStyle(style),
  };

  const innerContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: horizontal ? 'row' : 'column',
    boxSizing: 'border-box',
    minWidth: horizontal ? 'max-content' : '100%',
    minHeight: horizontal ? '100%' : 'max-content',
    ...flattenStyle(contentContainerStyle),
  };

  return (
    <div
      ref={ref}
      aria-label={accessibilityLabel}
      role={accessibilityRole}
      style={containerStyle}
      onScroll={onScroll}
      className={className}
    >
      <div style={innerContentStyle}>
        {children}
      </div>
    </div>
  );
});

ScrollView.displayName = 'RNScrollView';
