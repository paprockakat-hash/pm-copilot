// Mock data for one lead (brief: no real AI), in the Design canvas's words.
// quoteRefs / metricRefs are positions in an opportunity's quotes and metrics; none means "assumption".
import type { LeadData } from '../types';

export const ONBOARDING: LeadData = {
  opportunities: [
    {
      id: 'ob-import',
      rank: 1,
      title: 'Fix the data import step',
      reason: 'The slowest step in setup, and the one most people give up on.',
      confidence: 'high',
      confidenceLabel: 'High',
      quotes: [
        {
          quote: 'The import failed three times and never told me which row was wrong.',
          attribution: 'Support ticket #421',
          date: 'Jul 9, 2026',
        },
        {
          quote: 'I set aside ten minutes for the import. It took most of my morning.',
          attribution: 'Interview, Fern & Field',
          date: 'Jul 21, 2026',
        },
        {
          quote: 'We cleaned up our file by hand just so it would go through.',
          attribution: 'Interview, Harbor Analytics',
          date: 'Aug 11, 2026',
        },
        {
          quote: "Is there a template? I'm guessing what the columns should be called.",
          attribution: 'Support ticket #467',
          date: 'Aug 27, 2026',
        },
        { quote: 'I gave up on the import and asked a developer to do it.', attribution: 'Interview, Osprey Health', date: 'Sep 15, 2026' },
      ],
      metrics: [
        {
          text: 'Importing data takes 47 minutes. The setup guide says 10.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
          chart: {
            type: 'compare',
            measure: 'Median minutes per setup step',
            seriesNames: ['Setup guide', 'Actual'],
            unit: 'min',
            max: 50,
            rows: [
              { label: 'Create workspace', from: 2, to: 3 },
              { label: 'Connect a source', from: 5, to: 18 },
              { label: 'Import data', from: 10, to: 47 },
              { label: 'Map fields', from: 5, to: 22 },
              { label: 'Invite the team', from: 2, to: 4 },
            ],
          },
        },
        { text: '29% of accounts that start an import never finish it.', source: 'Product analytics', measuredAt: 'Q3 2026' },
      ],
    },
    {
      id: 'ob-progress',
      rank: 2,
      title: 'Show how much setup is left',
      reason: "People stop because they can't tell how close they are to done.",
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        {
          quote: 'I thought I was finished. Then there were four more screens.',
          attribution: 'Interview, Osprey Health',
          date: 'Jul 30, 2026',
        },
        {
          quote: 'I closed the tab because I had no idea how long this would go on.',
          attribution: 'Exit survey, trial account',
          date: 'Aug 18, 2026',
        },
        {
          quote: "When I came back a week later, I couldn't remember where I'd stopped.",
          attribution: 'Support ticket #474',
          date: 'Sep 4, 2026',
        },
      ],
      metrics: [
        {
          text: '37% of accounts that finish setup need more than a week.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
          chart: {
            type: 'histogram',
            measure: 'Share of accounts by days from signup to finished setup',
            highlightFrom: 3,
            max: 32,
            steps: [
              { label: 'Same day', value: 14 },
              { label: '1 to 3', value: 28 },
              { label: '4 to 7', value: 21 },
              { label: '8 to 14', value: 19 },
              { label: 'Over 14', value: 18 },
            ],
          },
        },
      ],
    },
    {
      id: 'ob-invite',
      rank: 3,
      title: 'Bring teammates in earlier',
      reason: 'The person who signs up often lacks the access to finish alone.',
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        {
          quote: "I don't have access to our database, so I was stuck until our engineer had time.",
          attribution: 'Interview, Harbor Analytics',
          date: 'Aug 11, 2026',
        },
        { quote: 'I only found the invite button after setup was done.', attribution: 'Support ticket #489', date: 'Sep 11, 2026' },
      ],
      metrics: [
        {
          text: 'Accounts that invite a teammate on day one finish setup twice as often.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
        },
      ],
    },
    {
      id: 'ob-sample',
      rank: 4,
      title: 'Offer a sample workspace',
      reason: 'Lets people see the value before they connect anything.',
      confidence: 'low',
      confidenceLabel: 'Low',
      quotes: [
        {
          quote: 'I wanted to look around before handing over our real data.',
          attribution: 'Exit survey, trial account',
          date: 'Sep 22, 2026',
        },
      ],
      metrics: [],
    },
  ],
  specs: {
    'ob-import': {
      problem: 'Importing data is the slowest part of setup. Files fail without a clear reason, so people fix them by hand, ask a developer or give up.',
      goal: 'More imports finished on the first try. Today 29% of accounts that start one never finish it.',
      goalQuoteRefs: [],
      goalMetricRefs: [1],
      changes: [
        { id: 'c1', text: 'Name the row and column when an import fails, and say how to fix it.', quoteRefs: [0, 2], metricRefs: [] },
        { id: 'c2', text: 'Offer a template file with the right column names.', quoteRefs: [3], metricRefs: [] },
        { id: 'c3', text: 'Show a realistic time for the import before it starts.', quoteRefs: [1], metricRefs: [0] },
        { id: 'c4', text: 'Let people import the good rows and fix the rest later.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'New file formats.\nImporting on a schedule.',
      tasks: [
        {
          id: 't1',
          text: 'Add row-level import errors',
          done: 'Done when every failed import lists the row, the column and the fix.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Add a template download', done: 'Done when the template imports without errors as it is.', changeId: 'c2' },
        {
          id: 't3',
          text: 'Show a time estimate',
          done: 'Done when the estimate is based on file size and shown before the start.',
          changeId: 'c3',
        },
        {
          id: 't4',
          text: 'Support partial imports',
          done: 'Done when valid rows are saved and the failed ones can be downloaded.',
          changeId: 'c4',
        },
      ],
    },
    'ob-progress': {
      problem: "People can't see how many setup steps are left. Some leave halfway, and those who come back don't know where they stopped.",
      goal: 'More accounts finishing setup within a week. Today 37% of those that finish need longer.',
      goalQuoteRefs: [],
      goalMetricRefs: [0],
      changes: [
        { id: 'c1', text: 'Show all setup steps and the time left from the first screen.', quoteRefs: [0, 1], metricRefs: [0] },
        { id: 'c2', text: 'Reopen setup at the step where the person stopped.', quoteRefs: [2], metricRefs: [] },
        { id: 'c3', text: 'Send one reminder email when setup is left unfinished.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Removing setup steps.\nRedesigning the signup form.',
      tasks: [
        {
          id: 't1',
          text: 'Add a progress list to setup',
          done: 'Done when every screen shows finished steps, steps left and time left.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Remember the last step', done: 'Done when signing in again opens the first unfinished step.', changeId: 'c2' },
        {
          id: 't3',
          text: 'Send a reminder email',
          done: 'Done when one email goes out after three quiet days, with a link to the next step.',
          changeId: 'c3',
        },
      ],
    },
    'ob-invite': {
      problem: "The person who signs up often can't connect the data source alone. They find the invite option too late, so setup waits for someone else.",
      goal: 'More accounts inviting a teammate on day one. Those accounts finish setup twice as often.',
      goalQuoteRefs: [],
      goalMetricRefs: [0],
      changes: [
        { id: 'c1', text: 'Offer to invite a teammate at the step that needs their access.', quoteRefs: [0, 1], metricRefs: [0] },
        { id: 'c2', text: 'Take the invited person straight to the step they were asked to do.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'New user roles.\nChanging what a seat costs.',
      tasks: [
        {
          id: 't1',
          text: 'Add an invite to the connection step',
          done: 'Done when an invite can be sent without leaving setup.',
          changeId: 'c1',
        },
        {
          id: 't2',
          text: 'Link the invite to the step',
          done: 'Done when the invited person lands on that step after joining.',
          changeId: 'c2',
        },
      ],
    },
    'ob-sample': {
      problem: "People have to connect real data before they can see what the product does. Some aren't ready to do that on day one.",
      goal: "More trial accounts looking around before they connect data. There's no usage data on this yet, so measure it first.",
      goalQuoteRefs: [],
      goalMetricRefs: [],
      changes: [
        { id: 'c1', text: 'Let new accounts open a workspace filled with sample data.', quoteRefs: [0], metricRefs: [] },
        { id: 'c2', text: 'Make it clear that the data is a sample, and how to switch to real data.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Industry-specific samples.\nA guided product tour.',
      tasks: [
        {
          id: 't1',
          text: 'Create the sample workspace',
          done: 'Done when a new account can open it in one click from setup.',
          changeId: 'c1',
        },
        {
          id: 't2',
          text: 'Label the sample data',
          done: 'Done when every sample screen has a label and a link to connect real data.',
          changeId: 'c2',
        },
      ],
    },
  },
  summary: {
    lead: "New accounts don't leave because they lose interest. They get stuck, mostly on their own data. The 4 opportunities follow the order in which people get stuck.",
    stages: [
      { stage: 'Before setup', opportunityId: 'ob-sample', text: "They can't see the value until they hand over real data." },
      { stage: 'Connecting data', opportunityId: 'ob-invite', text: 'They need access that a teammate has.' },
      { stage: 'Importing data', opportunityId: 'ob-import', text: "The import fails and doesn't say why." },
      { stage: 'Coming back', opportunityId: 'ob-progress', text: "They don't know what's left or where they stopped." },
    ],
    next: "Fix the data import step first. It has the most quotes, and it's where setup loses the most time. Show how much setup is left is a smaller change that could follow right after. Offer a sample workspace rests on one quote, so test the idea before building it.",
  },
  started: { 'ob-import': { status: 'Draft', edited: 'Edited yesterday' } },
};
