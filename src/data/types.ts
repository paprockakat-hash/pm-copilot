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
  /** Present for metrics the Lead workspace charts. */
  chart?: MetricChartData;
}

export type MetricChartData =
  | { type: 'line'; measure: string; /** Percent per day, signup day first. */ series: number[] }
  | { type: 'bar'; measure: string; steps: { label: string; value: number }[] };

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

export interface Source {
  id: string;
  name: string;
  description: string;
  connected: boolean;
}

export interface Quarter {
  id: string;
  label: string;
}

export interface EvidenceRefs {
  quoteRefs: number[];
  metricRefs: number[];
}

export interface SpecChange extends EvidenceRefs {
  id: string;
  text: string;
}

export interface SpecTask {
  id: string;
  text: string;
  /** "Done when…" */
  done: string;
  /** The change this task delivers; its evidence is the task's evidence. */
  changeId: string;
  ticked?: boolean;
}

export interface SpecDraft {
  problem: string;
  goal: string;
  goalQuoteRefs: number[];
  goalMetricRefs: number[];
  changes: SpecChange[];
  outOfScope: string;
  tasks: SpecTask[];
}

export interface Spec extends SpecDraft {
  title: string;
  status: 'Draft' | 'Ready';
  edited: string;
}
