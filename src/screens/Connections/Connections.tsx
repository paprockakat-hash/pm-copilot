import { useState, type ReactNode } from 'react';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Dialog';
import { PageHeader } from '../../components/PageHeader';
import { SourceRow } from '../../components/SourceRow';
import { DEFAULT_SOURCES } from '../../data/sample';
import type { Source } from '../../data/types';
import { usePersistentState } from '../../lib/storage';
import './Connections.css';

export function toggleSource(sources: Source[], id: string): Source[] {
  return sources.map((s) => (s.id === id ? { ...s, connected: !s.connected } : s));
}

const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** The two ways to add a connector. Neither is designed further yet, so they are not clickable. */
const ADD_OPTIONS: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: 'Browse connectors',
    description: 'Pick from the tools your team already uses.',
    icon: <path d="M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM17 14V20M14 17H20" {...stroke} />,
  },
  {
    title: 'Connect your own source',
    description: 'Bring in customer or product signal through an API.',
    icon: <path d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19" {...stroke} />,
  },
];

export function Connections() {
  // "v2": the source list changed shape; anything saved by the earlier version is ignored.
  const [sources, setSources] = usePersistentState<Source[]>('sources.v2', DEFAULT_SOURCES);
  const [adding, setAdding] = useState(false);

  return (
    <AppShell active="connectors">
      <PageHeader
        title="Connectors"
        subtitle="Connect the places your customer and product signal already lives."
        wideSubtitle
        actions={<Button onClick={() => setAdding(true)}>Add connector</Button>}
      />

      <ul className="source-list" aria-label="Data sources">
        {sources.map((s) => (
          <SourceRow key={s.id} source={s} onToggle={() => setSources((all) => toggleSource(all, s.id))} />
        ))}
      </ul>

      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Add connector"
        closeLabel="Close"
        width="xl"
        footer={<Button variant="secondary" size="sm" onClick={() => setAdding(false)}>Cancel</Button>}
      >
        <ul className="connections__options" aria-label="Ways to add a connector">
          {ADD_OPTIONS.map((o) => (
            <li key={o.title} className="connections__option">
              <svg className="connections__option-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">{o.icon}</svg>
              <div>
                <h3 className="h3">{o.title}</h3>
                <p className="caption">{o.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Modal>
    </AppShell>
  );
}
