import { useEffect } from 'react';

const FRAME_HEIGHT = 844;

/**
 * Keeps mobile/tablet `--app-h` synced with `visualViewport.height` (no vh/dvh units)
 * and computes `--frame-scale` for desktop (min-width: 1025px, hover: hover, pointer: fine).
 */
export function useAppShellLayout() {
  useEffect(() => {
    const root = document.documentElement;

    const updateMetrics = () => {
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      root.style.setProperty('--app-h', `${Math.round(vh)}px`);

      const scale = Math.min(0.88, Math.max(0.55, (window.innerHeight - 40) / FRAME_HEIGHT));
      root.style.setProperty('--frame-scale', scale.toFixed(4));
    };

    updateMetrics();

    window.addEventListener('resize', updateMetrics);
    window.addEventListener('orientationchange', updateMetrics);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', updateMetrics);
    }

    return () => {
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('orientationchange', updateMetrics);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', updateMetrics);
      }
    };
  }, []);
}
