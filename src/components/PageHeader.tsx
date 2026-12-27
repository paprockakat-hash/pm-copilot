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
  /** Adds a breadcrumb that leads to the parent page. */
  parent?: { label: string; to: string };
}

export function PageHeader({ title, subtitle, compactSubtitle, wideSubtitle, actions, parent }: PageHeaderProps) {
  const subtitleClass = `page-header__subtitle${compactSubtitle ? ' page-header__subtitle--compact' : ''}${wideSubtitle ? ' page-header__subtitle--wide' : ''}`;
  return (
    <header className="page-header">
      <div className="page-header__text">
        {parent && (
          <nav aria-label="Breadcrumb">
            <ol className="page-header__breadcrumb">
              <li><Link to={parent.to}>{parent.label}</Link></li>
              <li aria-hidden="true" className="page-header__sep">/</li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
        )}
        <h1 className="h1">{title}</h1>
        <p className={subtitleClass}>{subtitle}</p>
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
