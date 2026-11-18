import { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Dialog';
import { Field } from '../../components/Field';
import { PageHeader } from '../../components/PageHeader';
import { SourceRow } from '../../components/SourceRow';
import { DEFAULT_SOURCES } from '../../data/sample';
import type { Source } from '../../data/types';
import { usePersistentState } from '../../lib/storage';
import './Connections.css';

export function toggleSource(sources: Source[], id: string): Source[] {
  return sources.map((s) =>
    s.id === id ? { ...s, connected: !s.connected, syncedLabel: s.connected ? null : 'Last synced just now' } : s,
  );
}

export function Connections() {
  const [sources, setSources] = usePersistentState<Source[]>('sources', DEFAULT_SOURCES);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');

  const openAdd = () => { setName(''); setAdding(true); };
  const add = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setSources((all) => [...all, { id: `src-${Date.now()}`, name: trimmed, description: 'Custom connector.', connected: false, syncedLabel: null }]);
    setAdding(false);
  };

  return (
    <AppShell active="connectors">
      <PageHeader
        title="Connections"
        subtitle="Connect the places your customer and product signal already lives. Once a source is connected, any project can pull from it alongside uploaded files."
        wideSubtitle
        actions={<Button onClick={openAdd}>Add connector</Button>}
      />

      <ul className="source-list" aria-label="Data sources">
        {sources.map((s) => (
          <SourceRow key={s.id} source={s} onToggle={() => setSources((all) => toggleSource(all, s.id))} />
        ))}
      </ul>

      <p className="caption connections__note">
        Discovery reads from connected sources the next time you run synthesis on a project — nothing syncs automatically in the background.
      </p>

      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Add connector"
        onSubmit={add}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancel</Button>
            <Button size="sm" type="submit" disabled={!name.trim()}>Add connector</Button>
          </>
        }
      >
        <Field label="Connector name" placeholder="e.g. Zendesk" value={name} onChange={(e) => setName(e.target.value)} required />
      </Modal>
    </AppShell>
  );
}
