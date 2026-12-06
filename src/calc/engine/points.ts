import type { BreakdownItem, FactorTable } from './types';

/** Score one factor table for an input key, clamped to the table max. */
export function scoreFactor(table: FactorTable, key: string | undefined): BreakdownItem {
  const raw = key === undefined ? 0 : (table.points[key] ?? 0);
  return { factor: table.factor, label: table.label, points: Math.min(raw, table.max), max: table.max };
}

/** Sum breakdown items, optionally capping a group total. */
export function sumBreakdown(items: BreakdownItem[], cap?: number): number {
  const total = items.reduce((acc, i) => acc + i.points, 0);
  return cap === undefined ? total : Math.min(total, cap);
}

/**
 * Generate improvement suggestions by re-running a calculator with modified inputs (docs/06).
 * Returns only positive deltas, sorted by delta desc then effort asc.
 */
export function suggestImprovements<I>(
  base: I,
  run: (input: I) => number,
  variants: { action: string; effort: 'low' | 'med' | 'high'; apply: (input: I) => I }[],
): { action: string; deltaPoints: number; effort: 'low' | 'med' | 'high' }[] {
  const baseline = run(base);
  const order = { low: 0, med: 1, high: 2 } as const;
  return variants
    .map((v) => ({ action: v.action, effort: v.effort, deltaPoints: run(v.apply(base)) - baseline }))
    .filter((v) => v.deltaPoints > 0)
    .sort((a, b) => b.deltaPoints - a.deltaPoints || order[a.effort] - order[b.effort]);
}
