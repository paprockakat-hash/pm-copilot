import { useState, type ReactNode } from 'react';
import { Badge, Chip } from '../components/Badge';
import { Button, IconButton } from '../components/Button';
import { Card, CardGrid, CardLink } from '../components/Card';
import { Modal, PanelSubhead, SidePanel } from '../components/Dialog';
import { AutoTextArea } from '../components/AutoTextArea';
import { EmptyState } from '../components/EmptyState';
import { FileRow } from '../components/FileRow';
import { Toast } from '../components/Toast';
import { Field } from '../components/Field';
import { Menu } from '../components/Menu';
import { OpportunityRow } from '../components/OpportunityRow';
import { PageHeader } from '../components/PageHeader';
import { Metric } from '../components/Metric';
import { MetricCard } from '../components/MetricCard';
import { Quote } from '../components/Quote';
import { SourceRow } from '../components/SourceRow';
import { Tabs } from '../components/Tabs';
import { ThemeCard } from '../components/ThemeCard';
import { TopBar } from '../components/TopBar';
import { useTheme } from '../lib/theme';
import { LEAD_DATA } from '../data/leads';
import { CHURN } from '../data/leads/churn';
import { DEFAULT_SOURCES, QUARTERS, THEMES } from '../data/sample';
import './Gallery.css';

function Specimen({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className="gallery__specimen" aria-labelledby={`g-${name}`}>
      <h2 className="gallery__name" id={`g-${name}`}>{name}</h2>
      <div className="gallery__demo">{children}</div>
    </section>
  );
}

