import React from 'react';

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export function PrimaryButton({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: PrimaryButtonProps) {
  const baseClasses = `relative overflow-hidden group py-3 px-6 rounded-full text-[var(--color-on-primary)] font-medium text-[15px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] shadow-[var(--shadow-ambient)] transition-all duration-300 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 ${fullWidth ? 'w-full' : ''} ${className}`;
  
  const variants = {
    primary: 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] text-[var(--color-on-primary)]',
    secondary: 'bg-[var(--color-secondary-container)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-fixed-dim)]',
    ghost: 'bg-transparent text-[var(--color-tertiary)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
