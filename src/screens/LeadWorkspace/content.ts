export const STEPS = [
  { id: 'decide', label: 'Evidence' },
  { id: 'spec', label: 'Specs' },
  { id: 'build', label: 'Build' },
] as const;

export type StepId = (typeof STEPS)[number]['id'];
