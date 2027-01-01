import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { TopBar } from './TopBar';
import './AppShell.css';

export type NavSection = 'leads' | 'discovery' | 'connectors';

const stroke = { stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const NAV: { id: NavSection; label: string; to: string; icon: ReactNode }[] = [
  { id: 'leads', label: 'Leads', to: '/', icon: <path d="M4 14V2.5M4 3H12L10.5 5.75L12 8.5H4" {...stroke} /> },
  {
    id: 'discovery', label: 'Discovery', to: '/discovery',
    icon: <><circle cx="8" cy="8" r="6" {...stroke} /><path d="M10.5 5.5L9.1 9.1L5.5 10.5L6.9 6.9Z" {...stroke} /></>,
  },
  { id: 'connectors', label: 'Connectors', to: '/connections', icon: <path d="M6 2V5M10 2V5M4 5H12V7.5A4 4 0 0 1 4 7.5V5ZM8 11.5V14" {...stroke} /> },
];

/** The signalwise mark: three nested quarter circles. */
function LogoMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path className="sidebar__logo-outer" d="M0 0A24 24 0 0 1 24 24H0Z" />
      <path className="sidebar__logo-mid" d="M0 8A16 16 0 0 1 16 24H0Z" />
      <path className="sidebar__logo-inner" d="M0 16A8 8 0 0 1 8 24H0Z" />
    </svg>
  );
}

export function Sidebar({ active }: { active: NavSection }) {
  return (
    <aside className="sidebar">
      <span className="sidebar__wordmark"><LogoMark />signalwise</span>
      <nav className="sidebar__nav" aria-label="Main">
        {NAV.map((n) => (
          <NavLink
            key={n.id}
            to={n.to}
            className={`sidebar__item${n.id === active ? ' sidebar__item--active' : ''}`}
            aria-current={n.id === active ? 'page' : undefined}
          >
            <svg className="sidebar__icon" width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">{n.icon}</svg>
            {n.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

/** Sidebar, then the top bar over a centered content column. `active` highlights a nav item (a lead page keeps "Leads" lit). */
export function AppShell({ active, children }: { active: NavSection; children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar active={active} />
      <div className="app-shell__column">
        <TopBar />
        <main className="app-shell__content">
          <div className="app-shell__main">{children}</div>
        </main>
      </div>
    </div>
  );
}
