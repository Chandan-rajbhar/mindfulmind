import React from 'react';

/**
 * Pill filter or emotion chip matching Stitch chip-action / chip-filter-active.
 */
export default function Chip({
  label,
  active = false,
  tone = 'accent',
  onClick,
  className = '',
}) {
  const activeStyle =
    tone === 'primary'
      ? 'bg-primary text-on-primary'
      : tone === 'secondary'
      ? 'bg-secondary-tint text-on-secondary-tint'
      : 'bg-accent text-on-accent';

  const inactiveStyle = 'bg-surface-beige text-on-surface hover:bg-secondary-tint';

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 inline-flex items-center justify-center min-h-[40px] rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors duration-150 ease-out ${
        active ? activeStyle : inactiveStyle
      } ${className}`}
    >
      {label}
    </button>
  );
}
