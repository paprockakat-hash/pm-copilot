import { describe, expect, it } from 'vitest';
import { evidenceLabel } from '../../lib/evidence';
import { newLead, withCurrentStage } from '../../lib/leads';
import { DEFAULT_LEADS } from '../sample';
import { LEAD_DATA, leadData } from '.';

describe('lead data', () => {
  it('covers every sample lead with its own opportunities', () => {
    expect(DEFAULT_LEADS.map((l) => LEAD_DATA[l.id]?.opportunities.length)).toEqual([3, 4, 2, 5]);
  });

  it('counts the evidence behind each opportunity', () => {
    expect(leadData('q3-churn').opportunities.map(evidenceLabel)).toEqual(['6 quotes, 2 metrics', '4 quotes, 1 metric', '2 quotes']);
  });

  it('only places real opportunities in the summary', () => {
    for (const { opportunities, summary } of Object.values(LEAD_DATA)) {
      expect(summary.stages.every((s) => opportunities.some((o) => o.id === s.opportunityId))).toBe(true);
    }
  });

  it('shows the churn sample for a lead made from Discovery', () => {
    expect(leadData(newLead('Pricing confusion', 'lead-theme-pricing').id)).toBe(LEAD_DATA['q3-churn']);
  });
});

describe('saved stage names', () => {
  it('are read as the current ones', () => {
    const lead = newLead('A');
    expect(['Synthesis', 'Opportunities', 'Spec', 'Specs'].map((stage) => withCurrentStage({ ...lead, stage: stage as never }).stage))
      .toEqual(['Evidence', 'Evidence', 'Specs', 'Specs']);
  });
});
