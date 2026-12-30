import type { ReactNode } from 'react';
import './EmptyState.css';

interface EmptyStateProps {
  title: string;
  message: string;
  action?: ReactNode;
  /** A line icon on a tinted tile. Given an icon, the state sits on the page without a box. */
  icon?: ReactNode;
}

export function EmptyState({ title, message, action, icon }: EmptyStateProps) {
  return (
    <div className={`empty-state${icon ? ' empty-state--plain' : ''}`}>
      {icon ? (
        <span className="empty-state__tile" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        </span>
      ) : (
        <div className="empty-state__icon" aria-hidden="true" />
      )}
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__message">{message}</p>
      {action}
    </div>
  );
}
