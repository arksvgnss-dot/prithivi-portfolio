import React from 'react';

export default function RotatingCircleBadge({ className = '' }) {
  return (
    <div
      className={`relative pointer-events-none select-none opacity-75 dark:opacity-65 text-zinc-700 dark:text-white ${
        className || 'w-[132px] h-[132px]'
      }`}
    >
      <div
        className="w-full h-full animate-spin-slow"
        style={{ willChange: 'transform', transformOrigin: 'center center' }}
      >
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <path
              id="circleBadgePath"
              d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="11.2"
            fontWeight="600"
            letterSpacing="2.35"
            className="font-heading uppercase"
          >
            <textPath href="#circleBadgePath" startOffset="0%" textLength="402">
              • SOFTWARE • AI&amp;VISION • UI/UXDESIGN • IEDC LEAD •
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
