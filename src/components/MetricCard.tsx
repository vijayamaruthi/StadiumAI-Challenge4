import { memo } from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  helper: string;
}

function MetricCardComponent({ label, value, helper }: MetricCardProps) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-4 shadow-panel">
      <p className="text-sm font-medium text-zinc-600">{label}</p>
      <p className="mt-2 text-2xl font-black text-ink">{value}</p>
      <p className="mt-1 text-sm text-zinc-600">{helper}</p>
    </article>
  );
}

export const MetricCard = memo(MetricCardComponent);
