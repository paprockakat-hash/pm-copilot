import type { LeadData, Opportunity, Spec, SpecChange, SpecDraft, SpecTask } from '../data/types';

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function makeSpec(o: Opportunity, draft: SpecDraft): Spec {
  return { ...draft, title: o.title, status: 'Draft', edited: 'Created just now' };
}

/** The specs a lead already has when it is first opened. */
export function startedSpecs({ opportunities, specs, started = {} }: LeadData): Record<string, Spec> {
  return Object.fromEntries(
    Object.entries(started).map(([id, meta]) => [id, { ...makeSpec(opportunities.find((o) => o.id === id)!, specs[id]), ...meta }]),
  );
}

export const hasEvidence = (quoteRefs: number[], metricRefs: number[]) => quoteRefs.length + metricRefs.length > 0;

/** "2 quotes, 1 metric" */
export const proofLabel = (quoteRefs: number[], metricRefs: number[]) =>
  [quoteRefs.length ? count(quoteRefs.length, 'quote') : null, metricRefs.length ? count(metricRefs.length, 'metric') : null]
    .filter(Boolean)
    .join(', ');

/** Changes, plus the goal, that have no evidence behind them. */
export const countAssumptions = (spec: Spec) =>
  spec.changes.filter((c) => !hasEvidence(c.quoteRefs, c.metricRefs)).length +
  (hasEvidence(spec.goalQuoteRefs, spec.goalMetricRefs) ? 0 : 1);

export function specSummary(spec: Spec): string {
  const assumptions = countAssumptions(spec);
  return [
    count(spec.changes.length, 'change'),
    count(spec.tasks.length, 'task'),
    spec.edited,
    assumptions ? `${count(assumptions, 'assumption')} to check` : null,
  ].filter(Boolean).join(' · ');
}

export function buildProgress(spec: Spec) {
  const total = spec.tasks.length;
  const done = spec.tasks.filter((t) => t.ticked).length;
  const status = done === 0 ? 'Not started' : done < total ? 'In progress' : 'Done';
  const tone = done === 0 ? 'low' : done < total ? 'medium' : 'high';
  return { label: `${done} of ${count(total, 'task')} done`, status, tone } as const;
}

/** A new, empty change comes with one empty task. */
export function addChange(spec: Spec, stamp: string): Spec {
  const change: SpecChange = { id: `c-${stamp}`, text: '', quoteRefs: [], metricRefs: [] };
  const task: SpecTask = { id: `t-${stamp}`, text: '', done: '', changeId: change.id };
  return { ...spec, changes: [...spec.changes, change], tasks: [...spec.tasks, task] };
}

/** What was removed and where it was, so Undo can put it back without touching later edits. */
export interface Removal {
  change?: { item: SpecChange; index: number };
  tasks: { item: SpecTask; index: number }[];
}

export function removeChange(spec: Spec, id: string): { spec: Spec; removal: Removal } {
  const index = spec.changes.findIndex((c) => c.id === id);
  return {
    spec: { ...spec, changes: spec.changes.filter((c) => c.id !== id), tasks: spec.tasks.filter((t) => t.changeId !== id) },
    removal: {
      change: { item: spec.changes[index], index },
      tasks: spec.tasks.flatMap((item, i) => (item.changeId === id ? [{ item, index: i }] : [])),
    },
  };
}

export function removeTask(spec: Spec, id: string): { spec: Spec; removal: Removal } {
  const index = spec.tasks.findIndex((t) => t.id === id);
  return {
    spec: { ...spec, tasks: spec.tasks.filter((t) => t.id !== id) },
    removal: { tasks: [{ item: spec.tasks[index], index }] },
  };
}

const insertAt = <T,>(list: T[], index: number, item: T) => [...list.slice(0, index), item, ...list.slice(index)];

export function restore(spec: Spec, removal: Removal): Spec {
  const changes = removal.change ? insertAt(spec.changes, removal.change.index, removal.change.item) : spec.changes;
  const tasks = removal.tasks.reduce((list, t) => insertAt(list, t.index, t.item), spec.tasks);
  return { ...spec, changes, tasks };
}

/** The text "Copy spec" puts on the clipboard for a coding tool. */
export function specMarkdown(spec: Spec, o: Opportunity): string {
  const proof = (quoteRefs: number[], metricRefs: number[]) =>
    hasEvidence(quoteRefs, metricRefs)
      ? [
          ...quoteRefs.map((i) => `   - "${o.quotes[i].quote}" (${o.quotes[i].attribution}, ${o.quotes[i].date})`),
          ...metricRefs.map((i) => `   - ${o.metrics[i].text} (${o.metrics[i].source}, ${o.metrics[i].measuredAt})`),
        ].join('\n')
      : '   - Assumption, no evidence yet';
  const changeNumber = (id: string) => spec.changes.findIndex((c) => c.id === id) + 1;
  return [
    `# ${spec.title}`,
    '## Problem', spec.problem, proof(o.quotes.map((_, i) => i), o.metrics.map((_, i) => i)),
    '## Goal', spec.goal, proof(spec.goalQuoteRefs, spec.goalMetricRefs),
    '## What changes', spec.changes.map((c, i) => `${i + 1}. ${c.text}\n${proof(c.quoteRefs, c.metricRefs)}`).join('\n'),
    '## Out of scope', spec.outOfScope.split('\n').filter(Boolean).map((x) => `- ${x}`).join('\n'),
    '## Tasks', spec.tasks.map((t, i) => `${i + 1}. ${t.text} (for change ${changeNumber(t.changeId)})\n   ${t.done}`).join('\n'),
  ].join('\n\n');
}
