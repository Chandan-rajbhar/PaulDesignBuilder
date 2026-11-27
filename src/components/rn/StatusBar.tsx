import React from 'react';

export interface StatusBarProps {
  barStyle?: 'light-content' | 'dark-content';
  backgroundColor?: string;
  hidden?: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = () => {
  // Web wrapper: meta theme-color or status bar component inside DeviceFrame
  return null;
};
