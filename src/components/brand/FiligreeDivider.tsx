import React from 'react';

interface FiligreeDividerProps {
  className?: string;
  compact?: boolean;
}

/**
 * Signature Sapuu Jewellery divider inspired by the brand crest:
 * a 6-color marquise Sri Lankan gemstone flower (garnet, amber, yellow sapphire,
 * peridot, slate blue sapphire, mauve pink sapphire) with a diamond heart and
 * twin faceted emerald leaves along an 18K gold vine.
 */
export const FiligreeDivider: React.FC<FiligreeDividerProps> = ({
  className = '',
  compact = false,
}) => {
  const petalAngles = [
    { angle: -90, fill: '#8B2332', highlight: '#B54252', label: 'Garnet' },
    { angle: -30, fill: '#B7728C', highlight: '#D89DB3', label: 'Mauve Sapphire' },
    { angle: 30, fill: '#C87632', highlight: '#E59C58', label: 'Amber Sapphire' },
    { angle: 90, fill: '#5B7A88', highlight: '#84A3B1', label: 'Slate Blue Sapphire' },
    { angle: 150, fill: '#8FA354', highlight: '#B4C779', label: 'Peridot' },
    { angle: 210, fill: '#DFB454', highlight: '#F4D380', label: 'Yellow Sapphire' },
  ];

  return (
    <div
      className={`flex items-center justify-center w-full max-w-full overflow-x-clip select-none ${
        compact ? 'my-4' : 'my-8'
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 44"
        className={compact ? 'w-60 max-w-full h-8' : 'w-80 sm:w-96 max-w-full h-10'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="sapuuGoldLineL" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B88A3B" stopOpacity="0" />
            <stop offset="60%" stopColor="#C9A154" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B88A3B" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="sapuuGoldLineR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B88A3B" stopOpacity="1" />
            <stop offset="40%" stopColor="#C9A154" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B88A3B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sapuuGoldStem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7B265" />
            <stop offset="50%" stopColor="#B88A3B" />
            <stop offset="100%" stopColor="#9E7329" />
          </linearGradient>
        </defs>

        {/* Left gold vine */}
        <path
          d="M12 22 C65 22, 105 16, 148 22 C164 24, 176 22, 188 22"
          stroke="url(#sapuuGoldLineL)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right gold vine */}
        <path
          d="M232 22 C244 22, 256 24, 272 22 C315 16, 355 22, 408 22"
          stroke="url(#sapuuGoldLineR)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Left faceted emerald leaf */}
        <g transform="translate(166, 20) rotate(-22)">
          <path
            d="M-11 0 C-5 -4.2, 5 -4.2, 11 0 C5 4.2, -5 4.2, -11 0 Z"
            fill="#2E6F4E"
            stroke="#B88A3B"
            strokeWidth="0.9"
          />
          <path
            d="M-9 0 L9 0 M0 -3.2 L0 3.2"
            stroke="#6CB58E"
            strokeWidth="0.55"
            strokeOpacity="0.7"
          />
        </g>

        {/* Outer left small emerald leaf */}
        <g transform="translate(128, 21) rotate(16)">
          <path
            d="M-7 0 C-3 -2.8, 3 -2.8, 7 0 C3 2.8, -3 2.8, -7 0 Z"
            fill="#2E6F4E"
            stroke="#B88A3B"
            strokeWidth="0.75"
          />
        </g>

        {/* Right faceted emerald leaf */}
        <g transform="translate(254, 20) rotate(22)">
          <path
            d="M-11 0 C-5 -4.2, 5 -4.2, 11 0 C5 4.2, -5 4.2, -11 0 Z"
            fill="#2E6F4E"
            stroke="#B88A3B"
            strokeWidth="0.9"
          />
          <path
            d="M-9 0 L9 0 M0 -3.2 L0 3.2"
            stroke="#6CB58E"
            strokeWidth="0.55"
            strokeOpacity="0.7"
          />
        </g>

        {/* Outer right small emerald leaf */}
        <g transform="translate(292, 21) rotate(-16)">
          <path
            d="M-7 0 C-3 -2.8, 3 -2.8, 7 0 C3 2.8, -3 2.8, -7 0 Z"
            fill="#2E6F4E"
            stroke="#B88A3B"
            strokeWidth="0.75"
          />
        </g>

        {/* Central 6-color marquise gemstone flower */}
        <g transform="translate(210, 22)">
          {petalAngles.map((petal) => (
            <g
              key={petal.label}
              transform={`rotate(${petal.angle}) translate(8.5, 0)`}
            >
              <path
                d="M-6.8 0 C-3 -3.2, 3 -3.2, 6.8 0 C3 3.2, -3 3.2, -6.8 0 Z"
                fill={petal.fill}
                stroke="url(#sapuuGoldStem)"
                strokeWidth="0.85"
              />
              <path
                d="M-4.5 -0.8 L3.5 -0.8"
                stroke={petal.highlight}
                strokeWidth="0.7"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </g>
          ))}
          {/* Diamond heart */}
          <circle
            cx="0"
            cy="0"
            r="3.6"
            fill="#FFFDFB"
            stroke="#B88A3B"
            strokeWidth="0.95"
          />
          <path
            d="M-2.2 0 L0 -2.2 L2.2 0 L0 2.2 Z"
            fill="#F9E6E2"
            stroke="#D7B265"
            strokeWidth="0.4"
          />
        </g>
      </svg>
    </div>
  );
};
