import React from 'react';

export type StyleProp = React.CSSProperties | (React.CSSProperties | undefined | false | null)[];

export interface BaseRNProps {
  style?: StyleProp;
  children?: React.ReactNode;
  accessibilityLabel?: string;
  accessibilityRole?: string;
  id?: string;
  testID?: string;
}

export function flattenStyle(style?: StyleProp): React.CSSProperties {
  if (!style) return {};
  if (Array.isArray(style)) {
    return style.reduce<React.CSSProperties>((acc, s) => {
      if (s) {
        Object.assign(acc, s);
      }
      return acc;
    }, {});
  }
  return style;
}
