import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { Confidence } from '../data/types';
import './Badge.css';

export function Badge({ confidence, children }: { confidence: Confidence; children: ReactNode }) {
  return <span className={`badge badge--${confidence}`}>{children}</span>;
}

/** Text-only button for evidence links, e.g. "6 quotes, 2 metrics". */
export function Chip({ type = 'button', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`chip ${className}`.trim()} {...rest} />;
}
