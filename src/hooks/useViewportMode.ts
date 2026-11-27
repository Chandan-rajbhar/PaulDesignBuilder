import { useState, useEffect } from 'react';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export function useViewportMode(): { mode: ViewportMode; width: number; height: number } {
  const [dimensions, setDimensions] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  useEffect(() => {
    function handleResize() {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  let mode: ViewportMode = 'desktop';
  if (dimensions.width < 600) {
    mode = 'mobile';
  } else if (dimensions.width < 1024) {
    mode = 'tablet';
  } else {
    mode = 'desktop';
  }

  return { mode, width: dimensions.width, height: dimensions.height };
}
