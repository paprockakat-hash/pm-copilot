import { describe, expect, it } from 'vitest';
import { LEAD_DATA } from '../data/leads';
import { CHURN } from '../data/leads/churn';
import { addChange, buildProgress, countAssumptions, makeSpec, proofLabel, removeChange, removeTask, restore, specMarkdown, specSummary, startedSpecs } from './spec';

const pricing = CHURN.opportunities[0];
const spec = makeSpec(pricing, CHURN.specs[pricing.id]);

describe('spec drafts', () => {
  it('cover every opportunity, and every reference points at real evidence', () => {
    for (const { opportunities, specs } of Object.values(LEAD_DATA)) for (const o of opportunities) {
      const d = specs[o.id];
      for (const c of d.changes) {
        expect(c.quoteRefs.every((i) => o.quotes[i])).toBe(true);
        expect(c.metricRefs.every((i) => o.metrics[i])).toBe(true);
      }
      expect(d.tasks.every((t) => d.changes.some((c) => c.id === t.changeId))).toBe(true);
    }
  });
});

describe('started specs', () => {
  it('leave the sample leads at different stages', () => {
    const statuses = (id: string) => Object.values(startedSpecs(LEAD_DATA[id])).map((s) => s.status);
    expect(statuses('q3-churn')).toEqual([]);
    expect(statuses('onboarding')).toEqual(['Draft']);
    expect(statuses('enterprise')).toEqual([]);
    expect(statuses('rate-limit')).toEqual(['Ready', 'Draft']);
  });
});

describe('spec summary', () => {
  it('counts changes, tasks and assumptions', () => {
    expect(countAssumptions(spec)).toBe(1);
    expect(specSummary(spec)).toBe('4 changes · 4 tasks · Created just now · 1 assumption to check');
    expect(proofLabel([0, 1], [0])).toBe('2 quotes, 1 metric');
  });

  it('reports build progress', () => {
    expect(buildProgress(spec)).toMatchObject({ label: '0 of 4 tasks done', status: 'Not started' });
    const one = { ...spec, tasks: spec.tasks.map((t, i) => ({ ...t, ticked: i === 0 })) };
    expect(buildProgress(one)).toMatchObject({ status: 'In progress', tone: 'medium' });
    expect(buildProgress({ ...spec, tasks: spec.tasks.map((t) => ({ ...t, ticked: true })) }).status).toBe('Done');
  });
});

describe('editing a spec', () => {
  it('adds a change with its own empty task', () => {
    const next = addChange(spec, 'x');
    expect(next.changes.at(-1)).toMatchObject({ id: 'c-x', text: '' });
    expect(next.tasks.at(-1)).toMatchObject({ changeId: 'c-x' });
  });

  it('removing a change removes its tasks, and undo puts both back in place', () => {
    const { spec: without, removal } = removeChange(spec, 'c2');
    expect(without.changes).toHaveLength(3);
    expect(without.tasks).toHaveLength(3);
    expect(restore(without, removal)).toEqual(spec);
  });

  it('undo keeps edits made after the removal', () => {
    const { spec: without, removal } = removeTask(spec, 't2');
    const restored = restore({ ...without, goal: 'Changed' }, removal);
    expect(restored.goal).toBe('Changed');
    expect(restored.tasks).toEqual(spec.tasks);
  });
});

describe('specMarkdown', () => {
  it('lists changes with their evidence and marks assumptions', () => {
    const text = specMarkdown(spec, pricing);
    expect(text).toContain('# Clarify pricing tiers in-app');
    expect(text).toContain('Assumption, no evidence yet');
    expect(text).toContain('1. Add a plan summary to the account page (for change 1)');
  });
});
