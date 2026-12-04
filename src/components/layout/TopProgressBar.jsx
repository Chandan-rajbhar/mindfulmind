import React from 'react';

/**
 * Subtle top transition indicator bar inside #app-shell.
 */
export default function TopProgressBar({ active }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-50 overflow-hidden transition-opacity duration-200 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="h-full w-full bg-gradient-to-r from-secondary via-accent to-primary animate-pulse" />
    </div>
  );
}
