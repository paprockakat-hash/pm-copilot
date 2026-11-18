import { DEFAULT_LEADS } from '../data/sample';
import type { Lead } from '../data/types';
import { usePersistentState } from './storage';

/** Shared list of leads (Leads page, lead workspace, and "Turn into lead" on Discovery). */
export function useLeads() {
  return usePersistentState<Lead[]>('leads', DEFAULT_LEADS);
}

export function newLead(name: string, id = `lead-${Date.now()}`, now = new Date()): Lead {
  return {
    id,
    name,
    editedLabel: 'Edited just now',
    stage: 'Synthesis',
    creator: 'You',
    createdLabel: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  };
}
