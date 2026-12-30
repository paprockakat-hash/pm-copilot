import { useEffect, useRef, type ReactNode } from 'react';
import { AutoTextArea } from '../../components/AutoTextArea';
import { Badge, Chip } from '../../components/Badge';
import { Button, IconButton } from '../../components/Button';
import type { EvidenceRefs, Opportunity, Spec } from '../../data/types';
import { evidenceLabel } from '../../lib/evidence';
import { addChange, hasEvidence, proofLabel } from '../../lib/spec';
import './SpecDocument.css';

export interface SpecDocumentProps {
  spec: Spec;
  opportunity: Opportunity;
  /** Applies an edit; the "edited" stamp is added by the caller. */
  onEdit: (change: (spec: Spec) => Spec, edited?: string) => void;
  onRemoveChange: (id: string) => void;
  onRemoveTask: (id: string) => void;
  /** Opens the evidence panel: all of it, or just what backs one line. */
  onShowEvidence: (only?: EvidenceRefs & { title: string }) => void;
  onGoToBuild: () => void;
}

/** The evidence behind one line of a spec, or an "Assumption" tag when there is none. */
export function Proof({ quoteRefs, metricRefs, title, onShow }: EvidenceRefs & { title: string; onShow: SpecDocumentProps['onShowEvidence'] }) {
  if (!hasEvidence(quoteRefs, metricRefs)) return <Badge confidence="medium">Assumption</Badge>;
  const label = proofLabel(quoteRefs, metricRefs);
  return <Chip onClick={() => onShow({ title, quoteRefs, metricRefs })} aria-label={`Evidence for ${title}: ${label}`}>{label}</Chip>;
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <IconButton label={label} onClick={onClick} className="spec__remove">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </IconButton>
  );
}

function Part({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="spec__part">
      <h4 className="h3 spec__part-title">{title}</h4>
      {hint && <p className="caption spec__hint">{hint}</p>}
      {children}
    </section>
  );
}

export function SpecDocument({ spec, opportunity, onEdit, onRemoveChange, onRemoveTask, onShowEvidence, onGoToBuild }: SpecDocumentProps) {
  const ready = spec.status === 'Ready';
  const changesRef = useRef<HTMLOListElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const focusNewChange = useRef(false);

  useEffect(() => {
    if (!focusNewChange.current) return;
    focusNewChange.current = false;
    changesRef.current?.querySelector<HTMLTextAreaElement>(':scope > li:last-child textarea')?.focus();
  }, [spec.changes.length]);

  const field = (key: 'problem' | 'goal' | 'outOfScope', label: string) =>
    ready
      ? <p className="spec__read">{spec[key]}</p>
      : <AutoTextArea aria-label={label} value={spec[key]} onChange={(e) => { const value = e.target.value; onEdit((s) => ({ ...s, [key]: value })); }} />;

  const setChange = (id: string, text: string) => onEdit((s) => ({ ...s, changes: s.changes.map((c) => (c.id === id ? { ...c, text } : c)) }));
  const setTask = (id: string, patch: { text?: string; done?: string }) =>
    onEdit((s) => ({ ...s, tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));

  return (
    <div className="spec">
      <Part title="Problem">
        {field('problem', 'Problem')}
        <Chip className="spec__proof" onClick={() => onShowEvidence()} aria-label={`All evidence: ${evidenceLabel(opportunity)}`}>{evidenceLabel(opportunity)}</Chip>
      </Part>

      <Part title="Goal">
        {field('goal', 'Goal')}
        <div className="spec__proof"><Proof quoteRefs={spec.goalQuoteRefs} metricRefs={spec.goalMetricRefs} title="the goal" onShow={onShowEvidence} /></div>
      </Part>

      <Part title="What changes" hint="Each change links to its evidence. Anything without evidence is marked as an assumption.">
        <ol className="spec__items" ref={changesRef}>
          {spec.changes.map((c, i) => (
            <li key={c.id} className="spec__item">
              <span className="spec__num" aria-hidden="true">{i + 1}</span>
              <div className="spec__body">
                {ready
                  ? <p className="spec__read">{c.text || 'Not described'}</p>
                  : <AutoTextArea placeholder="Describe the change" aria-label={`Change ${i + 1}`} value={c.text} onChange={(e) => setChange(c.id, e.target.value)} />}
              </div>
              <div className="spec__item-proof"><Proof quoteRefs={c.quoteRefs} metricRefs={c.metricRefs} title={c.text || 'this change'} onShow={onShowEvidence} /></div>
              {!ready && <RemoveButton label={`Remove change ${i + 1}`} onClick={() => onRemoveChange(c.id)} />}
            </li>
          ))}
        </ol>
        {!ready && (
          <Button variant="secondary" size="sm" onClick={() => { focusNewChange.current = true; onEdit((s) => addChange(s, String(Date.now()))); }}>Add change</Button>
        )}
      </Part>

      <Part title="Out of scope">{field('outOfScope', 'Out of scope')}</Part>

      <Part title="Tasks for the coding agent" hint="Small steps, each with a clear definition of done.">
        <ol className="spec__items spec__items--last">
          {spec.tasks.map((t, i) => {
            const change = spec.changes.findIndex((c) => c.id === t.changeId);
            const source = spec.changes[change];
            return (
              <li key={t.id} className="spec__item">
                <span className="spec__num" aria-hidden="true">{i + 1}</span>
                <div className="spec__body">
                  {ready ? (
                    <>
                      <p className="spec__read spec__read--strong">{t.text || 'Not described'}</p>
                      <p className="spec__read spec__read--soft">{t.done}</p>
                    </>
                  ) : (
                    <>
                      <AutoTextArea tone="strong" placeholder="Describe the task" aria-label={`Task ${i + 1}`} value={t.text} onChange={(e) => setTask(t.id, { text: e.target.value })} />
                      <AutoTextArea tone="soft" placeholder="Done when…" aria-label={`Task ${i + 1}, done when`} value={t.done} onChange={(e) => setTask(t.id, { done: e.target.value })} />
                    </>
                  )}
                  <div className="spec__meta">
                    <span>For change {change + 1}</span>
                    <Proof quoteRefs={source.quoteRefs} metricRefs={source.metricRefs} title={source.text || 'this change'} onShow={onShowEvidence} />
                  </div>
                </div>
                {!ready && <RemoveButton label={`Remove task ${i + 1}`} onClick={() => onRemoveTask(t.id)} />}
              </li>
            );
          })}
        </ol>
      </Part>

      <div className="spec__actions">
        {ready && (
          <Button variant="secondary" size="sm" onClick={() => { onEdit((s) => ({ ...s, status: 'Draft' })); primaryRef.current?.focus(); }}>Back to draft</Button>
        )}
        <Button ref={primaryRef} size="sm" onClick={() => (ready ? onGoToBuild() : onEdit((s) => ({ ...s, status: 'Ready' }), 'Marked as ready just now'))}>
          {ready ? 'Go to build' : 'Mark as ready'}
        </Button>
      </div>
    </div>
  );
}
