import React from 'react';

interface SapuuLogoLockupProps {
  compact?: boolean;
  className?: string;
}

export const SapuuLogoLockup: React.FC<SapuuLogoLockupProps> = ({
  compact = false,
  className = '',
}) => {
  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-2.5 select-none min-w-0 ${className}`}
    >
      {/* Crisp miniature 6-gem floral emblem */}
      <svg
        viewBox="0 0 40 40"
        className={compact ? 'w-8 h-8 shrink-0' : 'w-9 h-9 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          stroke="#B88A3B"
          strokeWidth="0.9"
          strokeOpacity="0.38"
        />
        <g transform="translate(20, 20)">
          {[
            { angle: -90, fill: '#8B2332' },
            { angle: -30, fill: '#B7728C' },
            { angle: 30, fill: '#C87632' },
            { angle: 90, fill: '#5B7A88' },
            { angle: 150, fill: '#8FA354' },
            { angle: 210, fill: '#DFB454' },
          ].map((p, i) => (
            <g key={i} transform={`rotate(${p.angle}) translate(8.5, 0)`}>
              <path
                d="M-5.8 0 C-2.5 -2.7, 2.5 -2.7, 5.8 0 C2.5 2.7, -2.5 2.7, -5.8 0 Z"
                fill={p.fill}
                stroke="#B88A3B"
                strokeWidth="0.75"
              />
            </g>
          ))}
          <circle
            cx="0"
            cy="0"
            r="3.2"
            fill="#FFFDFB"
            stroke="#B88A3B"
            strokeWidth="0.9"
          />
        </g>
      </svg>

      {/* Brand Wordmark */}
      <div className="flex flex-col items-start leading-none min-w-0">
        <span
          className={`font-serif font-semibold tracking-tight text-[#B88A3B] ${
            compact ? 'text-xl sm:text-2xl' : 'text-[28px]'
          }`}
          style={{ lineHeight: 0.92 }}
        >
          Sapuu
        </span>
        <span className="mt-1 text-[9px] font-sans font-medium uppercase tracking-[0.28em] sm:tracking-[0.34em] text-[#9E7329]">
          JEWELLERY
        </span>
      </div>
    </div>
  );
};
