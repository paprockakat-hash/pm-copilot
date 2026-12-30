import { Badge, Chip } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Card, CardGrid } from '../../components/Card';
import { EmptyState } from '../../components/EmptyState';
import { FileRow } from '../../components/FileRow';
import { OpportunityRow } from '../../components/OpportunityRow';
import { OPPORTUNITIES } from '../../data/sample';
import type { EvidenceRefs, Opportunity, Spec } from '../../data/types';
import { evidenceLabel } from '../../lib/evidence';
import { specSummary } from '../../lib/spec';
import { SpecDocument, type SpecDocumentProps } from './SpecDocument';

interface SpecsTabProps {
  specs: Record<string, Spec>;
  openId: string | null;
  onToggle: (id: string) => void;
  /** Creates the draft if needed and opens it. */
  onBuildSpec: (id: string) => void;
  onEdit: (id: string, change: (spec: Spec) => Spec, edited?: string) => void;
  onRemoveChange: (id: string, changeId: string) => void;
  onRemoveTask: (id: string, taskId: string) => void;
  onShowEvidence: (o: Opportunity, only?: EvidenceRefs & { title: string }) => void;
  onGoToBuild: (id: string) => void;
  /** Set on the open spec's toggle, so focus can follow "Build spec". */
  openToggleRef: (el: HTMLButtonElement | null) => void;
}

export function SpecsTab({ specs, openId, onToggle, onBuildSpec, onEdit, onRemoveChange, onRemoveTask, onShowEvidence, onGoToBuild, openToggleRef }: SpecsTabProps) {
  const started = OPPORTUNITIES.filter((o) => specs[o.id]);
  const unstarted = OPPORTUNITIES.filter((o) => !specs[o.id]);

  if (!started.length) {
    return (
      <section className="section">
        <EmptyState
          title="There is nothing here yet"
          message="Pick an opportunity and start building."
          icon={<path d="M13 3H7A2 2 0 0 0 5 5V19A2 2 0 0 0 7 21H17A2 2 0 0 0 19 19V9ZM13 3V9H19M12 12.5V17.5M9.5 15H14.5" />}
        />
        <CardGrid list minCardWidth="md" aria-label="Opportunities to build a spec from">
          {OPPORTUNITIES.map((o) => (
            <Card as="li" key={o.id} className="lead-workspace__tile">
              <div className="lead-workspace__tile-head">
                <h3 className="h3">{o.title}</h3>
                <Badge confidence={o.confidence}>{o.confidenceLabel}<span className="visually-hidden"> confidence</span></Badge>
              </div>
              <p className="caption">{o.reason}</p>
              <Chip onClick={() => onShowEvidence(o)} aria-label={`Evidence for ${o.title}: ${evidenceLabel(o)}`}>{evidenceLabel(o)}</Chip>
              <Button size="sm" onClick={() => onBuildSpec(o.id)} aria-label={`Build spec: ${o.title}`}>Build spec</Button>
            </Card>
          ))}
        </CardGrid>
      </section>
    );
  }

  return (
    <>
      <section className="section">
        <ul className="file-list" aria-label="Spec files">
          {started.map((o) => {
            const spec = specs[o.id];
            const open = openId === o.id;
            const title = spec.title || 'Untitled spec';
            const document: SpecDocumentProps = {
              spec,
              opportunity: o,
              onEdit: (change, edited) => onEdit(o.id, change, edited),
              onRemoveChange: (changeId) => onRemoveChange(o.id, changeId),
              onRemoveTask: (taskId) => onRemoveTask(o.id, taskId),
              onShowEvidence: (only) => onShowEvidence(o, only),
              onGoToBuild: () => onGoToBuild(o.id),
            };
            return (
              <FileRow
                key={o.id}
                title={title}
                summary={specSummary(spec)}
                badge={<Badge confidence={spec.status === 'Ready' ? 'high' : 'low'}>{spec.status}</Badge>}
                toggleLabel={`Spec details: ${title}`}
                open={open}
                onToggle={() => onToggle(o.id)}
                toggleRef={open ? openToggleRef : undefined}
              >
                <SpecDocument {...document} />
              </FileRow>
            );
          })}
        </ul>
      </section>

      {unstarted.length > 0 && (
        <section className="section" aria-labelledby="another-title">
          <h2 className="h2" id="another-title">Start another spec</h2>
          <ul className="opportunity-list" aria-label="Opportunities without a spec">
            {unstarted.map((o) => (
              <OpportunityRow key={o.id} opportunity={o} hideRank specCreated={false} onShowEvidence={() => onShowEvidence(o)} onBuildSpec={() => onBuildSpec(o.id)} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
