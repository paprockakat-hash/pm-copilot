import type { ReactNode } from 'react';
import { Link } from 'react-router';
import './PageHeader.css';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  /** Smaller caption-sized subtitle (Leads page). */
  compactSubtitle?: boolean;
  /** Wider subtitle (Connections page). */
  wideSubtitle?: boolean;
  actions?: ReactNode;
  /** Adds a back button that leads to the parent page. */
  parent?: { label: string; to: string };
}

export function PageHeader({ title, subtitle, compactSubtitle, wideSubtitle, actions, parent }: PageHeaderProps) {
  const subtitleClass = `page-header__subtitle${compactSubtitle ? ' page-header__subtitle--compact' : ''}${wideSubtitle ? ' page-header__subtitle--wide' : ''}`;
  return (
    <header className="page-header">
      <div className="page-header__title-row">
        {parent && (
          <Link to={parent.to} className="page-header__back" aria-label={`Back to ${parent.label}`}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 13L5 8L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
        <div className="page-header__text">
          <h1 className="h1">{title}</h1>
          <p className={subtitleClass}>{subtitle}</p>
        </div>
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
