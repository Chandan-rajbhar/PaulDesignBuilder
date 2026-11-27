import React from 'react';

type NamedStyles<T> = { [P in keyof T]: React.CSSProperties };

export const StyleSheet = {
  create<T extends NamedStyles<T> | NamedStyles<any>>(styles: T): T {
    return styles;
  },
  flatten(style: any): React.CSSProperties {
    if (!style) return {};
    if (Array.isArray(style)) {
      return style.reduce((acc, s) => Object.assign(acc, s || {}), {});
    }
    return style;
  },
};
