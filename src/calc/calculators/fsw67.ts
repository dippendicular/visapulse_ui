import type { BreakdownItem, CalcResult, RuleSet } from '../engine/types';
import type { Fsw67Rules } from '../rules/ca-fsw67-2025-03-25';
import { ABILITIES, minClb, step, type Clb4, type Education } from '../rules/shared';

export interface Fsw67Input {
  age: number;
  education: Education;
  firstLanguage: Clb4;
  secondLanguage: Clb4 | null;
  skilledWorkYears: number;
  arrangedEmployment: boolean;
  adaptability: { spouseLanguageClb4: boolean; yourStudyInCanada: boolean; spouseStudyInCanada: boolean; yourWorkInCanada: boolean; spouseWorkInCanada: boolean; relativeInCanada: boolean };
}

export function calculateFsw67(input: Fsw67Input, rules: RuleSet<Fsw67Rules>): CalcResult {
  const r = rules.rules;
  const items: BreakdownItem[] = [];
  const reasons: string[] = [];
  const add = (factor: string, label: string, points: number, max: number) => items.push({ factor, label, points: Math.min(points, max), max });

  const first = ABILITIES.reduce((s, a) => s + step(r.language.perAbility, input.firstLanguage[a]), 0);
  const second = input.secondLanguage && minClb(input.secondLanguage) >= 5 ? r.language.secondAllClb5 : 0;
  add('language', 'Official languages', first + second, 28);
  add('education', 'Education', r.education[input.education], 25);
  add('experience', 'Work experience', step(r.experience, input.skilledWorkYears), 15);
  const { full, fullPoints, zeroFrom } = r.age;
  const agePts = input.age < full[0] || input.age >= zeroFrom ? 0 : input.age <= full[1] ? fullPoints : fullPoints - (input.age - full[1]);
  add('age', 'Age', agePts, 12);
  add('arranged-employment', 'Arranged employment', input.arrangedEmployment ? r.arrangedEmployment : 0, 10);
  const ad = r.adaptability, x = input.adaptability;
  const adapt = (x.spouseLanguageClb4 ? ad.spouseLanguage : 0) + (x.yourStudyInCanada ? ad.yourStudy : 0) + (x.spouseStudyInCanada ? ad.spouseStudy : 0)
    + (x.yourWorkInCanada ? ad.yourWork : 0) + (x.spouseWorkInCanada ? ad.spouseWork : 0) + (input.arrangedEmployment ? ad.arrangedEmployment : 0) + (x.relativeInCanada ? ad.relative : 0);
  add('adaptability', 'Adaptability', adapt, ad.max);

  const total = items.reduce((s, i) => s + i.points, 0);
  if (minClb(input.firstLanguage) < r.language.minClb) reasons.push(`Minimum CLB ${r.language.minClb} in all four abilities of your first official language is required.`);
  if (input.skilledWorkYears < 1) reasons.push('At least one year of continuous skilled work experience is required.');
  if (total < r.passMark) reasons.push(`Your score is below the pass mark of ${r.passMark}.`);
  return { calculatorId: 'ca-fsw67', ruleVersion: rules.version, total, max: 100, breakdown: items, eligible: reasons.length === 0, reasons, improvements: [] };
}
