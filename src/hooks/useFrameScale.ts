import { useState, useEffect, RefObject } from 'react';
import { deviceConfig } from '../config/device';

export function useFrameScale(containerRef?: RefObject<HTMLElement>): number {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function calculateScale() {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      if (windowWidth < deviceConfig.breakpoints.desktopFrameMin) {
        setScale(1);
        return;
      }

      // Total outer dimensions of Redmi 12 5G frame including bezels and side buttons
      const totalFrameWidth = deviceConfig.logicalWidth + deviceConfig.bezel.side * 2 + 12; // 425px
      const totalFrameHeight = deviceConfig.logicalHeight + deviceConfig.bezel.top + deviceConfig.bezel.bottom + 8; // 931px

      // Reserve comfortable padding around the phone on desktop
      const verticalPadding = 32;
      const horizontalPadding = 32;

      const availableWidth = windowWidth - horizontalPadding;
      const availableHeight = windowHeight - verticalPadding;

      const scaleX = availableWidth / totalFrameWidth;
      const scaleY = availableHeight / totalFrameHeight;

      // Fit within screen bounds without page scrolling, capped at 1.05
      const calculatedScale = Math.min(scaleX, scaleY, 1.0);
      setScale(Math.max(calculatedScale, 0.5));
    }

    calculateScale();
    window.addEventListener('resize', calculateScale, { passive: true });
    return () => window.removeEventListener('resize', calculateScale);
  }, [containerRef]);

  return scale;
}
