import { memo, type ReactNode } from 'react';

interface EmptyStateProps {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'warning';
}

const toneClasses: Record<NonNullable<EmptyStateProps['tone']>, string> = {
  neutral: 'border-zinc-200 bg-zinc-50 text-zinc-800',
  success: 'border-emerald-700 bg-emerald-50 text-emerald-950',
  warning: 'border-amber-700 bg-amber-50 text-amber-950'
};

function EmptyStateComponent({ children, tone = 'neutral' }: EmptyStateProps) {
  return <p className={`rounded-lg border p-3 text-sm font-bold ${toneClasses[tone]}`}>{children}</p>;
}

export const EmptyState = memo(EmptyStateComponent);
