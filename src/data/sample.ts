// Mock dataset (brief: no real AI — synthesis, rankings and specs are pre-written).
// Copy matches the PM Copilot Design canvas.
import type { Lead, Quarter, Source, Theme } from './types';

export const DEFAULT_LEADS: Lead[] = [
  { id: 'q3-churn', name: 'Q3 churn signals', editedLabel: 'Edited 2 hours ago', stage: 'Evidence', creator: 'Alex Chen', createdLabel: 'Oct 28' },
  { id: 'onboarding', name: 'Onboarding drop-off audit', editedLabel: 'Edited yesterday', stage: 'Specs', creator: 'Priya Shah', createdLabel: 'Nov 2' },
  { id: 'enterprise', name: 'Enterprise tier expansion ask', editedLabel: 'Edited 3 days ago', stage: 'Evidence', creator: 'Marcus Lee', createdLabel: 'Nov 5' },
  { id: 'rate-limit', name: 'API rate-limit complaints', editedLabel: 'Edited 1 week ago', stage: 'Specs', creator: 'Tom Baker', createdLabel: 'Oct 20' },
];

export const QUARTERS: Quarter[] = [
  { id: 'q1', label: 'Q1 2026' },
  { id: 'q2', label: 'Q2 2026' },
  { id: 'q3', label: 'Q3 2026' },
  { id: 'q4', label: 'Q4 2026' },
];

/** The only quarter with scanned evidence in the sample dataset. */
export const QUARTER_WITH_DATA = 'q3';

export const THEMES: Theme[] = [
  {
    id: 'theme-pricing', name: 'Pricing confusion', confidence: 'high', confidenceLabel: 'High · 8 sources',
    meta: '12 customers · usage −34% after week 2',
    quote: { quote: "I genuinely don't know what tier I'm on.", attribution: 'Support ticket #482' },
    detailMeta: '12 customers affected across 8 sources · usage down 34% in the two weeks after signup · first flagged 3 weeks ago, still rising.',
    sources: ['Support tickets · 5', 'Sales call notes · 2', 'Interviews · 1'],
    evidence: [
      { quote: "I genuinely don't know what tier I'm on.", attribution: 'Support ticket #482' },
      { quote: "Can you tell me what's actually included in my plan? I keep hitting limits I didn't expect.", attribution: 'Support ticket #510' },
      { quote: 'We almost churned last quarter because we thought we were on the wrong plan.', attribution: 'Sales call notes, Northwind Co' },
    ],
  },
  {
    id: 'theme-onboarding', name: 'Onboarding drop-off', confidence: 'medium', confidenceLabel: 'Medium · 5 sources',
    meta: '8 customers · 41% stall before first integration',
    quote: { quote: 'We got lost somewhere between signup and actually connecting our data.', attribution: 'Interview, Acme Corp' },
    detailMeta: '8 customers affected across 5 sources · 41% of new accounts stall before their first integration · consistent across the last 2 quarters.',
    sources: ['Interviews · 3', 'Support tickets · 2'],
    evidence: [
      { quote: 'We got lost somewhere between signup and actually connecting our data.', attribution: 'Interview, Acme Corp' },
      { quote: "The setup docs reference a step that isn't in the actual product anymore.", attribution: 'Support ticket #398' },
      { quote: "It took us two weeks to get our first integration working — should've been a day.", attribution: 'Interview, Lund Studio' },
    ],
  },
  {
    id: 'theme-export', name: 'Export limits', confidence: 'low', confidenceLabel: 'Low · 2 sources',
    meta: '5 customers · recurring in renewal calls',
    quote: { quote: 'We hit the row cap every month and have to split the export.', attribution: 'Sales call notes' },
    detailMeta: '5 customers affected across 2 sources · comes up almost every renewal call for accounts above the mid tier · low confidence, small sample.',
    sources: ['Sales call notes · 2'],
    evidence: [
      { quote: 'We hit the row cap every month and have to split the export.', attribution: 'Sales call notes' },
      { quote: "It's a workaround we've just built into our process at this point, but it shouldn't be necessary.", attribution: 'Sales call notes, Renewal — Delta Inc' },
    ],
  },
];

export const DEFAULT_SOURCES: Source[] = [
  { id: 'amplitude', name: 'Amplitude', description: 'Product analytics and usage events.', connected: true },
  { id: 'gong', name: 'Gong', description: 'Sales and customer call transcripts.', connected: true },
  { id: 'jira', name: 'Jira', description: 'Support tickets and engineering issues.', connected: true },
  { id: 'notion', name: 'Notion', description: 'Docs, interview notes and specs.', connected: true },
];
