import { memo } from 'react';

interface LoadingSpinnerProps {
  label?: string;
}

function LoadingSpinnerComponent({ label = 'Loading' }: LoadingSpinnerProps) {
  return (
    <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-900" role="status" aria-live="polite">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-800" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export const LoadingSpinner = memo(LoadingSpinnerComponent);
