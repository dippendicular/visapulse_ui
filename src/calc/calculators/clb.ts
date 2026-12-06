import type { RuleSet } from '../engine/types';
import type { ClbRules } from '../rules/lang-clb-2025-03-25';
import { ABILITIES, type Clb4 } from '../rules/shared';

export type LanguageTest = keyof ClbRules['tests'];

/** Convert test scores to CLB per ability. Below the lowest row → CLB 3 or less (returned as 0). */
export function toClb(test: LanguageTest, scores: Clb4, rules: RuleSet<ClbRules>): Clb4 {
  const table = rules.rules.tests[test].table;
  const out = { reading: 0, writing: 0, listening: 0, speaking: 0 };
  for (const a of ABILITIES) out[a] = table.find((row) => scores[a] >= row[a])?.clb ?? 0;
  return out;
}
