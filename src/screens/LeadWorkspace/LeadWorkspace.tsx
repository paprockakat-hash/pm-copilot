import { useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { Modal, PanelSubhead, SidePanel } from '../../components/Dialog';
import { Field } from '../../components/Field';
import { Metric } from '../../components/Metric';
import { MetricCard } from '../../components/MetricCard';
import { OpportunityRow } from '../../components/OpportunityRow';
import { PageHeader } from '../../components/PageHeader';
import { Quote } from '../../components/Quote';
import { Tabs, tabId } from '../../components/Tabs';
import { OPPORTUNITIES } from '../../data/sample';
import type { Opportunity } from '../../data/types';
import { useLeads } from '../../lib/leads';
import { usePersistentState } from '../../lib/storage';
import { leadSummary, STEPS } from './content';
import './LeadWorkspace.css';

const STEP_PANEL_ID = 'step-panel';

/** The spec draft starts from the opportunity's ranking reason and its evidence. */
export function specDraft(o: Opportunity): string {
  const [{ quote, attribution }] = o.quotes;
  const metric = o.metrics[0]?.text;
  return `${o.reason} Evidence: "${quote}" (${attribution})${metric ? `. ${metric}` : ''}`;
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
  const [step, setStep] = useState<string>(STEPS[0].id);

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

  const productMetrics = OPPORTUNITIES.flatMap((o) =>
    o.metrics.flatMap((m) => (m.chart ? [{ ...m, chart: m.chart, opportunity: o.title }] : [])),
  );
  const summary = leadSummary(OPPORTUNITIES);

  return (
    <AppShell active="leads">
      <PageHeader
        title={lead.name}
        subtitle="Where this lead stands, the evidence behind it, and what to spec first."
        parent={{ label: 'Leads', to: '/' }}
        actions={<Button variant="secondary">Add evidence</Button>}
      />

      <section className="section" aria-labelledby="progress-title">
        <h2 className="h2" id="progress-title">Progress</h2>
        <Tabs
          items={[...STEPS]}
          selected={step}
          onSelect={setStep}
          label="Workflow steps"
          panelId={STEP_PANEL_ID}
          className="lead-workspace__steps"
        />
      </section>

      {/* Everything below the tabs belongs to the selected step. Only the first one is designed so far. */}
      <div id={STEP_PANEL_ID} role="tabpanel" aria-labelledby={tabId(step)}>
        {step !== STEPS[0].id ? (
          <p className="lead-workspace__soon">Coming soon</p>
        ) : (
          <>
            <section className="section" aria-labelledby="metrics-title">
              <h2 className="h2 lead-workspace__metrics-title" id="metrics-title">Product metrics</h2>
              <p className="caption lead-workspace__synced">Synced from Amplitude</p>
              <ul className="metric-card-list" aria-label="Connected product metrics">
                {productMetrics.map((m) => <MetricCard key={m.text} {...m} />)}
              </ul>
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

            <section className="section lead-workspace__summary" aria-labelledby="summary-title">
              <h2 className="h2" id="summary-title">Summary</h2>
              <p>{summary.lead}</p>
              <ul className="lead-workspace__stages" aria-label="Where each opportunity shows up">
                {summary.stages.map((s) => (
                  <li key={s.stage} className="lead-workspace__stage">
                    <span className="lead-workspace__stage-name">{s.stage}</span>
                    <div>
                      <p className="lead-workspace__stage-title">{s.title}</p>
                      <p className="lead-workspace__stage-text">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p>{summary.next}</p>
            </section>
          </>
        )}
      </div>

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
        description="Starts from this opportunity's ranking reason and evidence. Edit before creating."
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
