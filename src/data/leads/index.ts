import type { LeadData } from '../types';
import { CHURN } from './churn';
import { ENTERPRISE } from './enterprise';
import { ONBOARDING } from './onboarding';
import { RATE_LIMITS } from './rateLimits';

/** The sample leads' data, keyed by lead id. */
export const LEAD_DATA: Record<string, LeadData> = {
  'q3-churn': CHURN,
  onboarding: ONBOARDING,
  enterprise: ENTERPRISE,
  'rate-limit': RATE_LIMITS,
};

/** Leads made from a Discovery theme have no data of their own yet; they show the churn sample. */
export const leadData = (leadId: string): LeadData => LEAD_DATA[leadId] ?? CHURN;
