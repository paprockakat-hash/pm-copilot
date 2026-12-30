import type { Opportunity } from '../data/types';
import { evidenceLabel } from '../lib/evidence';
import { Badge, Chip } from './Badge';
import { Button } from './Button';
import './OpportunityRow.css';

interface OpportunityRowProps {
  opportunity: Opportunity;
  specCreated: boolean;
  /** Hide the rank number (the "Start another spec" list). */
  hideRank?: boolean;
  onShowEvidence: () => void;
  onBuildSpec: () => void;
}

export function OpportunityRow({ opportunity: o, specCreated, hideRank, onShowEvidence, onBuildSpec }: OpportunityRowProps) {
  const label = evidenceLabel(o);
  return (
    <li className="opportunity">
      {!hideRank && <span className="opportunity__rank" aria-hidden="true">{o.rank}</span>}
      <div className="opportunity__body">
        <h3 className="h3 opportunity__title">{!hideRank && <span className="visually-hidden">Rank {o.rank}: </span>}{o.title}</h3>
        <p className="caption">{o.reason}</p>
      </div>
      <div className="opportunity__aside">
        <Badge confidence={o.confidence}>{o.confidenceLabel}<span className="visually-hidden"> confidence</span></Badge>
        <Chip onClick={onShowEvidence} aria-label={`Evidence for ${o.title}: ${label}`}>{label}</Chip>
        {specCreated
          ? <Button variant="secondary" size="sm" onClick={onBuildSpec} aria-label={`Open spec: ${o.title}`}>Open spec</Button>
          : <Button size="sm" onClick={onBuildSpec} aria-label={`Build spec: ${o.title}`}>Build spec</Button>}
      </div>
    </li>
  );
}
