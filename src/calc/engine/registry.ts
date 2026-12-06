import type { RuleSet } from './types';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export class RuleRegistry {
  private readonly sets = new Map<string, RuleSet[]>();

  register(set: RuleSet): void {
    if (!ISO.test(set.effectiveFrom)) {
      throw new Error(`Rule set ${set.calculatorId}@${set.version}: effectiveFrom must be YYYY-MM-DD`);
    }
    const list = this.sets.get(set.calculatorId) ?? [];
    if (list.some((s) => s.effectiveFrom === set.effectiveFrom)) {
      throw new Error(`Duplicate effectiveFrom ${set.effectiveFrom} for ${set.calculatorId}`);
    }
    list.push(set);
    list.sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom));
    this.sets.set(set.calculatorId, list);
  }

  /** Latest rule set with effectiveFrom <= date (docs/06). */
  getRuleSet<T = unknown>(calculatorId: string, date: string = todayIso()): RuleSet<T> {
    const list = this.sets.get(calculatorId);
    if (!list?.length) throw new Error(`No rule sets registered for ${calculatorId}`);
    let match: RuleSet | undefined;
    for (const s of list) {
      if (s.effectiveFrom <= date) match = s;
      else break;
    }
    if (!match) throw new Error(`No rule set for ${calculatorId} effective on ${date}`);
    return match as RuleSet<T>;
  }

  versions(calculatorId: string): string[] {
    return (this.sets.get(calculatorId) ?? []).map((s) => s.version);
  }
}

export function todayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}
