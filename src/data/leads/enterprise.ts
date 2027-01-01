// Mock data for one lead (brief: no real AI), in the Design canvas's words.
// quoteRefs / metricRefs are positions in an opportunity's quotes and metrics; none means "assumption".
import type { LeadData } from '../types';

export const ENTERPRISE: LeadData = {
  opportunities: [
    {
      id: 'en-sso',
      rank: 1,
      title: 'Add single sign-on',
      reason: "Security teams won't approve a wider rollout without it.",
      confidence: 'high',
      confidenceLabel: 'High',
      quotes: [
        {
          quote: "Security won't sign off on another tool with its own passwords.",
          attribution: 'Sales call notes, Brightwater Bank',
          date: 'Jul 14, 2026',
        },
        {
          quote: "We'd roll this out to all 400 people tomorrow if it had single sign-on.",
          attribution: 'Sales call notes, Meridian Logistics',
          date: 'Jul 28, 2026',
        },
        {
          quote: 'When someone leaves, I have to remember to remove them here by hand.',
          attribution: 'Interview, Kestrel Group',
          date: 'Aug 12, 2026',
        },
        {
          quote: "Single sign-on is a yes or no question on our vendor checklist. You're a no.",
          attribution: 'Sales call notes, Alder Insurance',
          date: 'Aug 26, 2026',
        },
        {
          quote: 'Our auditors asked who has access. I sent them a screenshot.',
          attribution: 'Interview, Brightwater Bank',
          date: 'Sep 9, 2026',
        },
        {
          quote: "We're holding the contract until there's a date for single sign-on.",
          attribution: 'Sales call notes, Alder Insurance',
          date: 'Sep 23, 2026',
        },
      ],
      metrics: [
        {
          text: 'Admins clicked the locked single sign-on setting 318 times, more than any other.',
          source: 'Product analytics',
          measuredAt: 'Q3 2026',
          chart: {
            type: 'ranking',
            measure: 'Clicks on locked Enterprise features, by admins',
            max: 318,
            steps: [
              { label: 'Single sign-on', value: 318 },
              { label: 'Audit log', value: 204 },
              { label: 'Custom roles', value: 147 },
              { label: 'Data residency', value: 62 },
              { label: 'Invoice billing', value: 41 },
            ],
          },
        },
      ],
    },
    {
      id: 'en-seats',
      rank: 2,
      title: 'Let admins add seats themselves',
      reason: 'Teams outgrow their plan and wait for sales to add people.',
      confidence: 'medium',
      confidenceLabel: 'Medium',
      quotes: [
        { quote: "I emailed sales on Monday to add five people. It's Thursday.", attribution: 'Support ticket #503', date: 'Aug 6, 2026' },
        { quote: 'We share two logins because adding seats takes too long.', attribution: 'Interview, Kestrel Group', date: 'Aug 12, 2026' },
        {
          quote: "I'd like to see what ten more seats cost before I ask my boss.",
          attribution: 'Interview, Tallgrass Media',
          date: 'Sep 18, 2026',
        },
      ],
      metrics: [
        {
          text: 'Growing teams now need 71 seats on average. Their plan includes 50.',
          source: 'Product analytics',
          measuredAt: 'Jan–Sep 2026',
          chart: {
            type: 'lines',
            measure: 'Average seats per account, 14 fastest-growing accounts',
            max: 80,
            tickValues: [0, 40, 80],
            unit: '',
            points: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
            pointLabels: [0, 4, 8],
            lines: [
              { name: 'Included', values: [50, 50, 50, 50, 50, 50, 50, 50, 50], below: true },
              { name: 'Needed', values: [38, 40, 43, 47, 51, 56, 60, 66, 71] },
            ],
          },
        },
        { text: 'It takes 3.5 days on average to add a seat through sales.', source: 'Support ticket tagging', measuredAt: 'Q3 2026' },
      ],
    },
  ],
  specs: {
    'en-sso': {
      problem: "Larger customers can't use the product company-wide without single sign-on. Security teams reject it, and admins remove people who leave by hand.",
      goal: 'Unblock the deals waiting on single sign-on. Two customers have said they would sign or roll out with it.',
      goalQuoteRefs: [1, 5],
      goalMetricRefs: [],
      changes: [
        { id: 'c1', text: 'Let people sign in with their company account.', quoteRefs: [0, 1, 3], metricRefs: [0] },
        { id: 'c2', text: 'Remove access automatically when someone leaves the company.', quoteRefs: [2], metricRefs: [] },
        { id: 'c3', text: 'Give admins a list of who has access, ready to export.', quoteRefs: [4], metricRefs: [] },
        { id: 'c4', text: 'Let admins require single sign-on for everyone.', quoteRefs: [], metricRefs: [] },
      ],
      outOfScope: 'Custom roles.\nA full audit log.',
      tasks: [
        {
          id: 't1',
          text: 'Add company sign-in',
          done: 'Done when an admin can connect their identity provider and sign in with it.',
          changeId: 'c1',
        },
        { id: 't2', text: 'Sync people who leave', done: 'Done when a removed person loses access within an hour.', changeId: 'c2' },
        {
          id: 't3',
          text: 'Add an access list export',
          done: 'Done when the list shows each person, their role and last sign-in.',
          changeId: 'c3',
        },
        {
          id: 't4',
          text: 'Add a setting to require it',
          done: 'Done when password sign-in is off for everyone except one backup admin.',
          changeId: 'c4',
        },
      ],
    },
    'en-seats': {
      problem: 'Admins have to go through sales to add people. It takes days, so teams share logins or leave people out.',
      goal: 'Seats added in minutes. Today it takes 3.5 days on average.',
      goalQuoteRefs: [],
      goalMetricRefs: [1],
      changes: [
        { id: 'c1', text: 'Let admins add seats from the team page.', quoteRefs: [0, 1], metricRefs: [0] },
        { id: 'c2', text: 'Show the new price before the admin confirms.', quoteRefs: [2], metricRefs: [] },
        { id: 'c3', text: 'Tell admins when they are close to their seat limit.', quoteRefs: [], metricRefs: [0] },
      ],
      outOfScope: 'Changing seat prices.\nRemoving seats mid-contract.',
      tasks: [
        { id: 't1', text: 'Add seats on the team page', done: 'Done when new seats can be used right after confirming.', changeId: 'c1' },
        {
          id: 't2',
          text: 'Show the price change',
          done: 'Done when the old price, the new price and the start date are all visible.',
          changeId: 'c2',
        },
        { id: 't3', text: 'Add a seat limit notice', done: 'Done when admins see it at 90% of their seats.', changeId: 'c3' },
      ],
    },
  },
  summary: {
    lead: 'Large customers want to grow with the product, but two things stop them. One blocks the contract, the other slows them down after it.',
    stages: [
      { stage: 'Before signing', opportunityId: 'en-sso', text: "Security teams say no, so the rollout doesn't start." },
      { stage: 'After signing', opportunityId: 'en-seats', text: 'Teams outgrow their seats and wait days for more.' },
    ],
    next: 'Add single sign-on is the clear first step: it has the most evidence, and contracts are waiting on it. Let admins add seats themselves helps customers you already have, so it can run second without putting a deal at risk.',
  },
};
