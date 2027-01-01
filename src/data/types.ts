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
  | { type: 'bar'; measure: string; steps: { label: string; value: number }[] }
  /** Paired dots per row: what was promised against what happened. */
  | { type: 'compare'; measure: string; seriesNames: [string, string]; unit: string; max: number; rows: { label: string; from: number; to: number }[] }
  /** Touching columns; those from `highlightFrom` on are picked out. Values are percentages. */
  | { type: 'histogram'; measure: string; max: number; highlightFrom: number; steps: { label: string; value: number }[] }
  /** Horizontal bars, biggest first. */
  | { type: 'ranking'; measure: string; max: number; steps: { label: string; value: number }[] }
  /** One or more lines over time. The last line is the one picked out and read on hover. */
  | { type: 'lines'; measure: string; max: number; tickValues: number[]; unit: string; points: string[]; /** Which points get an x-axis label. */ pointLabels: number[]; lines: ChartLine[] }
  /** One column per hour of the day, against a limit. */
  | { type: 'hours'; measure: string; max: number; tickValues: number[]; limit: number; values: number[] };

export interface ChartLine {
  /** Empty when the chart has a single line. */
  name: string;
  values: number[];
  /** Put the end label under the line, to keep it clear of the other one. */
  below?: boolean;
  /** Label the first value too. */
  showFirst?: boolean;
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

export interface LeadSummary {
  lead: string;
  /** Where in the customer's journey each opportunity shows up. */
  stages: { stage: string; opportunityId: string; text: string }[];
  next: string;
}

/** Everything behind one lead's page. */
export interface LeadData {
  opportunities: Opportunity[];
  /** A pre-written draft per opportunity, keyed by its id. */
  specs: Record<string, SpecDraft>;
  summary: LeadSummary;
  /** Specs that already exist when the lead is first opened, so the sample leads sit at different stages. */
  started?: Record<string, Pick<Spec, 'status' | 'edited'>>;
}
