import { useMemo, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { AppShell } from '../../components/AppShell';
import { Button } from '../../components/Button';
import { PanelSubhead, SidePanel } from '../../components/Dialog';
import { Metric } from '../../components/Metric';
import { PageHeader } from '../../components/PageHeader';
import { Quote } from '../../components/Quote';
import { Tabs, tabId } from '../../components/Tabs';
import { Toast } from '../../components/Toast';
import { leadData } from '../../data/leads';
import type { EvidenceRefs, Opportunity, Spec } from '../../data/types';
import { useLeads } from '../../lib/leads';
import { makeSpec, removeChange, removeTask, restore, startedSpecs, type Removal } from '../../lib/spec';
import { usePersistentState } from '../../lib/storage';
import { BuildTab } from './BuildTab';
import { STEPS, type StepId } from './content';
import { EvidenceTab } from './EvidenceTab';
import { SpecsTab } from './SpecsTab';
import './LeadWorkspace.css';

const STEP_PANEL_ID = 'step-panel';

interface EvidenceView {
  opportunity: Opportunity;
  /** Set when showing only what backs one line of a spec. */
  only?: EvidenceRefs & { title: string };
}

export function LeadWorkspace() {
  const { leadId = '' } = useParams();
  const [leads] = useLeads();
  const lead = leads.find((l) => l.id === leadId);
  const data = leadData(leadId);
  // What the lead starts with, overlaid with what has been saved in this browser.
  const initial = useMemo(() => startedSpecs(data), [data]);
  const [saved, setSaved] = usePersistentState<Record<string, Spec>>(`lead.${leadId}.specs`, {});
  const specs = { ...initial, ...saved };
  const setSpecs = (change: (all: Record<string, Spec>) => Record<string, Spec>) => setSaved((s) => change({ ...initial, ...s }));
  const [step, setStep] = useState<StepId>('decide');
  const [openSpecId, setOpenSpecId] = useState<string | null>(null);
  // undefined = not chosen yet, so the first ready spec is open.
  const [openBuildId, setOpenBuildId] = useState<string | null | undefined>(undefined);
  const [evidence, setEvidence] = useState<EvidenceView | null>(null);
  const [undo, setUndo] = useState<{ specId: string; removal: Removal; message: string } | null>(null);
  const focusOpenSpec = useRef(false);

  if (!lead) return <Navigate to="/" replace />;

  const edit = (id: string, change: (spec: Spec) => Spec, edited = 'Edited just now') =>
    setSpecs((all) => ({ ...all, [id]: { ...change(all[id]), edited } }));

  const goToStep = (next: StepId) => { setStep(next); setOpenSpecId(null); setUndo(null); };

  const buildSpec = (id: string) => {
    const opportunity = data.opportunities.find((o) => o.id === id)!;
    setSpecs((all) => (all[id] ? all : { ...all, [id]: makeSpec(opportunity, data.specs[id]) }));
    goToStep('spec');
    setOpenSpecId(id);
    focusOpenSpec.current = true;
    window.scrollTo(0, 0);
  };

  // The button that was pressed is gone after switching tabs, so focus the spec it opened.
  const openToggleRef = (el: HTMLButtonElement | null) => {
    if (!el || !focusOpenSpec.current) return;
    focusOpenSpec.current = false;
    el.focus({ preventScroll: true });
  };

  const removeFrom = (specId: string, result: { spec: Spec; removal: Removal }, message: string) => {
    edit(specId, () => result.spec);
    setUndo({ specId, removal: result.removal, message });
  };

  const tickTask = (id: string, taskId: string) =>
    setSpecs((all) => ({ ...all, [id]: { ...all[id], tasks: all[id].tasks.map((t) => (t.id === taskId ? { ...t, ticked: !t.ticked } : t)) } }));

  const showEvidence = (opportunity: Opportunity, only?: EvidenceView['only']) => setEvidence({ opportunity, only });
  const quotes = evidence ? (evidence.only ? evidence.only.quoteRefs.map((i) => evidence.opportunity.quotes[i]) : evidence.opportunity.quotes) : [];
  const metrics = evidence ? (evidence.only ? evidence.only.metricRefs.map((i) => evidence.opportunity.metrics[i]) : evidence.opportunity.metrics) : [];

  const firstReady = data.opportunities.find((o) => specs[o.id]?.status === 'Ready')?.id ?? null;
  const shownBuildId = openBuildId === undefined ? firstReady : openBuildId;

  return (
    <AppShell active="leads">
      <PageHeader
        title={lead.name}
        subtitle="Where this lead stands, the evidence behind it, and what to spec first."
        parent={{ label: 'Leads', to: '/' }}
        actions={<Button variant="secondary">Add evidence</Button>}
      />

      <section className="section" aria-labelledby="cycle-title">
        <h2 className="h2" id="cycle-title">Cycle</h2>
        <Tabs
          items={[...STEPS]}
          selected={step}
          onSelect={(id) => goToStep(id as StepId)}
          label="Workflow steps"
          panelId={STEP_PANEL_ID}
          className="lead-workspace__steps"
        />
      </section>

      <div id={STEP_PANEL_ID} role="tabpanel" aria-labelledby={tabId(step)}>
        {step === 'decide' && <EvidenceTab data={data} specs={specs} onShowEvidence={showEvidence} onBuildSpec={buildSpec} />}
        {step === 'spec' && (
          <SpecsTab
            opportunities={data.opportunities}
            specs={specs}
            openId={openSpecId}
            onToggle={(id) => { setOpenSpecId((open) => (open === id ? null : id)); setUndo(null); }}
            onBuildSpec={buildSpec}
            onEdit={edit}
            onRemoveChange={(id, changeId) => removeFrom(id, removeChange(specs[id], changeId), 'Change and its tasks removed.')}
            onRemoveTask={(id, taskId) => removeFrom(id, removeTask(specs[id], taskId), 'Task removed.')}
            onShowEvidence={showEvidence}
            onGoToBuild={(id) => { goToStep('build'); setOpenBuildId(id); window.scrollTo(0, 0); }}
            openToggleRef={openToggleRef}
          />
        )}
        {step === 'build' && (
          <BuildTab
            opportunities={data.opportunities}
            specs={specs}
            openId={shownBuildId}
            onToggle={(id) => setOpenBuildId(shownBuildId === id ? null : id)}
            onTick={tickTask}
            onShowEvidence={showEvidence}
          />
        )}
      </div>

      {undo && (
        <Toast
          message={undo.message}
          actionLabel="Undo"
          onAction={() => { edit(undo.specId, (s) => restore(s, undo.removal)); setUndo(null); }}
          onDismiss={() => setUndo(null)}
        />
      )}

      <SidePanel open={evidence !== null} onClose={() => setEvidence(null)} title="Evidence" closeLabel="Close evidence panel" size="sm">
        {evidence && (
          <>
            <p className="caption">For: {evidence.only?.title ?? evidence.opportunity.title}</p>
            {quotes.length > 0 && (
              <>
                <PanelSubhead>Quotes</PanelSubhead>
                {quotes.map((q) => <Quote key={q.quote} {...q} />)}
              </>
            )}
            {metrics.length > 0 && (
              <>
                <PanelSubhead>Metrics</PanelSubhead>
                {metrics.map((m) => <Metric key={m.text} {...m} />)}
              </>
            )}
          </>
        )}
      </SidePanel>
    </AppShell>
  );
}
