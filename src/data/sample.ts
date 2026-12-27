// Mock dataset (brief: no real AI — synthesis, rankings and specs are pre-written).
// Copy matches the PM Copilot Design canvas.
import type { Lead, Opportunity, Quarter, Source, Theme } from './types';

export const DEFAULT_LEADS: Lead[] = [
  { id: 'q3-churn', name: 'Q3 churn signals', editedLabel: 'Edited 2 hours ago', stage: 'Opportunities', creator: 'Alex Chen', createdLabel: 'Oct 28' },
  { id: 'onboarding', name: 'Onboarding drop-off audit', editedLabel: 'Edited yesterday', stage: 'Spec', creator: 'Priya Shah', createdLabel: 'Nov 2' },
  { id: 'enterprise', name: 'Enterprise tier expansion ask', editedLabel: 'Edited 3 days ago', stage: 'Synthesis', creator: 'Marcus Lee', createdLabel: 'Nov 5' },
  { id: 'rate-limit', name: 'API rate-limit complaints', editedLabel: 'Edited 1 week ago', stage: 'Spec', creator: 'Tom Baker', createdLabel: 'Oct 20' },
  { id: 'trial', name: 'Self-serve trial conversion', editedLabel: 'Edited 2 weeks ago', stage: 'Synthesis', creator: 'Elena Rossi', createdLabel: 'Oct 25' },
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

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-pricing', rank: 1, title: 'Clarify pricing tiers in-app',
    reason: 'Reduces support load and mid-funnel drop-off tied to plan confusion.',
    confidence: 'high', confidenceLabel: 'High',
    quotes: [
      { quote: "I genuinely don't know what tier I'm on.", attribution: 'Support ticket #482', date: 'Aug 14, 2026' },
      { quote: "Can you tell me what's actually included in my plan? I keep hitting limits I didn't expect.", attribution: 'Support ticket #510', date: 'Aug 22, 2026' },
      { quote: 'We almost churned last quarter because we thought we were on the wrong plan.', attribution: 'Sales call notes, Northwind Co', date: 'Sep 3, 2026' },
      { quote: 'The pricing page says one thing, the invoice says another.', attribution: 'Support ticket #531', date: 'Sep 10, 2026' },
      { quote: 'Can someone just tell me in plain terms what happens if I go over?', attribution: 'Interview, Lund Studio', date: 'Sep 17, 2026' },
      { quote: 'Our finance team keeps asking why the bill changes month to month.', attribution: 'Sales call notes, Renewal — Delta Inc', date: 'Sep 25, 2026' },
    ],
    metrics: [
      { text: 'Usage −34% in the two weeks after signup, across 12 accounts.', source: 'Product analytics', measuredAt: 'Aug 1–14, 2026',
        chart: { type: 'line', measure: 'Daily usage per account, signup day = 100%', series: [100, 98, 97, 94, 92, 89, 86, 83, 81, 78, 75, 73, 70, 68, 66] } },
      { text: 'Pricing-related tickets account for 18% of all support volume this quarter.', source: 'Support ticket tagging', measuredAt: 'Q3 2026' },
    ],
  },
  {
    id: 'opp-onboarding', rank: 2, title: 'Streamline onboarding checklist',
    reason: 'Cuts the first-integration stall reported across interviews.',
    confidence: 'medium', confidenceLabel: 'Medium',
    quotes: [
      { quote: 'We got lost somewhere between signup and actually connecting our data.', attribution: 'Interview, Acme Corp', date: 'Aug 5, 2026' },
      { quote: "The setup docs reference a step that isn't in the actual product anymore.", attribution: 'Support ticket #398', date: 'Aug 19, 2026' },
      { quote: "It took us two weeks to get our first integration working — should've been a day.", attribution: 'Interview, Lund Studio', date: 'Sep 2, 2026' },
      { quote: 'I had to ask in the community forum just to find the right API key field.', attribution: 'Support ticket #412', date: 'Sep 16, 2026' },
    ],
    metrics: [
      { text: '41% of new accounts stall before their first integration.', source: 'Product analytics', measuredAt: 'Q3 2026',
        chart: { type: 'bar', measure: 'Share of new accounts reaching each setup step', steps: [{ label: 'Signed up', value: 100 }, { label: 'Created workspace', value: 91 }, { label: 'Started setup', value: 78 }, { label: 'First integration', value: 59 }] } },
    ],
  },
  {
    id: 'opp-export', rank: 3, title: 'Raise default export limits',
    reason: 'Recurring friction at renewal time for larger accounts.',
    confidence: 'low', confidenceLabel: 'Low',
    quotes: [
      { quote: 'We hit the row cap every month and have to split the export.', attribution: 'Sales call notes', date: 'Sep 8, 2026' },
      { quote: "It's a workaround we've just built into our process at this point, but it shouldn't be necessary.", attribution: 'Sales call notes, Renewal — Delta Inc', date: 'Sep 29, 2026' },
    ],
    metrics: [],
  },
];

export const DEFAULT_SOURCES: Source[] = [
  { id: 'gong', name: 'Gong', description: 'Sales and customer call transcripts.', connected: false, syncedLabel: null },
  { id: 'jira', name: 'Jira', description: 'Support tickets and engineering issues.', connected: false, syncedLabel: null },
  { id: 'notion', name: 'Notion', description: 'Docs, interview notes and specs.', connected: true, syncedLabel: 'Last synced 3 hours ago' },
];
