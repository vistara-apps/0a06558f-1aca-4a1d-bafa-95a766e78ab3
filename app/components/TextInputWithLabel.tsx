'use client';

import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  label: string;
  id: string;
  variant?: 'default' | 'textarea';
  error?: string;
}

type TextInputProps = BaseProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

type Props = TextInputProps | TextareaProps;

export function TextInputWithLabel({ 
  label, 
  id, 
  variant = 'default', 
  error,
  className = '',
  ...props 
}: Props) {
  const baseClasses = `
    w-full px-4 py-3 rounded-md border-2 border-white/20 bg-surface
    focus:border-primary focus:outline-none focus:ring-0
    text-text-primary placeholder-text-secondary
    transition-colors duration-150
  `;

  const errorClasses = error ? 'border-red-500 focus:border-red-500' : '';

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-text-primary">
        {label}
      </label>
      
      {variant === 'textarea' ? (
        <textarea
          id={id}
          className={`${baseClasses} ${errorClasses} ${className} resize-none`}
          rows={4}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          className={`${baseClasses} ${errorClasses} ${className}`}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
