import { useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Modal, PanelSubhead, SidePanel } from '../../components/Dialog';
import { Field } from '../../components/Field';
import { Metric } from '../../components/Metric';
import { OpportunityRow } from '../../components/OpportunityRow';
import { PageHeader } from '../../components/PageHeader';
import { Quote } from '../../components/Quote';
import { Stat, StatGrid } from '../../components/Stat';
import { WorkflowSteps } from '../../components/WorkflowSteps';
import { OPPORTUNITIES, WORKFLOW } from '../../data/sample';
import type { Opportunity } from '../../data/types';
import { useLeads } from '../../lib/leads';
import { usePersistentState } from '../../lib/storage';

/** The spec draft starts from the opportunity's ranking reason and its evidence. */
export function specDraft(o: Opportunity): string {
  const [{ quote, attribution }] = o.quotes;
  const metric = o.metrics[0]?.text;
  return `${o.reason} Evidence: "${quote}" — ${attribution}${metric ? `. ${metric}` : ''}`;
}

export function LeadWorkspace() {
  const { leadId = '' } = useParams();
  const [leads] = useLeads();
  const lead = leads.find((l) => l.id === leadId);
  const [specIds, setSpecIds] = usePersistentState<string[]>(`lead.${leadId}.specIds`, []);
  const [evidenceFor, setEvidenceFor] = useState<Opportunity | null>(null);
  const [specFor, setSpecFor] = useState<Opportunity | null>(null);
  const [specTitle, setSpecTitle] = useState('');
  const [specProblem, setSpecProblem] = useState('');

  if (!lead) return <Navigate to="/" replace />;

  const openSpec = (o: Opportunity) => {
    setSpecTitle(o.title);
    setSpecProblem(specDraft(o));
    setSpecFor(o);
  };
  const createSpec = () => {
    if (!specFor || !specTitle.trim()) return;
    setSpecIds((ids) => [...ids, specFor.id]);
    setSpecFor(null);
  };

  return (
    <AppShell active="leads">
      <PageHeader
        title={lead.name}
        subtitle="Rank opportunities from this lead's evidence and move it toward a spec."
        parent={{ label: 'Leads', to: '/' }}
        actions={<Button variant="secondary">Add evidence</Button>}
      />

      <section className="section" aria-labelledby="progress-title">
        <h2 className="h2" id="progress-title">Progress</h2>
        <WorkflowSteps
          steps={WORKFLOW}
          caption="Discovery runs in a cycle — there's a tool for each stage, but context gets lost at the handoffs between them."
        />
      </section>

      <section className="section" aria-labelledby="glance-title">
        <h2 className="h2" id="glance-title">At a glance</h2>
        <StatGrid columns={2}>
          <Stat value={OPPORTUNITIES.length} label="Opportunities ranked" />
          <Stat value={23} label="Evidence items" />
        </StatGrid>
      </section>

      <section className="section" aria-labelledby="ranked-title">
        <h2 className="h2" id="ranked-title">Ranked opportunities</h2>
        <ul className="opportunity-list" aria-labelledby="ranked-title">
          {OPPORTUNITIES.map((o) => (
            <OpportunityRow
              key={o.id}
              opportunity={o}
              specCreated={specIds.includes(o.id)}
              onShowEvidence={() => setEvidenceFor(o)}
              onBuildSpec={() => openSpec(o)}
            />
          ))}
        </ul>
      </section>

      <SidePanel open={evidenceFor !== null} onClose={() => setEvidenceFor(null)} title="Evidence" closeLabel="Close evidence panel" size="sm">
        {evidenceFor && (
          <>
            <p className="caption">For: {evidenceFor.title}</p>
            <PanelSubhead>Quotes</PanelSubhead>
            {evidenceFor.quotes.map((q) => <Quote key={q.quote} {...q} />)}
            {evidenceFor.metrics.length > 0 && (
              <>
                <PanelSubhead>Metrics</PanelSubhead>
                {evidenceFor.metrics.map((m) => <Metric key={m.text} {...m} />)}
              </>
            )}
          </>
        )}
      </SidePanel>

      <Modal
        open={specFor !== null}
        onClose={() => setSpecFor(null)}
        title="Build spec"
        description="Starts from this opportunity's ranking reason and evidence — edit before creating."
        width="lg"
        onSubmit={createSpec}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setSpecFor(null)}>Cancel</Button>
            <Button size="sm" type="submit" disabled={!specTitle.trim()}>Create spec</Button>
          </>
        }
      >
        <Field label="Spec title" value={specTitle} onChange={(e) => setSpecTitle(e.target.value)} required />
        <Field label="Problem statement" multiline value={specProblem} onChange={(e) => setSpecProblem(e.target.value)} />
      </Modal>
    </AppShell>
  );
}