/** Every component in isolation, at /gallery. Add new components here in the same change. */
export function Gallery() {
  const [tab, setTab] = useState('q3');
  const [modal, setModal] = useState(false);
  const [panel, setPanel] = useState(false);
  const [fileOpen, setFileOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const dark = useTheme() === 'dark';

  return (
    <div className="gallery">
      <header className="gallery__header">
        <h1 className="h1">Component gallery</h1>
        <p className="caption">
          Every component from <code>src/components</code>. Currently {dark ? 'dark' : 'light'} mode —{' '}
          <a href={dark ? '?theme=light' : '?theme=dark'}>switch to {dark ? 'light' : 'dark'}</a>.
        </p>
      </header>

      <Specimen name="TopBar">
        <TopBar />
      </Specimen>

      <Specimen name="Button">
        <div className="gallery__row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button size="sm">Small primary</Button>
          <Button variant="secondary" size="sm">Small secondary</Button>
          <Button disabled>Disabled</Button>
          <IconButton label="More actions">⋮</IconButton>
        </div>
      </Specimen>

      <Specimen name="Badge and Chip">
        <div className="gallery__row">
          <Badge confidence="high">High · 8 sources</Badge>
          <Badge confidence="medium">Medium · 5 sources</Badge>
          <Badge confidence="low">Low · 2 sources</Badge>
          <Chip>6 quotes, 2 metrics</Chip>
        </div>
      </Specimen>

      <Specimen name="Quote">
        <Quote {...THEMES[0].quote} />
        <Quote {...CHURN.opportunities[0].quotes[0]} />
      </Specimen>

      <Specimen name="Metric">
        <Metric {...CHURN.opportunities[0].metrics[0]} />
      </Specimen>

      <Specimen name="Field">
        <div className="gallery__narrow">
          <Field label="Lead name" placeholder="e.g. Q3 churn study" />
          <Field label="Problem statement" multiline defaultValue="Reduces support load and mid-funnel drop-off tied to plan confusion." />
        </div>
      </Specimen>

      <Specimen name="Card (interactive), CardLink and CardGrid">
        <CardGrid list>
          {['Q3 churn signals', 'Onboarding drop-off audit', 'Enterprise tier expansion ask'].map((name) => (
            <Card as="li" key={name} interactive className="gallery__card">
              <div className="gallery__card-head">
                <h3 className="h3"><CardLink to="/leads/q3-churn">{name}</CardLink></h3>
                <Menu label={`More actions for ${name}`} actions={[{ label: 'Rename', onSelect: () => {} }, { label: 'Delete', onSelect: () => {}, danger: true }]} />
              </div>
              <p className="caption">Edited 2 hours ago · Opportunities</p>
            </Card>
          ))}
        </CardGrid>
      </Specimen>

      <Specimen name="Tabs">
        <Tabs items={QUARTERS} selected={tab} onSelect={setTab} label="Quarter" panelId="gallery-tab-panel" />
        <p className="caption" id="gallery-tab-panel" role="tabpanel">Selected: {QUARTERS.find((q) => q.id === tab)?.label}</p>
      </Specimen>

      <Specimen name="PageHeader">
        <PageHeader title="Leads" subtitle="Open leads your team is already working on." compactSubtitle actions={<Button>New lead</Button>} />
        <PageHeader
          title="Q3 churn signals"
          subtitle="Rank opportunities from this lead's evidence and move it toward a spec."
          parent={{ label: 'Leads', to: '/' }}
          actions={<Button variant="secondary">Add evidence</Button>}
        />
      </Specimen>

      <Specimen name="MetricCard and MetricChart">
        <ul className="metric-card-list">
          {Object.values(LEAD_DATA).flatMap((d) => d.opportunities).flatMap((o) => o.metrics.flatMap((m) => (m.chart ? [<MetricCard key={m.text} {...m} chart={m.chart} opportunity={o.title} />] : [])))}
        </ul>
      </Specimen>

      <Specimen name="ThemeCard">
        <CardGrid minCardWidth="md">
          <ThemeCard theme={THEMES[0]} leadCreated={false} onTurnIntoLead={() => {}} onDetails={() => setPanel(true)} onReject={() => {}} />
          <ThemeCard theme={THEMES[1]} leadCreated={false} onTurnIntoLead={() => {}} onDetails={() => setPanel(true)} onReject={() => {}} />
          <ThemeCard theme={THEMES[2]} leadCreated onTurnIntoLead={() => {}} onDetails={() => {}} onReject={() => {}} />
        </CardGrid>
      </Specimen>

      <Specimen name="OpportunityRow">
        <ul className="opportunity-list">
          <OpportunityRow opportunity={CHURN.opportunities[0]} specCreated={false} onShowEvidence={() => setPanel(true)} onBuildSpec={() => setModal(true)} />
          <OpportunityRow opportunity={CHURN.opportunities[2]} specCreated onShowEvidence={() => setPanel(true)} onBuildSpec={() => {}} />
        </ul>
      </Specimen>

      <Specimen name="SourceRow">
        <ul className="source-list">
          {DEFAULT_SOURCES.slice(2).map((s) => <SourceRow key={s.id} source={s} onToggle={() => {}} />)}
        </ul>
      </Specimen>

      <Specimen name="AutoTextArea">
        <AutoTextArea aria-label="Task title" tone="strong" defaultValue="Add a plan limit warning" />
      </Specimen>

      <Specimen name="FileRow">
        <ul className="file-list">
          <FileRow title="Clarify pricing tiers in-app" summary="4 changes · 4 tasks · Created just now" badge={<Badge confidence="low">Draft</Badge>} toggleLabel="Spec details" open={fileOpen} onToggle={() => setFileOpen((o) => !o)}>
            <p className="caption">The spec goes here.</p>
          </FileRow>
        </ul>
      </Specimen>

      <Specimen name="Toast">
        <Button variant="secondary" size="sm" onClick={() => setToast(true)}>Show toast</Button>
        {toast && <Toast message="Task removed." actionLabel="Undo" onAction={() => setToast(false)} onDismiss={() => setToast(false)} />}
      </Specimen>

      <Specimen name="EmptyState">
        <EmptyState title="Nothing in build yet" message="Specs you mark as ready will show here." icon={<><circle cx="12" cy="12" r="8" /><path d="M12 8V12L14.5 14.5" /></>} />
        <EmptyState
          title="No evidence scanned yet for Q4 2026"
          message="Add evidence from that period across your connected sources to surface themes here."
          action={<Button variant="secondary">Add evidence</Button>}
        />
      </Specimen>

      <Specimen name="Modal and SidePanel">
        <div className="gallery__row">
          <Button onClick={() => setModal(true)}>Open modal</Button>
          <Button variant="secondary" onClick={() => setPanel(true)}>Open side panel</Button>
        </div>
      </Specimen>

      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="New lead"
        onSubmit={() => setModal(false)}
        footer={<><Button variant="ghost" size="sm" onClick={() => setModal(false)}>Cancel</Button><Button size="sm" type="submit">Create lead</Button></>}
      >
        <Field label="Lead name" placeholder="e.g. Q3 churn study" />
      </Modal>

      <SidePanel
        open={panel}
        onClose={() => setPanel(false)}
        title={THEMES[0].name}
        closeLabel="Close theme details"
        meta={<Badge confidence="high">{THEMES[0].confidenceLabel}</Badge>}
      >
        <p className="caption">{THEMES[0].detailMeta}</p>
        <PanelSubhead>Evidence</PanelSubhead>
        {THEMES[0].evidence.map((e) => <Quote key={e.quote} {...e} />)}
      </SidePanel>
    </div>
  );
}
