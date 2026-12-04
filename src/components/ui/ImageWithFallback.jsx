import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Image wrapper enforcing explicit width/height, lazy/eager loading,
 * object-cover, and a calm placeholder fallback if an image fails.
 */
export default function ImageWithFallback({
  src,
  alt,
  width,
  height,
  eager = false,
  className = '',
  containerClassName = '',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-beige text-on-surface-muted ${containerClassName} ${className}`}
      >
        <ImageIcon className="w-6 h-6 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
