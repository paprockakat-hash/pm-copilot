import { MetricCard } from '../../components/MetricCard';
import { OpportunityRow } from '../../components/OpportunityRow';
import type { LeadData, Opportunity, Spec } from '../../data/types';

interface EvidenceTabProps {
  data: LeadData;
  specs: Record<string, Spec>;
  onShowEvidence: (o: Opportunity) => void;
  /** Creates the draft if needed, then opens it under Specs. */
  onBuildSpec: (id: string) => void;
}

export function EvidenceTab({ data: { opportunities, summary }, specs, onShowEvidence, onBuildSpec }: EvidenceTabProps) {
  const productMetrics = opportunities.flatMap((o) =>
    o.metrics.flatMap((m) => (m.chart ? [{ ...m, chart: m.chart, opportunity: o.title }] : [])),
  );

  return (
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
          {opportunities.map((o) => (
            <OpportunityRow
              key={o.id}
              opportunity={o}
              specCreated={!!specs[o.id]}
              onShowEvidence={() => onShowEvidence(o)}
              onBuildSpec={() => onBuildSpec(o.id)}
            />
          ))}
        </ul>
      </section>

      <section className="section lead-workspace__summary" aria-labelledby="summary-title">
        <h2 className="h2" id="summary-title">Summary</h2>
        <p>{summary.lead}</p>
        <ul className="lead-workspace__stages" aria-label="Where each opportunity shows up">
          {summary.stages.map((s) => (
            <li key={s.opportunityId} className="lead-workspace__stage">
              <span className="lead-workspace__stage-name">{s.stage}</span>
              <div>
                <p className="lead-workspace__stage-title">{opportunities.find((o) => o.id === s.opportunityId)!.title}</p>
                <p className="lead-workspace__stage-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p>{summary.next}</p>
      </section>
    </>
  );
}
