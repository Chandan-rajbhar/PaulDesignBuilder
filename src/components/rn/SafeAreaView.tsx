import React from 'react';
import { View, ViewProps } from './View';
import { flattenStyle } from './types';

export interface SafeAreaViewProps extends ViewProps {
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const SafeAreaView = React.forwardRef<HTMLElement, SafeAreaViewProps>(({
  edges = ['top', 'bottom'],
  style,
  children,
  ...rest
}, ref) => {
  const flattened = flattenStyle(style);

  const safeStyle: React.CSSProperties = {
    flex: 1,
    paddingTop: edges.includes('top') ? 'var(--safe-top, env(safe-area-inset-top, 0px))' : undefined,
    paddingBottom: edges.includes('bottom') ? 'var(--safe-bottom, env(safe-area-inset-bottom, 0px))' : undefined,
    paddingLeft: edges.includes('left') ? 'env(safe-area-inset-left, 0px)' : undefined,
    paddingRight: edges.includes('right') ? 'env(safe-area-inset-right, 0px)' : undefined,
    ...flattened,
  };

  return (
    <View ref={ref} style={safeStyle} {...rest}>
      {children}
    </View>
  );
});

SafeAreaView.displayName = 'RNSafeAreaView';
