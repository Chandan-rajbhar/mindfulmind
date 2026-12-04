import { useCallback, useRef, useState } from 'react';

/**
 * Simple toast queue with automatic dismissal.
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});

  const dismissToast = useCallback((id) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message, tone = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      timersRef.current[id] = setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  return { toasts, showToast, dismissToast };
}
