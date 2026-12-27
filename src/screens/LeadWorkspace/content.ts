import type { Opportunity } from '../../data/types';

export const STEPS = [
  { id: 'decide', label: 'Decide what matters' },
  { id: 'spec', label: 'Write the spec' },
  { id: 'build', label: 'Build' },
  { id: 'measure', label: 'Measure' },
] as const;

/** Status line under each step tab. "Write the spec" starts once any spec exists. */
export function stepsWithStatus(specCount: number) {
  const status = { decide: 'In progress', spec: specCount ? 'In progress' : 'Up next', build: 'Not started', measure: 'Not started' };
  return STEPS.map((s) => ({ ...s, status: status[s.id] }));
}

/** The two summary paragraphs, in the mockup's words. Expects the three sample opportunities, ranked. */
export function leadSummary(opportunities: Opportunity[]): [string, string] {
  const byId = (id: string) => opportunities.find((o) => o.id === id)!.title;
  const onboarding = byId('opp-onboarding');
  const pricing = byId('opp-pricing');
  const exportLimits = byId('opp-export');
  const top = opportunities[0].title;
  const weakest = opportunities[opportunities.length - 1].title;
  return [
    `These ${opportunities.length} opportunities aren't separate problems. They're one story showing up at three different points in the customer lifecycle. ${onboarding} is that story at signup, when customers can't yet see what they're using. ${pricing} is the same lack of clarity resurfacing mid-lifecycle, once usage is underway and the bill doesn't match expectations. ${exportLimits} is the same pattern again at renewal, once accounts have grown enough to hit limits they never saw coming.`,
    `Because the onboarding confusion sits earliest in that chain, fixing it first could soften how often the other two ever surface downstream. ${top} has the strongest case behind it today, though, which makes it the safer place to start, while ${weakest} can wait until there's more evidence to size it.`,
  ];
}
