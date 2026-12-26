import type { Opportunity } from '../data/types';
import { Badge, Chip } from './Badge';
import { Button } from './Button';
import { useFocusWhenTurnedOn } from '../lib/focus';
import { evidenceLabel } from '../lib/evidence';
import './OpportunityRow.css';

interface OpportunityRowProps {
  opportunity: Opportunity;
  specCreated: boolean;
  onShowEvidence: () => void;
  onBuildSpec: () => void;
}

export function OpportunityRow({ opportunity: o, specCreated, onShowEvidence, onBuildSpec }: OpportunityRowProps) {
  // The action button disappears once done; keep keyboard focus on the confirmation that replaces it.
  const doneRef = useFocusWhenTurnedOn<HTMLSpanElement>(specCreated);
  const label = evidenceLabel(o);
  return (
    <li className="opportunity">
      <span className="opportunity__rank" aria-hidden="true">{o.rank}</span>
      <div className="opportunity__body">
        <h3 className="h3 opportunity__title"><span className="visually-hidden">Rank {o.rank}: </span>{o.title}</h3>
        <p className="caption">{o.reason}</p>
      </div>
      <div className="opportunity__aside">
        <Badge confidence={o.confidence}>{o.confidenceLabel}<span className="visually-hidden"> confidence</span></Badge>
        <Chip onClick={onShowEvidence} aria-label={`Evidence for ${o.title}: ${label}`}>{label}</Chip>
        {specCreated
          ? <span className="done-label" ref={doneRef} tabIndex={-1}>✓ Spec created</span>
          : <Button size="sm" onClick={onBuildSpec} aria-label={`Build spec: ${o.title}`}>Build spec</Button>}
      </div>
    </li>
  );
}
