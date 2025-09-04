'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
  variant?: 'default' | 'disabled' | 'loading';
}

export function PrimaryButton({ 
  children, 
  loading = false, 
  variant = 'default',
  disabled,
  className = '',
  ...props 
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading || variant === 'disabled';

  return (
    <button
      className={`btn-primary w-full flex items-center justify-center space-x-2 ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {loading && <LoadingSpinner variant="inline" />}
      <span>{children}</span>
    </button>
  );
}
