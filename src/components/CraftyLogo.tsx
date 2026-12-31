import React from 'react';

interface CraftyLogoProps {
  compact?: boolean;
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Original geometric Crafty emblem: a layered isometric craft-cube & spark-frame monogram
 * representing indie builders assembling and shipping prototypes.
 */
export const CraftyEmblem: React.FC<{ className?: string }> = ({
  className = 'h-8 w-8',
}) => (
  <div
    className={`ig-gradient flex items-center justify-center rounded-[10px] text-white shadow-xs shrink-0 ${className}`}
    aria-hidden="true"
  >
    <svg
      className="h-[62%] w-[62%]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Isometric craft cube + open top spark facet */}
      <path d="M12 2.5 20.5 7.25v9.5L12 21.5 3.5 16.75v-9.5L12 2.5Z" />
      <path d="M12 12 20.5 7.25" />
      <path d="M12 12v9.5" />
      <path d="M12 12 3.5 7.25" />
      <path d="M12 6.2 14.8 7.8 12 9.4 9.2 7.8 12 6.2Z" fill="currentColor" stroke="none" />
    </svg>
  </div>
);

export const CraftyLogo: React.FC<CraftyLogoProps> = ({
  compact = false,
  showTagline = false,
  size = 'md',
}) => {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <CraftyEmblem className={size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'} />
      {!compact && (
        <div className="flex flex-col leading-none min-w-0">
          <span
            className={`font-logo tracking-normal text-[#262626] whitespace-nowrap ${
              size === 'sm' ? 'text-[26px] leading-[0.95]' : 'text-[29px] leading-[0.95]'
            }`}
          >
            Crafty
          </span>
          {showTagline && (
            <span className="text-[11px] font-medium text-[#737373] mt-0.5 whitespace-nowrap">
              Shipped by vibe. Discovered by teams.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
