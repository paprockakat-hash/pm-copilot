import { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { CardGrid } from '../../components/Card';
import { PanelSubhead, SidePanel } from '../../components/Dialog';
import { EmptyState } from '../../components/EmptyState';
import { PageHeader } from '../../components/PageHeader';
import { Quote } from '../../components/Quote';
import { Stat, StatGrid } from '../../components/Stat';
import { Tabs, tabId } from '../../components/Tabs';
import { ThemeCard } from '../../components/ThemeCard';
import { QUARTERS, QUARTER_WITH_DATA, THEMES } from '../../data/sample';
import { newLead, useLeads } from '../../lib/leads';
import { usePersistentState } from '../../lib/storage';
import './Discovery.css';

const PANEL_ID = 'quarter-panel';

export function Discovery() {
  const [quarter, setQuarter] = usePersistentState('discovery.quarter', QUARTER_WITH_DATA);
  const [leadThemeIds, setLeadThemeIds] = usePersistentState<string[]>('discovery.leadThemeIds', []);
  const [rejectedIds, setRejectedIds] = usePersistentState<string[]>('discovery.rejectedThemeIds', []);
  const [, setLeads] = useLeads();
  const [detailId, setDetailId] = useState<string | null>(null);

  const quarterLabel = QUARTERS.find((q) => q.id === quarter)?.label ?? '';
  const themes = THEMES.filter((t) => !rejectedIds.includes(t.id));
  const detail = THEMES.find((t) => t.id === detailId) ?? null;

  const turnIntoLead = (id: string) => {
    const theme = THEMES.find((t) => t.id === id);
    if (!theme) return;
    setLeadThemeIds((ids) => [...ids, id]);
    setLeads((all) => [newLead(theme.name, `lead-${id}`), ...all.filter((l) => l.id !== `lead-${id}`)]);
  };

  const addEvidence = <Button variant="secondary">Add evidence</Button>;

  return (
    <AppShell active="discovery">
      <Tabs items={QUARTERS} selected={quarter} onSelect={setQuarter} label="Quarter" panelId={PANEL_ID} />

      <PageHeader
        title="Discovery"
        subtitle="Scan every connected source for patterns, then turn what matters into a lead."
        actions={addEvidence}
      />

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(quarter)}>
        {quarter === QUARTER_WITH_DATA ? (
          <>
            <section className="section" aria-labelledby="glance-title">
              <h2 className="h2" id="glance-title">At a glance</h2>
              <StatGrid>
                <Stat value={themes.length} label="Themes found" />
                <Stat value={23} label="Evidence items" />
                <Stat value={3} label="Sources scanned" />
              </StatGrid>
            </section>

            <section className="section" aria-labelledby="themes-title">
              <h2 className="h2" id="themes-title">Themes</h2>
              {themes.length ? (
                <CardGrid minCardWidth="md">
                  {themes.map((t) => (
                    <ThemeCard
                      key={t.id}
                      theme={t}
                      leadCreated={leadThemeIds.includes(t.id)}
                      onTurnIntoLead={() => turnIntoLead(t.id)}
                      onDetails={() => setDetailId(t.id)}
                      onReject={() => setRejectedIds((ids) => [...ids, t.id])}
                    />
                  ))}
                </CardGrid>
              ) : (
                <EmptyState
                  title="All themes rejected"
                  message="Rejected themes stay out of this view. Add evidence to surface new ones."
                  action={<Button variant="secondary" onClick={() => setRejectedIds([])}>Restore rejected themes</Button>}
                />
              )}
            </section>
          </>
        ) : (
          <EmptyState
            title={`No evidence scanned yet for ${quarterLabel}`}
            message="Add evidence from that period across your connected sources to surface themes here."
            action={addEvidence}
          />
        )}
      </div>

      <SidePanel
        open={detail !== null}
        onClose={() => setDetailId(null)}
        title={detail?.name ?? ''}
        closeLabel="Close theme details"
        meta={detail && <Badge confidence={detail.confidence}>{detail.confidenceLabel}</Badge>}
      >
        {detail && (
          <>
            <p className="discovery__detail-meta">{detail.detailMeta}</p>
            <PanelSubhead>Sources</PanelSubhead>
            <ul className="discovery__sources" aria-label="Sources for this theme">
              {detail.sources.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <PanelSubhead>Evidence</PanelSubhead>
            {detail.evidence.map((e) => <Quote key={e.quote} {...e} />)}
          </>
        )}
      </SidePanel>
    </AppShell>
  );
}
