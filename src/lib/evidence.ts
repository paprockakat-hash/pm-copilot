import type { Opportunity } from '../data/types';

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** "6 quotes, 2 metrics", counted from the evidence so the label can't drift from it. */
export function evidenceLabel({ quotes, metrics }: Pick<Opportunity, 'quotes' | 'metrics'>): string {
  return [count(quotes.length, 'quote'), metrics.length ? count(metrics.length, 'metric') : null].filter(Boolean).join(', ');
}
