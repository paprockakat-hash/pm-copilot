import { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Card, CardGrid, CardLink } from '../../components/Card';
import { Modal } from '../../components/Dialog';
import { Field } from '../../components/Field';
import { Menu } from '../../components/Menu';
import { PageHeader } from '../../components/PageHeader';
import type { Lead } from '../../data/types';
import { useLeads } from '../../lib/leads';
import './Leads.css';

/** Leads are created from Discovery ("Turn into lead"); here they can be renamed or deleted. */
export function Leads() {
  const [leads, setLeads] = useLeads();
  const [renaming, setRenaming] = useState<Lead | null>(null);
  const [name, setName] = useState('');

  const rename = (lead: Lead) => { setName(lead.name); setRenaming(lead); };
  const close = () => setRenaming(null);

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed || !renaming) return;
    setLeads((all) => all.map((l) => (l.id === renaming.id ? { ...l, name: trimmed, editedLabel: 'Edited just now' } : l)));
    close();
  };

  return (
    <AppShell active="leads">
      <PageHeader
        title="Leads"
        subtitle="Open leads your team is already working on."
        compactSubtitle
      />

      <CardGrid list aria-label="Leads">
        {leads.map((lead) => (
          <Card as="li" key={lead.id} interactive className="lead-card">
            <div className="lead-card__head">
              <h3 className="h3"><CardLink to={`/leads/${lead.id}`}>{lead.name}</CardLink></h3>
              <Menu
                label={`More actions for ${lead.name}`}
                actions={[
                  { label: 'Rename', onSelect: () => rename(lead) },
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
        open={renaming !== null}
        onClose={close}
        title="Rename lead"
        onSubmit={save}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={close}>Cancel</Button>
            <Button size="sm" type="submit" disabled={!name.trim()}>Save</Button>
          </>
        }
      >
        <Field label="Lead name" value={name} onChange={(e) => setName(e.target.value)} required />
      </Modal>
    </AppShell>
  );
}
