import { describe, expect, it } from 'vitest';
import { OPPORTUNITIES } from '../../data/sample';
import { evidenceLabel } from '../../lib/evidence';
import { leadSummary } from './content';

describe('evidenceLabel', () => {
  it('counts quotes and metrics, and drops metrics when there are none', () => {
    expect(OPPORTUNITIES.map(evidenceLabel)).toEqual(['6 quotes, 2 metrics', '4 quotes, 1 metric', '2 quotes']);
  });
});

describe('leadSummary', () => {
  it('places each opportunity at its stage', () => {
    expect(leadSummary(OPPORTUNITIES).stages.map((s) => s.title)).toEqual([
      'Streamline onboarding checklist', 'Clarify pricing tiers in-app', 'Raise default export limits',
    ]);
  });

  it('names the top and weakest opportunities in the next step', () => {
    expect(leadSummary(OPPORTUNITIES).next).toContain('Clarify pricing tiers in-app has the strongest evidence');
    expect(leadSummary(OPPORTUNITIES).next).toContain('Raise default export limits can wait');
  });
});
