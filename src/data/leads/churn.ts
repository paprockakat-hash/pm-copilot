// Mock data for one lead (brief: no real AI), in the Design canvas's words.
// quoteRefs / metricRefs are positions in an opportunity's quotes and metrics; none means "assumption".
import type { LeadData } from '../types';

export const CHURN: LeadData = {
  opportunities: [
    {
      id: 'opp-pricing',
      rank: 1,
      title: 'Clarify pricing tiers in-app',
      reason: 'Reduces support load and mid-funnel drop-off tied to plan confusion.',
      confidence: 'high',
      confidenceLabel: 'High',
      quotes: [
        { quote: "I genuinely don't know what tier I'm on.", attribution: 'Support ticket #482', date: 'Aug 14, 2026' },
        {
          quote: "Can you tell me what's actually included in my plan? I keep hitting limits I didn't expect.",
          attribution: 'Support ticket #510',
          date: 'Aug 22, 2026',
        },
        {
          quote: 'We almost churned last quarter because we thought we were on the wrong plan.',
          attribution: 'Sales call notes, Northwind Co',
          date: 'Sep 3, 2026',
        },
        { quote: 'The pricing page says one thing, the invoice says another.', attribution: 'Support ticket #531', date: 'Sep 10, 2026' },
        {
          quote: 'Can someone just tell me in plain terms what happens if I go over?',
          attribution: 'Interview, Lund Studio',
          date: 'Sep 17, 2026',
        },
        {
          quote: 'Our finance team keeps asking why the bill changes month to month.',
          attribution: 'Sales call notes, Renewal — Delta Inc',
          date: 'Sep 25, 2026',
        },
      ],
      metrics: [
        {
          text: 'Usage −34% in the two weeks after signup, across 12 accounts.',
          source: 'Product analytics',
          measuredAt: 'Aug 1–14, 2026',
          chart: {
            type: 'line',
            measure: 'Daily usage per account, signup day = 100%',
            series: [100, 98, 97, 94, 92, 89, 86, 83, 81, 78, 75, 73, 70, 68, 66],
          },
        },
        {
          text: 'Pricing-related tickets account for 18% of all support volume this quarter.',
          source: 'Support ticket tagging',
          measuredAt: 'Q3 2026',
        },
      ],
    },
    {
      id: 'opp-onboarding',
      rank: 2,
      title: 'Streamline onboarding checklist',
      reason: 'Cuts the first-integration stall reported across interviews.',
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        {
          quote: 'We got lost somewhere between signup and actually connecting our data.',
          attribution: 'Interview, Acme Corp',
          date: 'Aug 5, 2026',
        },
        {
          quote: "The setup docs reference a step that isn't in the actual product anymore.",
          attribution: 'Support ticket #398',
          date: 'Aug 19, 2026',
        },
        {
          quote: "It took us two weeks to get our first integration working — should've been a day.",
          attribution: 'Interview, Lund Studio',
          date: 'Sep 2, 2026',
        },
        {
          quote: 'I had to ask in the community forum just to find the right API key field.',
          attribution: 'Support ticket #412',
          date: 'Sep 16, 2026',
        },
      ],
      metrics: [
        {
          text: '41% of new accounts stall before their first integration.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
          chart: {
            type: 'bar',
            measure: 'Share of new accounts reaching each setup step',
            steps: [
              { label: 'Signed up', value: 100 },
              { label: 'Created workspace', value: 91 },
              { label: 'Started setup', value: 78 },
              { label: 'First integration', value: 59 },
            ],
          },
        },
      ],
    },
    {
      id: 'opp-export',
      rank: 3,
      title: 'Raise default export limits',
      reason: 'Recurring friction at renewal time for larger accounts.',
      confidence: 'low',
      confidenceLabel: 'Low',
      quotes: [
        { quote: 'We hit the row cap every month and have to split the export.', attribution: 'Sales call notes', date: 'Sep 8, 2026' },
        {
          quote: "It's a workaround we've just built into our process at this point, but it shouldn't be necessary.",
          attribution: 'Sales call notes, Renewal — Delta Inc',
          date: 'Sep 29, 2026',
        },
      ],
      metrics: [],
    },
  ],
  specs: {
    'opp-pricing': {
      problem: "Customers don't know which plan they're on, what it includes, or what happens when they go over. They ask support to find out, and one account nearly left over it.",
      goal: 'Fewer pricing questions reaching support. Today they make up 18% of all support volume.',
      goalQuoteRefs: [],
      goalMetricRefs: [1],
      changes: [
        { id: 'c1', text: 'Show the current plan and what it includes on the account page.', quoteRefs: [0, 1], metricRefs: [] },
        {
          id: 'c2',
          text: 'Warn customers before they reach a plan limit, and say what happens if they go over.',
          quoteRefs: [1, 4],
          metricRefs: [],
        },
        { id: 'c3', text: 'Explain in plain words why the bill changed since last month.', quoteRefs: [3, 5], metricRefs: [] },
        { id: 'c4', text: 'Let customers compare plans without leaving the app.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Changing prices or what each plan includes.\nRedesigning the public pricing page.',
      tasks: [
        {
          id: 't1',
          text: 'Add a plan summary to the account page',
          done: 'Done when the plan name, its limits and current usage are all visible in one place.',
          changeId: 'c1',
        },
        {
          id: 't2',
          text: 'Add a plan limit warning',
          done: 'Done when a notice appears before a limit is reached and says what happens next.',
          changeId: 'c2',
        },
        {
          id: 't3',
          text: 'Add a bill change explanation',
          done: 'Done when every bill that differs from the last one lists what changed.',
          changeId: 'c3',
        },
        {
          id: 't4',
          text: 'Add a plan comparison view',
          done: 'Done when all plans can be compared side by side from the plan summary.',
          changeId: 'c4',
        },
      ],
    },
    'opp-onboarding': {
      problem: "New accounts get stuck between signing up and connecting their data. The setup docs don't match the product, so a job that should take a day can take two weeks.",
      goal: 'More new accounts reaching their first integration. Today 41% stall before it.',
      goalQuoteRefs: [],
      goalMetricRefs: [0],
      changes: [
        { id: 'c1', text: 'Show one setup checklist from signup to the first integration.', quoteRefs: [0, 2], metricRefs: [0] },
        { id: 'c2', text: 'Match every setup step to how the product works today.', quoteRefs: [1], metricRefs: [] },
        { id: 'c3', text: 'Show where to find the API key at the step that needs it.', quoteRefs: [3], metricRefs: [] },
        { id: 'c4', text: 'Let customers pick up setup where they left off.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Building new integrations.\nChanging the signup form.',
      tasks: [
        {
          id: 't1',
          text: 'Build the setup checklist',
          done: 'Done when a new account sees every step and its status until the first integration works.',
          changeId: 'c1',
        },
        {
          id: 't2',
          text: 'Update the setup steps',
          done: 'Done when each step can be completed as written in the current product.',
          changeId: 'c2',
        },
        {
          id: 't3',
          text: 'Add API key help to the connection step',
          done: 'Done when the step links straight to the API key field.',
          changeId: 'c3',
        },
        { id: 't4', text: 'Save setup progress', done: 'Done when leaving and coming back opens the next unfinished step.', changeId: 'c4' },
      ],
    },
    'opp-export': {
      problem: 'Larger accounts hit the export row cap every month and split their exports by hand to get around it.',
      goal: "No more split exports for accounts that export every month. There's no usage data on this yet, so measure it first.",
      goalQuoteRefs: [],
      goalMetricRefs: [],
      changes: [
        { id: 'c1', text: 'Raise the default row cap for larger accounts.', quoteRefs: [0, 1], metricRefs: [] },
        { id: 'c2', text: 'Say how many rows an export has, and the cap, before it starts.', quoteRefs: [], metricRefs: [] },
        { id: 'c3', text: 'Track how often exports hit the cap.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Unlimited exports.\nNew export formats.',
      tasks: [
        {
          id: 't1',
          text: 'Track exports that hit the cap',
          done: 'Done when each one is logged with its account and row count.',
          changeId: 'c3',
        },
        {
          id: 't2',
          text: 'Raise the row cap for larger accounts',
          done: 'Done when the new cap applies without a manual request.',
          changeId: 'c1',
        },
        {
          id: 't3',
          text: 'Show the row count before exporting',
          done: 'Done when the export screen shows the row count next to the cap.',
          changeId: 'c2',
        },
      ],
    },
  },
  summary: {
    lead: "These 3 opportunities are one problem: customers can't see what they're using or paying for. It shows up at three points in their lifecycle.",
    stages: [
      { stage: 'At signup', opportunityId: 'opp-onboarding', text: "Customers can't tell what they've set up." },
      { stage: 'Mid-lifecycle', opportunityId: 'opp-pricing', text: "The bill doesn't match what they expected." },
      { stage: 'At renewal', opportunityId: 'opp-export', text: 'Growing accounts hit limits they never saw coming.' },
    ],
    next: "Onboarding comes first in that chain, so fixing it could ease the other two. Clarify pricing tiers in-app has the strongest evidence today, which makes it the safer start. Raise default export limits can wait until there's more evidence.",
  },
};
