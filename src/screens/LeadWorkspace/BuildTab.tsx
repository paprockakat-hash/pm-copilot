import { useState } from 'react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { FileRow } from '../../components/FileRow';
import { OPPORTUNITIES } from '../../data/sample';
import type { EvidenceRefs, Opportunity, Spec } from '../../data/types';
import { copyText } from '../../lib/clipboard';
import { buildProgress, specMarkdown } from '../../lib/spec';
import { Proof } from './SpecDocument';

interface BuildTabProps {
  specs: Record<string, Spec>;
  openId: string | null;
  onToggle: (id: string) => void;
  onTick: (id: string, taskId: string) => void;
  onShowEvidence: (o: Opportunity, only?: EvidenceRefs & { title: string }) => void;
}

export function BuildTab({ specs, openId, onToggle, onTick, onShowEvidence }: BuildTabProps) {
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null);
  const ready = OPPORTUNITIES.filter((o) => specs[o.id]?.status === 'Ready');

  if (!ready.length) {
    return (
      <section className="section">
        <EmptyState
          title="Nothing in build yet"
          message="Specs you mark as ready will show here."
          icon={<><circle cx="12" cy="12" r="8" /><path d="M12 8V12L14.5 14.5" /></>}
        />
      </section>
    );
  }

  const copy = async (o: Opportunity) => {
    const ok = await copyText(specMarkdown(specs[o.id], o));
    setCopied({ id: o.id, ok });
    window.setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="section">
      <p className="caption lead-workspace__build-hint">Copy a spec into your coding tool, then tick off each task when it's done.</p>
      <ul className="file-list" aria-label="Specs in build">
        {ready.map((o) => {
          const spec = specs[o.id];
          const progress = buildProgress(spec);
          const title = spec.title || 'Untitled spec';
          return (
            <FileRow
              key={o.id}
              title={title}
              summary={progress.label}
              badge={<Badge confidence={progress.tone}>{progress.status}</Badge>}
              action={
                <Button variant="secondary" size="sm" className="lead-workspace__copy" onClick={() => copy(o)} aria-live="polite">
                  {copied?.id === o.id ? (copied.ok ? 'Copied' : "Couldn't copy") : 'Copy spec'}
                </Button>
              }
              toggleLabel={`Tasks: ${title}`}
              open={openId === o.id}
              onToggle={() => onToggle(o.id)}
            >
              <h4 className="h3 lead-workspace__tasks-title">Tasks</h4>
              <ul className="lead-workspace__tasks">
                {spec.tasks.map((t) => {
                  const index = spec.changes.findIndex((c) => c.id === t.changeId);
                  const change = spec.changes[index];
                  return (
                    <li key={t.id} className={`lead-workspace__task${t.ticked ? ' lead-workspace__task--done' : ''}`}>
                      <label className="lead-workspace__task-label">
                        <input type="checkbox" checked={!!t.ticked} onChange={() => onTick(o.id, t.id)} />
                        <span>
                          <span className="lead-workspace__task-text">{t.text || 'Not described'}</span>
                          <span className="lead-workspace__task-done">{t.done}</span>
                        </span>
                      </label>
                      <div className="lead-workspace__task-meta">
                        <span>For change {index + 1}</span>
                        <Proof quoteRefs={change.quoteRefs} metricRefs={change.metricRefs} title={change.text || 'this change'} onShow={(only) => onShowEvidence(o, only)} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </FileRow>
          );
        })}
      </ul>
    </section>
  );
}
