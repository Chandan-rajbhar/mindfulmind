import React from 'react';

/**
 * Shared accessible button aligned to Stitch pill and circular icon tokens.
 * Minimum 40px tap target across all variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-gutter-xs font-label transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary: 'rounded-full bg-accent text-on-accent shadow-sm hover:opacity-90',
    navy: 'rounded-full bg-primary text-on-primary shadow-sm hover:opacity-95',
    secondary: 'rounded-full bg-surface-card text-primary shadow-sm hover:bg-surface-beige',
    beige: 'rounded-full bg-surface-beige text-primary hover:bg-secondary-tint',
    icon: 'w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-card text-primary shadow-sm hover:bg-surface-beige',
  };

  const sizes = {
    sm: variant === 'icon' ? '' : 'min-h-[40px] px-gutter-md py-1.5 text-label-md',
    md: variant === 'icon' ? '' : 'min-h-[44px] px-gutter-lg py-2.5 text-label-lg',
    lg: variant === 'icon' ? '' : 'min-h-[48px] px-gutter-xl py-3 text-label-lg',
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
