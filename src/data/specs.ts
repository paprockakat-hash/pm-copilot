// Pre-written spec drafts (brief: no real AI), in the Design canvas's words.
// quoteRefs / metricRefs are positions in the opportunity's quotes and metrics; none means "assumption".
import type { SpecDraft } from './types';

export const SPEC_DRAFTS: Record<string, SpecDraft> = {
  'opp-pricing': {
    problem: "Customers don't know which plan they're on, what it includes, or what happens when they go over. They ask support to find out, and one account nearly left over it.",
    goal: 'Fewer pricing questions reaching support. Today they make up 18% of all support volume.', goalQuoteRefs: [], goalMetricRefs: [1],
    changes: [
      { id: 'c1', text: 'Show the current plan and what it includes on the account page.', quoteRefs: [0, 1], metricRefs: [] },
      { id: 'c2', text: 'Warn customers before they reach a plan limit, and say what happens if they go over.', quoteRefs: [1, 4], metricRefs: [] },
      { id: 'c3', text: 'Explain in plain words why the bill changed since last month.', quoteRefs: [3, 5], metricRefs: [] },
      { id: 'c4', text: 'Let customers compare plans without leaving the app.', quoteRefs: [], metricRefs: [] }
    ],
    outOfScope: 'Changing prices or what each plan includes.\nRedesigning the public pricing page.',
    tasks: [
      { id: 't1', text: 'Add a plan summary to the account page', done: 'Done when the plan name, its limits and current usage are all visible in one place.', changeId: 'c1' },
      { id: 't2', text: 'Add a plan limit warning', done: 'Done when a notice appears before a limit is reached and says what happens next.', changeId: 'c2' },
      { id: 't3', text: 'Add a bill change explanation', done: 'Done when every bill that differs from the last one lists what changed.', changeId: 'c3' },
      { id: 't4', text: 'Add a plan comparison view', done: 'Done when all plans can be compared side by side from the plan summary.', changeId: 'c4' }
    ]
  },
  'opp-onboarding': {
    problem: "New accounts get stuck between signing up and connecting their data. The setup docs don't match the product, so a job that should take a day can take two weeks.",
    goal: 'More new accounts reaching their first integration. Today 41% stall before it.', goalQuoteRefs: [], goalMetricRefs: [0],
    changes: [
      { id: 'c1', text: 'Show one setup checklist from signup to the first integration.', quoteRefs: [0, 2], metricRefs: [0] },
      { id: 'c2', text: 'Match every setup step to how the product works today.', quoteRefs: [1], metricRefs: [] },
      { id: 'c3', text: 'Show where to find the API key at the step that needs it.', quoteRefs: [3], metricRefs: [] },
      { id: 'c4', text: 'Let customers pick up setup where they left off.', quoteRefs: [], metricRefs: [] }
    ],
    outOfScope: 'Building new integrations.\nChanging the signup form.',
    tasks: [
      { id: 't1', text: 'Build the setup checklist', done: 'Done when a new account sees every step and its status until the first integration works.', changeId: 'c1' },
      { id: 't2', text: 'Update the setup steps', done: 'Done when each step can be completed as written in the current product.', changeId: 'c2' },
      { id: 't3', text: 'Add API key help to the connection step', done: 'Done when the step links straight to the API key field.', changeId: 'c3' },
      { id: 't4', text: 'Save setup progress', done: 'Done when leaving and coming back opens the next unfinished step.', changeId: 'c4' }
    ]
  },
  'opp-export': {
    problem: 'Larger accounts hit the export row cap every month and split their exports by hand to get around it.',
    goal: "No more split exports for accounts that export every month. There's no usage data on this yet, so measure it first.", goalQuoteRefs: [], goalMetricRefs: [],
    changes: [
      { id: 'c1', text: 'Raise the default row cap for larger accounts.', quoteRefs: [0, 1], metricRefs: [] },
      { id: 'c2', text: 'Say how many rows an export has, and the cap, before it starts.', quoteRefs: [], metricRefs: [] },
      { id: 'c3', text: 'Track how often exports hit the cap.', quoteRefs: [], metricRefs: [] }
    ],
    outOfScope: 'Unlimited exports.\nNew export formats.',
    tasks: [
      { id: 't1', text: 'Track exports that hit the cap', done: 'Done when each one is logged with its account and row count.', changeId: 'c3' },
      { id: 't2', text: 'Raise the row cap for larger accounts', done: 'Done when the new cap applies without a manual request.', changeId: 'c1' },
      { id: 't3', text: 'Show the row count before exporting', done: 'Done when the export screen shows the row count next to the cap.', changeId: 'c2' }
    ]
  }
};
