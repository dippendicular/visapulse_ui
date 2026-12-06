import { RuleRegistry } from './engine/registry';
import { clb20250325 } from './rules/lang-clb-2025-03-25';
import { crs20250325 } from './rules/ca-crs-2025-03-25';
import { fsw20250325 } from './rules/ca-fsw67-2025-03-25';

export * from './engine/types';
export * from './engine/registry';
export * from './engine/points';
export * from './rules/shared';
export { calculateCrs, type CrsInput } from './calculators/crs';
export { calculateFsw67, type Fsw67Input } from './calculators/fsw67';
export { toClb, type LanguageTest } from './calculators/clb';
export type { CrsRules } from './rules/ca-crs-2025-03-25';
export type { Fsw67Rules } from './rules/ca-fsw67-2025-03-25';
export type { ClbRules } from './rules/lang-clb-2025-03-25';

/** All versioned rule sets. Add new versions here; getRuleSet picks by effective date. */
export const registry = new RuleRegistry();
[crs20250325, fsw20250325, clb20250325].forEach((s) => registry.register(s));
