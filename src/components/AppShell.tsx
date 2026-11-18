import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import './AppShell.css';

export type NavSection = 'leads' | 'discovery' | 'connectors';

const NAV: { id: NavSection; label: string; to: string }[] = [
  { id: 'leads', label: 'Leads', to: '/' },
  { id: 'discovery', label: 'Discovery', to: '/discovery' },
  { id: 'connectors', label: 'Connectors', to: '/connections' },
];

export function Sidebar({ active }: { active: NavSection }) {
  return (
    <aside className="sidebar">
      <span className="sidebar__wordmark">PM Copilot</span>
      <nav className="sidebar__nav" aria-label="Main">
        {NAV.map((n) => (
          <NavLink
            key={n.id}
            to={n.to}
            className={`sidebar__item${n.id === active ? ' sidebar__item--active' : ''}`}
            aria-current={n.id === active ? 'page' : undefined}
          >
            {n.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

/** Sidebar + centered content column. `active` highlights a nav item (a lead page keeps "Leads" lit). */
export function AppShell({ active, children }: { active: NavSection; children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar active={active} />
      <main className="app-shell__content">
        <div className="app-shell__main">{children}</div>
      </main>
    </div>
  );
}
