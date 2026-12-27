import { describe, expect, it } from 'vitest';
import { OPPORTUNITIES } from '../../data/sample';
import { evidenceLabel } from '../../lib/evidence';
import { leadSummary, stepsWithStatus } from './content';
import { specDraft } from './LeadWorkspace';

describe('specDraft', () => {
  it('includes the reason, quote, source and metric', () => {
    expect(specDraft(OPPORTUNITIES[0])).toBe(
      'Reduces support load and mid-funnel drop-off tied to plan confusion. Evidence: "I genuinely don\'t know what tier I\'m on." (Support ticket #482). Usage −34% in the two weeks after signup, across 12 accounts.',
    );
  });

  it('leaves the metric out when there is none', () => {
    expect(specDraft(OPPORTUNITIES[2])).toMatch(/\(Sales call notes\)$/);
  });
});

describe('evidenceLabel', () => {
  it('counts quotes and metrics, and drops metrics when there are none', () => {
    expect(OPPORTUNITIES.map(evidenceLabel)).toEqual(['6 quotes, 2 metrics', '4 quotes, 1 metric', '2 quotes']);
  });
});

describe('lead workspace content', () => {
  it('marks "Write the spec" in progress once a spec exists', () => {
    expect(stepsWithStatus(0)[1].status).toBe('Up next');
    expect(stepsWithStatus(1)[1].status).toBe('In progress');
  });

  it('names the top and weakest opportunities in the summary', () => {
    expect(leadSummary(OPPORTUNITIES)[1]).toContain('Clarify pricing tiers in-app has the strongest case');
    expect(leadSummary(OPPORTUNITIES)[1]).toContain('while Raise default export limits can wait');
  });
});
