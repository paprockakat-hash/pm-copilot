import { DEFAULT_LEADS } from '../data/sample';
import type { Lead, LeadStage } from '../data/types';
import { usePersistentState } from './storage';

/** Stage names used before the cycle tabs were renamed; lists saved then are still in browsers. */
const OLD_STAGES: Record<string, LeadStage> = { Synthesis: 'Evidence', Opportunities: 'Evidence', Spec: 'Specs' };

export const withCurrentStage = (lead: Lead): Lead => ({ ...lead, stage: OLD_STAGES[lead.stage] ?? lead.stage });

/** Shared list of leads (Leads page, lead workspace, and "Turn into lead" on Discovery). */
export function useLeads() {
  const [leads, setLeads] = usePersistentState<Lead[]>('leads', DEFAULT_LEADS);
  return [leads.map(withCurrentStage), setLeads] as const;
}

export function newLead(name: string, id = `lead-${Date.now()}`, now = new Date()): Lead {
  return {
    id,
    name,
    editedLabel: 'Edited just now',
    stage: 'Evidence',
    creator: 'You',
    createdLabel: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  };
}
