import type { ReactNode } from 'react';
import './Stat.css';

export function StatGrid({ columns = 3, children }: { columns?: 2 | 3; children: ReactNode }) {
  return <dl className={`stat-grid stat-grid--${columns}`}>{children}</dl>;
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="stat">
      <dt className="stat__label">{label}</dt>
      <dd className="stat__value">{value}</dd>
    </div>
  );
}
