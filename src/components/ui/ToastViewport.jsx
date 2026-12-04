import React from 'react';
import { Check, Info, X } from 'lucide-react';

/**
 * Floating toast container rendered absolutely inside #app-shell (z-80).
 */
export default function ToastViewport({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none absolute top-3 left-4 right-4 z-[80] flex flex-col items-center gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto w-full max-w-[340px] rounded-full bg-primary text-on-primary px-4 py-2.5 shadow-soft flex items-center justify-between gap-2 text-body-sm font-label"
        >
          <span className="flex items-center gap-2 min-w-0">
            {toast.tone === 'success' ? (
              <Check className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 shrink-0 text-secondary" aria-hidden="true" />
            )}
            <span className="truncate">{toast.message}</span>
          </span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-full inline-flex items-center justify-center hover:bg-white/10 shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
