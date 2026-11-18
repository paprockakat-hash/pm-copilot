import { describe, expect, it } from 'vitest';
import { OPPORTUNITIES } from '../../data/sample';
import { specDraft } from './LeadWorkspace';

describe('specDraft', () => {
  it('includes the reason, quote, source and metric', () => {
    expect(specDraft(OPPORTUNITIES[0])).toBe(
      'Reduces support load and mid-funnel drop-off tied to plan confusion. Evidence: "I genuinely don\'t know what tier I\'m on." — Support ticket #482. Usage −34% in the two weeks after signup, across 12 accounts.',
    );
  });

  it('leaves the metric out when there is none', () => {
    expect(specDraft(OPPORTUNITIES[2])).toMatch(/— Sales call notes$/);
  });
});
