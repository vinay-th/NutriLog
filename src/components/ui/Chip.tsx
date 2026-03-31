import React from 'react';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  active?: boolean;
  onRemove?: () => void;
}

export function Chip({ children, active = false, onRemove, className = '', ...props }: ChipProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center whitespace-nowrap px-4 py-1.5 min-h-[32px] 
        rounded-[var(--radius-chip)] text-sm font-medium transition-colors border
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1
        ${active 
          ? 'bg-[var(--color-primary-fixed)] text-[var(--color-primary)] border-transparent' 
          : 'bg-transparent text-[var(--color-on-surface-variant)] border-[var(--color-outline-variant)] hover:bg-[var(--color-surface-container)] hover:border-[var(--color-outline)]'
        } ${className}
      `}
      type="button"
      {...props}
    >
      {children}
      {onRemove && (
        <span 
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className="ml-2 -mr-1 rounded-full p-0.5 hover:bg-[var(--color-surface-container-high)] inline-flex items-center justify-center transition-colors"
          role="button"
          tabIndex={0}
          aria-label="Remove"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </span>
      )}
    </button>
  );
}
