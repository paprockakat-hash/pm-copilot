import { useEffect, useRef } from 'react';
import type { Opportunity } from '../data/types';
import { Badge, Chip } from './Badge';
import { Button } from './Button';
import './OpportunityRow.css';

interface OpportunityRowProps {
  opportunity: Opportunity;
  specCreated: boolean;
  onShowEvidence: () => void;
  onBuildSpec: () => void;
}

export function OpportunityRow({ opportunity: o, specCreated, onShowEvidence, onBuildSpec }: OpportunityRowProps) {
  // "Build spec" disappears once a spec exists; keep keyboard focus on the row's confirmation.
  const doneRef = useRef<HTMLSpanElement>(null);
  const wasCreated = useRef(specCreated);
  useEffect(() => {
    if (specCreated && !wasCreated.current) doneRef.current?.focus();
    wasCreated.current = specCreated;
  }, [specCreated]);
  return (
    <li className="opportunity">
      <span className="opportunity__rank" aria-hidden="true">{o.rank}</span>
      <div className="opportunity__body">
        <h3 className="h3 opportunity__title"><span className="visually-hidden">Rank {o.rank}: </span>{o.title}</h3>
        <p className="caption">{o.reason}</p>
      </div>
      <div className="opportunity__aside">
        <Badge confidence={o.confidence}>{o.confidenceLabel}<span className="visually-hidden"> confidence</span></Badge>
        <Chip onClick={onShowEvidence} aria-label={`Evidence for ${o.title}: ${o.evidenceLabel}`}>{o.evidenceLabel}</Chip>
        {specCreated
          ? <span className="done-label" ref={doneRef} tabIndex={-1}>✓ Spec created</span>
          : <Button size="sm" onClick={onBuildSpec} aria-label={`Build spec: ${o.title}`}>Build spec</Button>}
      </div>
    </li>
  );
}
