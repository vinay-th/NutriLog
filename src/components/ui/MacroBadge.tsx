import React from 'react';

type MacroType = 'protein' | 'carbs' | 'fat' | 'fiber' | 'sodium';

interface MacroBadgeProps {
  type: MacroType;
  value: number;
  unit?: string;
  label?: string;
  className?: string;
}

export function MacroBadge({
  type,
  value,
  unit = 'g',
  label,
  className = '',
}: MacroBadgeProps) {
  const getColors = (type: MacroType) => {
    switch (type) {
      case 'protein':
        return 'bg-[#85B7EB] text-[#1a1c1a]'; // Blue
      case 'carbs':
        return 'bg-[#EF9F27] text-[#1a1c1a]'; // Amber
      case 'fat':
        return 'bg-[#F0997B] text-[#1a1c1a]'; // Coral
      case 'fiber':
        return 'bg-[var(--color-primary-fixed)] text-[var(--color-primary)]'; // Light Sage
      case 'sodium':
        return 'bg-[var(--color-surface-container)] text-[var(--color-on-surface-variant)]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getLabel = () => {
    if (label) return label;
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-button)] text-xs font-semibold tracking-wide ${getColors(type)} ${className}`}
    >
      <span className="opacity-80 font-medium uppercase text-[10px]">{getLabel()}</span>
      <span>{value}{unit}</span>
    </span>
  );
}
