import React, { useState } from 'react';

interface LuxuryImageProps {
  src?: string;
  alt: string;
  className?: string;
  badgeText?: string;
}

/**
 * Renders high-resolution jewellery photography with an automatic luxury SVG
 * gemstone fallback if any external CDN image fails or is offline.
 */
export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  badgeText,
}) => {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-radial-blush text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-24 h-24 opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="#B88A3B"
            strokeWidth="1"
            strokeDasharray="3 4"
            strokeOpacity="0.45"
          />
          <g transform="translate(60, 60)">
            {[
              { angle: -90, fill: '#8B2332' },
              { angle: -30, fill: '#B7728C' },
              { angle: 30, fill: '#C87632' },
              { angle: 90, fill: '#5B7A88' },
              { angle: 150, fill: '#8FA354' },
              { angle: 210, fill: '#DFB454' },
            ].map((p, i) => (
              <g key={i} transform={`rotate(${p.angle}) translate(20, 0)`}>
                <path
                  d="M-13 0 C-6 -6, 6 -6, 13 0 C6 6, -6 6, -13 0 Z"
                  fill={p.fill}
                  stroke="#B88A3B"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            <circle
              cx="0"
              cy="0"
              r="7.5"
              fill="#FFFDFB"
              stroke="#B88A3B"
              strokeWidth="1.4"
            />
          </g>
        </svg>
        <span className="mt-2 font-serif text-sm tracking-wide text-[#5E4E47] line-clamp-1">
          {badgeText || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
