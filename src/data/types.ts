export type Confidence = 'high' | 'medium' | 'low';

export type LeadStage = 'Synthesis' | 'Opportunities' | 'Spec';

export interface Lead {
  id: string;
  name: string;
  editedLabel: string;
  stage: LeadStage;
  creator: string;
  createdLabel: string;
}

export interface Evidence {
  quote: string;
  attribution: string;
  /** When it was said, e.g. "Aug 14, 2026". */
  date?: string;
}

export interface MetricEvidence {
  text: string;
  source: string;
  measuredAt: string;
}

export interface Theme {
  id: string;
  name: string;
  confidence: Confidence;
  confidenceLabel: string;
  meta: string;
  quote: Evidence;
  detailMeta: string;
  sources: string[];
  evidence: Evidence[];
}

export interface Opportunity {
  id: string;
  rank: number;
  title: string;
  reason: string;
  confidence: Confidence;
  confidenceLabel: string;
  quotes: Required<Evidence>[];
  metrics: MetricEvidence[];
}

export type StepState = 'complete' | 'current' | 'upcoming';

export interface WorkflowStep {
  label: string;
  state: StepState;
}

export interface Source {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  syncedLabel: string | null;
}

export interface Quarter {
  id: string;
  label: string;
}
