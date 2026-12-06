import type { RuleSet } from '../engine/types';
import type { Education } from './shared';

export interface Fsw67Rules {
  passMark: number;
  language: { perAbility: readonly (readonly [number, number])[]; minClb: number; secondAllClb5: number };
  education: Record<Education, number>;
  experience: readonly (readonly [number, number])[]; // [minYears, pts]
  age: { full: readonly [number, number]; fullPoints: number; zeroFrom: number };
  arrangedEmployment: number;
  adaptability: { spouseLanguage: number; yourStudy: number; spouseStudy: number; yourWork: number; spouseWork: number; arrangedEmployment: number; relative: number; max: number };
}

export const fsw20250325: RuleSet<Fsw67Rules> = {
  calculatorId: 'ca-fsw67',
  version: '2025-03-25',
  effectiveFrom: '2025-03-25',
  source: { label: 'IRCC — Six selection factors (FSW)', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html' },
  lastVerified: null, // SPEC-QUESTION: verify against IRCC, especially arranged-employment rules after 2025-03-25.
  rules: {
    passMark: 67,
    language: { perAbility: [[9, 6], [8, 5], [7, 4]], minClb: 7, secondAllClb5: 4 },
    education: { none: 0, secondary: 5, 'one-year': 15, 'two-year': 19, bachelors: 21, 'two-or-more': 22, masters: 23, doctoral: 25 },
    experience: [[6, 15], [4, 13], [2, 11], [1, 9]],
    age: { full: [18, 35], fullPoints: 12, zeroFrom: 47 },
    arrangedEmployment: 10,
    adaptability: { spouseLanguage: 5, yourStudy: 5, spouseStudy: 5, yourWork: 10, spouseWork: 5, arrangedEmployment: 5, relative: 5, max: 10 },
  },
};
