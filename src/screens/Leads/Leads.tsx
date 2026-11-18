import { useState } from 'react';
import { Link } from 'react-router';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Card, CardGrid } from '../../components/Card';
import { Modal } from '../../components/Dialog';
import { Field } from '../../components/Field';
import { Menu } from '../../components/Menu';
import { PageHeader } from '../../components/PageHeader';
import type { Lead } from '../../data/types';
import { newLead, useLeads } from '../../lib/leads';
import './Leads.css';

/** null = closed, 'new' = create, a Lead = rename it. */
type Editing = null | 'new' | Lead;

export function Leads() {
  const [leads, setLeads] = useLeads();
  const [editing, setEditing] = useState<Editing>(null);
  const [name, setName] = useState('');

  const open = (target: Exclude<Editing, null>) => {
    setName(target === 'new' ? '' : target.name);
    setEditing(target);
  };
  const close = () => setEditing(null);

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (editing === 'new') {
      setLeads((all) => [newLead(trimmed), ...all]);
    } else if (editing) {
      setLeads((all) => all.map((l) => (l.id === editing.id ? { ...l, name: trimmed, editedLabel: 'Edited just now' } : l)));
    }
    close();
  };

  const isNew = editing === 'new';

  return (
    <AppShell active="leads">
      <PageHeader
        title="Leads"
        subtitle="Open leads your team is already working on."
        compactSubtitle
        actions={<Button onClick={() => open('new')}>New lead</Button>}
      />

      <CardGrid list aria-label="Leads">
        {leads.map((lead) => (
          <Card as="li" key={lead.id} className="lead-card">
            <div className="lead-card__head">
              <h3 className="h3"><Link className="lead-card__link" to={`/leads/${lead.id}`}>{lead.name}</Link></h3>
              <Menu
                label={`More actions for ${lead.name}`}
                actions={[
                  { label: 'Rename', onSelect: () => open(lead) },
                  { label: 'Delete', danger: true, onSelect: () => setLeads((all) => all.filter((l) => l.id !== lead.id)) },
                ]}
              />
            </div>
            <p className="caption">{lead.editedLabel} · {lead.stage}</p>
            <p className="caption">Created by {lead.creator} · {lead.createdLabel}</p>
          </Card>
        ))}
      </CardGrid>

      <Modal
        open={editing !== null}
        onClose={close}
        title={isNew ? 'New lead' : 'Rename lead'}
        onSubmit={save}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={close}>Cancel</Button>
            <Button size="sm" type="submit" disabled={!name.trim()}>{isNew ? 'Create lead' : 'Save'}</Button>
          </>
        }
      >
        <Field label="Lead name" placeholder="e.g. Q3 churn study" value={name} onChange={(e) => setName(e.target.value)} required />
      </Modal>
    </AppShell>
  );
}
