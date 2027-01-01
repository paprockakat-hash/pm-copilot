// Mock data for one lead (brief: no real AI), in the Design canvas's words.
// quoteRefs / metricRefs are positions in an opportunity's quotes and metrics; none means "assumption".
import type { LeadData } from '../types';

export const RATE_LIMITS: LeadData = {
  opportunities: [
    {
      id: 'rl-usage',
      rank: 1,
      title: 'Show API usage against the limit',
      reason: 'Developers only learn about the limit once they hit it.',
      confidence: 'high',
      confidenceLabel: 'High',
      quotes: [
        {
          quote: "Where can I see how close I am to the limit? I can't find it anywhere.",
          attribution: 'Support ticket #377',
          date: 'Jul 7, 2026',
        },
        { quote: "We built our own counter because you don't show one.", attribution: 'Interview, Pylon Systems', date: 'Jul 23, 2026' },
        { quote: 'Our sync stopped at 10 in the morning and nobody knew why.', attribution: 'Support ticket #405', date: 'Aug 4, 2026' },
        { quote: 'A warning at 80% would have saved us a very bad day.', attribution: 'Interview, Cobalt Freight', date: 'Aug 20, 2026' },
        { quote: 'Which of our five integrations is using it all up?', attribution: 'Support ticket #456', date: 'Sep 8, 2026' },
      ],
      metrics: [
        {
          text: 'The 9 busiest accounts go over the limit for 5 hours every workday.',
          source: 'Product analytics',
          measuredAt: 'Sep 2026',
          chart: {
            type: 'hours',
            measure: 'Average requests per minute, by hour of the day',
            max: 900,
            tickValues: [0, 300, 600, 900],
            limit: 600,
            values: [120, 95, 80, 75, 90, 140, 210, 340, 520, 710, 840, 760, 540, 580, 690, 640, 510, 420, 330, 270, 230, 190, 160, 135],
          },
        },
      ],
    },
    {
      id: 'rl-errors',
      rank: 2,
      title: 'Explain the error when a limit is hit',
      reason: "The current error doesn't say what happened or when to try again.",
      confidence: 'high',
      confidenceLabel: 'High',
      quotes: [
        { quote: "The error just says 'request failed'. Failed how?", attribution: 'Support ticket #389', date: 'Jul 16, 2026' },
        { quote: 'We kept retrying, which apparently made it worse.', attribution: 'Interview, Cobalt Freight', date: 'Aug 20, 2026' },
        { quote: 'I spent a day debugging our code. It was your limit.', attribution: 'Community forum post', date: 'Aug 31, 2026' },
        { quote: 'Just tell me how many seconds to wait.', attribution: 'Support ticket #471', date: 'Sep 14, 2026' },
      ],
      metrics: [
        {
          text: 'Rejected requests grew from 12k to 41k a week over the quarter.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
          chart: {
            type: 'lines',
            measure: 'Rejected API requests per week, in thousands',
            max: 50,
            tickValues: [0, 25, 50],
            unit: 'k',
            points: [
              'Week 1',
              'Week 2',
              'Week 3',
              'Week 4',
              'Week 5',
              'Week 6',
              'Week 7',
              'Week 8',
              'Week 9',
              'Week 10',
              'Week 11',
              'Week 12',
              'Week 13',
            ],
            pointLabels: [0, 6, 12],
            lines: [{ name: '', values: [12, 13, 11, 14, 15, 29, 17, 18, 16, 35, 22, 26, 41], showFirst: true }],
          },
        },
        { text: 'Half of all rejected requests are automatic retries.', source: 'Product analytics', measuredAt: 'Q3 2026' },
      ],
    },
    {
      id: 'rl-bulk',
      rank: 3,
      title: 'Support bulk requests',
      reason: 'Many calls could be one, which would keep more accounts under the limit.',
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        {
          quote: 'We send 2,000 calls to update 2,000 records. Let us send one.',
          attribution: 'Interview, Pylon Systems',
          date: 'Jul 23, 2026',
        },
        { quote: 'Every other API we use has a batch option.', attribution: 'Community forum post', date: 'Sep 2, 2026' },
      ],
      metrics: [{ text: '63% of requests update a single record.', source: 'Product analytics', measuredAt: 'Q3 2026' }],
    },
    {
      id: 'rl-addon',
      rank: 4,
      title: 'Sell a higher limit',
      reason: 'Some accounts would rather pay than change their code.',
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        { quote: "Can we just pay for more? I'd do it today.", attribution: 'Sales call notes, Cobalt Freight', date: 'Aug 25, 2026' },
        {
          quote: 'Moving up a whole plan just for API calls makes no sense for us.',
          attribution: 'Sales call notes, Juniper Retail',
          date: 'Sep 16, 2026',
        },
      ],
      metrics: [],
    },
    {
      id: 'rl-docs',
      rank: 5,
      title: 'Publish the limits in the API docs',
      reason: 'A quick fix, but only one customer has asked for it so far.',
      confidence: 'low',
      confidenceLabel: 'Low',
      quotes: [
        {
          quote: 'I had to email support to find out what the limit actually is.',
          attribution: 'Support ticket #492',
          date: 'Sep 24, 2026',
        },
      ],
      metrics: [],
    },
  ],
  specs: {
    'rl-usage': {
      problem: "Developers can't see how much of their API limit they've used. They find out when their integration stops, often in the middle of the workday.",
      goal: 'Fewer accounts surprised by the limit. Today the 9 busiest go over it for 5 hours every workday.',
      goalQuoteRefs: [],
      goalMetricRefs: [0],
      changes: [
        { id: 'c1', text: 'Show current API usage next to the limit.', quoteRefs: [0, 1], metricRefs: [0] },
        { id: 'c2', text: 'Warn the account owner at 80% of the limit.', quoteRefs: [2, 3], metricRefs: [] },
        { id: 'c3', text: 'Split usage by integration.', quoteRefs: [4], metricRefs: [] },
      ],
      outOfScope: 'Changing the limit itself.\nBilling for extra usage.',
      tasks: [
        {
          id: 't1',
          text: 'Add a usage page',
          done: 'Done when usage and the limit are shown together and update every minute.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Send a warning at 80%', done: 'Done when the owner gets one email per day at most.', changeId: 'c2' },
        { id: 't3', text: 'Break usage down by integration', done: 'Done when each API key has its own line.', changeId: 'c3' },
      ],
    },
    'rl-errors': {
      problem: "When a request is rejected, the error doesn't mention the limit. Developers look for a bug in their own code or retry, which makes it worse.",
      goal: 'Fewer automatic retries. Today they make up half of all rejected requests.',
      goalQuoteRefs: [],
      goalMetricRefs: [1],
      changes: [
        { id: 'c1', text: 'Say in the error that the limit was reached, and which one.', quoteRefs: [0, 2], metricRefs: [] },
        { id: 'c2', text: 'Say how many seconds to wait before trying again.', quoteRefs: [1, 3], metricRefs: [1] },
        { id: 'c3', text: 'Link the error to a help page with an example of safe retries.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: "Changing other API errors.\nRetrying on the customer's behalf.",
      tasks: [
        { id: 't1', text: 'Rewrite the limit error', done: 'Done when it names the limit and the current usage.', changeId: 'c1' },
        {
          id: 't2',
          text: 'Add a wait time to the response',
          done: 'Done when waiting that long always lets the next request through.',
          changeId: 'c2',
        },
        { id: 't3', text: 'Write the retry help page', done: 'Done when the example can be copied and works as it is.', changeId: 'c3' },
      ],
    },
    'rl-bulk': {
      problem: 'Updating many records takes one request each, so routine syncs use up the limit.',
      goal: 'Fewer requests for the same work. Today 63% of them update a single record.',
      goalQuoteRefs: [],
      goalMetricRefs: [0],
      changes: [
        { id: 'c1', text: 'Accept up to 500 records in one update request.', quoteRefs: [0, 1], metricRefs: [0] },
        { id: 'c2', text: 'Report which records failed without rejecting the rest.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Bulk delete.\nFile uploads through the API.',
      tasks: [
        {
          id: 't1',
          text: 'Add a bulk update request',
          done: 'Done when 500 records can be updated in one call that counts as one request.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Return a result per record', done: 'Done when each failed record comes back with its reason.', changeId: 'c2' },
      ],
    },
    'rl-addon': {
      problem: 'Accounts that need more API calls have to move up a whole plan. Some would rather pay for the calls alone.',
      goal: "Give busy accounts a way to buy more. There's no data on what they would pay yet, so ask first.",
      goalQuoteRefs: [],
      goalMetricRefs: [],
      changes: [
        { id: 'c1', text: 'Let account owners buy a higher API limit on their current plan.', quoteRefs: [0, 1], metricRefs: [] },
        { id: 'c2', text: 'Show the price and the new limit before they confirm.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Pay per request.\nChanging the plans.',
      tasks: [
        {
          id: 't1',
          text: 'Add the higher limit to billing',
          done: 'Done when the new limit applies within a minute of buying it.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Add a confirmation step', done: 'Done when the monthly price and the new limit are both shown.', changeId: 'c2' },
      ],
    },
    'rl-docs': {
      problem: "The API docs don't say what the limits are, so developers have to ask support.",
      goal: "Fewer questions to support about the limits. There's no count of them yet, so tag them first.",
      goalQuoteRefs: [],
      goalMetricRefs: [],
      changes: [{ id: 'c1', text: 'List the limit for each plan in the API docs.', quoteRefs: [0], metricRefs: [] }],
      outOfScope: 'Rewriting the rest of the docs.',
      tasks: [
        {
          id: 't1',
          text: 'Add a limits page to the docs',
          done: 'Done when every plan is listed and the page is linked from the API overview.',
          changeId: 'c1',
        },
      ],
    },
  },
  summary: {
    lead: "Most complaints aren't about the limit itself. They're about not seeing it coming and not understanding what happened. Only 2 of the 5 opportunities are about needing more room.",
    stages: [
      { stage: 'Before the limit', opportunityId: 'rl-docs', text: "The limit isn't written down anywhere." },
      { stage: 'Getting close', opportunityId: 'rl-usage', text: "Developers can't see it coming." },
      { stage: 'Hitting it', opportunityId: 'rl-errors', text: "The error doesn't say what went wrong." },
      { stage: 'Needing more', opportunityId: 'rl-bulk', text: 'Simple updates use up too many requests.' },
      { stage: 'Needing more', opportunityId: 'rl-addon', text: "There's no way to buy a higher limit alone." },
    ],
    next: "Show API usage against the limit and Explain the error when a limit is hit have the strongest evidence, and they work best together. Support bulk requests comes next. Publish the limits in the API docs ranks last on evidence, but it's quick enough to do alongside the others.",
  },
  started: { 'rl-usage': { status: 'Ready', edited: 'Edited 1 week ago' }, 'rl-errors': { status: 'Draft', edited: 'Edited 1 week ago' } },
};
