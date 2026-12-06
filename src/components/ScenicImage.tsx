import { useState } from 'react';

interface ScenicImageProps {
  src: string;
  alt: string;
  fallbackGradient?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders a scenic photograph with a layered atmospheric mountain SVG/gradient
 * fallback whenever the image is loading or unavailable.
 */
export default function ScenicImage({
  src,
  alt,
  fallbackGradient = 'from-[#0D1B2A] via-[#1C3F33] to-[#285646]',
  className = '',
  loading = 'lazy',
}: ScenicImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${fallbackGradient} ${className}`}>
      {/* Stylized alpine ridge fallback visible until load or on image error */}
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
          isLoaded && !hasError ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <defs>
          <linearGradient id="ridgeGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A8CBE4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#07111C" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <circle cx="650" cy="95" r="42" fill="#EC763E" fillOpacity="0.22" />
        <path
          d="M0 320 L130 190 L235 265 L370 140 L515 245 L645 155 L800 285 L800 450 L0 450 Z"
          fill="url(#ridgeGlow)"
        />
        <path
          d="M0 375 L180 265 L320 340 L480 230 L640 320 L800 245 L800 450 L0 450 Z"
          fill="#07111C"
          fillOpacity="0.55"
        />
      </svg>

      {!hasError && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
