import type { Opportunity } from '../../data/types';

export const STEPS = [
  { id: 'decide', label: 'Decide what matters' },
  { id: 'spec', label: 'Write the spec' },
  { id: 'build', label: 'Build' },
  { id: 'measure', label: 'Measure' },
] as const;

/** The summary: one lead sentence, where each opportunity shows up, and what to do next. Expects the three sample opportunities, ranked. */
export function leadSummary(opportunities: Opportunity[]) {
  const byId = (id: string) => opportunities.find((o) => o.id === id)!.title;
  const top = opportunities[0].title;
  const weakest = opportunities[opportunities.length - 1].title;
  return {
    lead: `These ${opportunities.length} opportunities are one problem: customers can't see what they're using or paying for. It shows up at three points in their lifecycle.`,
    stages: [
      { stage: 'At signup', title: byId('opp-onboarding'), text: "Customers can't tell what they've set up." },
      { stage: 'Mid-lifecycle', title: byId('opp-pricing'), text: "The bill doesn't match what they expected." },
      { stage: 'At renewal', title: byId('opp-export'), text: 'Growing accounts hit limits they never saw coming.' },
    ],
    next: `Onboarding comes first in that chain, so fixing it could ease the other two. ${top} has the strongest evidence today, which makes it the safer start. ${weakest} can wait until there's more evidence.`,
  };
}
