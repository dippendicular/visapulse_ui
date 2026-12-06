export type Effort = 'low' | 'med' | 'high';

export interface BreakdownItem {
  factor: string;
  label: string;
  points: number;
  max: number;
}

export interface CalcResult {
  calculatorId: string;
  ruleVersion: string;
  total: number;
  max?: number;
  breakdown: BreakdownItem[];
  eligible?: boolean;
  reasons?: string[];
  improvements: { action: string; deltaPoints: number; effort: Effort }[];
  comparisons?: { label: string; value: number; source: string; asOf: string }[];
}

/** A versioned rule set. Rules are data, never hardcoded in components (CLAUDE.md rule 3). */
export interface RuleSet<TRules = unknown> {
  calculatorId: string;
  /** e.g. "2025-03-25" — usually equal to effectiveFrom. */
  version: string;
  /** ISO date (YYYY-MM-DD) the rules take effect. */
  effectiveFrom: string;
  source: { label: string; url: string };
  /** Null until a person checks the rules against the official source. Production build fails while null. */
  lastVerified: string | null;
  rules: TRules;
}

/** Factor table: maps a discrete input value to points. */
export interface FactorTable {
  factor: string;
  label: string;
  max: number;
  /** Points by input key. Missing key = 0 points. */
  points: Record<string, number>;
}
