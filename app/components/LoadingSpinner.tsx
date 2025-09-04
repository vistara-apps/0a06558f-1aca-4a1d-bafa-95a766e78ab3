'use client';

interface LoadingSpinnerProps {
  variant?: 'fullScreen' | 'inline';
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingSpinner({ variant = 'inline', size = 'md' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const spinner = (
    <div className={`${sizeClasses[size]} animate-spin`}>
      <svg
        className="w-full h-full text-primary"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );

  if (variant === 'fullScreen') {
    return (
      <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="card p-xl">
          <div className="flex flex-col items-center space-y-md">
            {spinner}
            <p className="text-body">Generating your AI ads...</p>
          </div>
        </div>
      </div>
    );
  }

  return spinner;
}
