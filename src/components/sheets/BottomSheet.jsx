import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

/**
 * Reusable BottomSheet rendered into #app-shell via ReactDOM.createPortal.
 * Uses position: absolute so it stays strictly inside the phone frame on desktop.
 * Flex-column structure with max-height 92%, sticky header & footer, and scrollable body.
 */
export default function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}) {
  const [dragOffset, setDragOffset] = useState(0);
  const startYRef = useRef(null);
  const portalTarget =
    typeof document !== 'undefined' ? document.getElementById('app-shell') : null;

  useEffect(() => {
    if (!open) return;
    setDragOffset(0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || !portalTarget) return null;

  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (startYRef.current === null) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) {
      setDragOffset(delta);
    }
  };

  const handleTouchEnd = () => {
    if (dragOffset > 90) {
      onClose();
    } else {
      setDragOffset(0);
    }
    startYRef.current = null;
  };

  return ReactDOM.createPortal(
    <>
      {/* Backdrop z-60 */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 z-[60] bg-scrim/50 backdrop-blur-[2px] transition-opacity duration-200"
      />

      {/* Sheet z-70 */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          transform: dragOffset > 0 ? `translateY(${dragOffset}px)` : undefined,
        }}
        className="absolute bottom-0 left-0 right-0 z-[70] max-h-[92%] w-full rounded-t-[24px] bg-surface-card shadow-soft flex flex-col overflow-hidden transition-transform duration-200 ease-out"
      >
        {/* Fixed Header (handle + title) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="shrink-0 px-gutter-lg pt-3 pb-gutter-sm border-b border-outline bg-surface-card"
        >
          <div className="w-10 h-1 rounded-full bg-outline mx-auto mb-3" />
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="min-w-0">
              <h2 className="font-headline text-headline-md text-primary text-balance">
                {title}
              </h2>
              {subtitle && (
                <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-beige text-primary inline-flex items-center justify-center hover:bg-secondary-tint shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Middle */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-gutter-lg py-gutter-md">
          {children}
        </div>

        {/* Fixed Footer */}
        {footer && (
          <div
            style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
            className="shrink-0 border-t border-outline bg-surface-card px-gutter-lg pt-3"
          >
            {footer}
          </div>
        )}
      </div>
    </>,
    portalTarget
  );
}
