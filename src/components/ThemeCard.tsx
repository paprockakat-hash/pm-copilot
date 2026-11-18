import { useEffect, useRef } from 'react';
import type { Theme } from '../data/types';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';
import { Quote } from './Quote';
import './ThemeCard.css';

interface ThemeCardProps {
  theme: Theme;
  leadCreated: boolean;
  onTurnIntoLead: () => void;
  onDetails: () => void;
  onReject: () => void;
}

export function ThemeCard({ theme, leadCreated, onTurnIntoLead, onDetails, onReject }: ThemeCardProps) {
  const headingId = `${theme.id}-title`;
  // The action buttons disappear once a lead exists; move keyboard focus to the confirmation instead of losing it.
  const doneRef = useRef<HTMLParagraphElement>(null);
  const wasCreated = useRef(leadCreated);
  useEffect(() => {
    if (leadCreated && !wasCreated.current) doneRef.current?.focus();
    wasCreated.current = leadCreated;
  }, [leadCreated]);
  return (
    <Card as="section" className="theme-card" aria-labelledby={headingId}>
      <div className="theme-card__head">
        <h3 className="h3" id={headingId}>{theme.name}</h3>
        <Badge confidence={theme.confidence}>{theme.confidenceLabel}</Badge>
      </div>
      <p className="caption theme-card__meta">{theme.meta}</p>
      <Quote {...theme.quote} />
      <div className="theme-card__foot">
        {leadCreated ? (
          <p className="done-label" ref={doneRef} tabIndex={-1}>✓ Lead created</p>
        ) : (
          <>
            <Button variant="secondary" size="sm" className="theme-card__primary" onClick={onTurnIntoLead}>Turn into lead</Button>
            <Button variant="ghost" size="sm" onClick={onDetails} aria-label={`Details: ${theme.name}`}>Details</Button>
            <Button variant="ghost" size="sm" onClick={onReject} aria-label={`Reject theme: ${theme.name}`}>Reject</Button>
          </>
        )}
      </div>
    </Card>
  );
}
