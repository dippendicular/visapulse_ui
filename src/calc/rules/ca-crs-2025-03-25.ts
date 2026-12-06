import type { RuleSet } from '../engine/types';
import type { Education } from './shared';

/** [single, withSpouse] points. */
type Pair = readonly [number, number];

export interface CrsRules {
  age: Record<number, Pair>; // 18..44; others 0
  education: Record<Education, Pair>;
  firstLanguage: readonly (readonly [number, Pair])[]; // [minClb, pts per ability]
  secondLanguage: { rows: readonly (readonly [number, number])[]; max: Pair };
  canadianWork: readonly Pair[]; // index = years (0..5)
  spouse: {
    education: Record<Education, number>;
    language: readonly (readonly [number, number])[];
    canadianWork: readonly number[];
  };
  transferability: {
    eduLang: { oneYear: Pair; twoOrMore: Pair }; // [CLB7+, CLB9+]
    eduCdnWork: { oneYear: Pair; twoOrMore: Pair }; // [1 yr, 2+ yrs]
    foreignLang: { oneToTwo: Pair; threePlus: Pair }; // [CLB7+, CLB9+]
    foreignCdnWork: { oneToTwo: Pair; threePlus: Pair }; // [1 yr Cdn, 2+ yrs Cdn]
    certLang: Pair; // [CLB5+, CLB7+]
    groupCap: number; // education group and foreign-work group each capped
    max: number;
  };
  additional: {
    sibling: number;
    frenchWeakEnglish: number;
    frenchStrongEnglish: number;
    canadianEducation: { oneToTwo: number; threePlus: number };
    pnp: number;
    jobOffer: number; // removed from 2025-03-25
    max: number;
  };
}

// Transcribed from IRCC's CRS criteria. Job-offer points removed effective 2025-03-25.
export const crs20250325: RuleSet<CrsRules> = {
  calculatorId: 'ca-crs',
  version: '2025-03-25',
  effectiveFrom: '2025-03-25',
  source: { label: 'IRCC — Comprehensive Ranking System criteria', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html' },
  lastVerified: null, // SPEC-QUESTION: a person must check every table against the IRCC page above, then set the date.
  rules: {
    age: {
      18: [99, 90], 19: [105, 95], 20: [110, 100], 21: [110, 100], 22: [110, 100], 23: [110, 100], 24: [110, 100],
      25: [110, 100], 26: [110, 100], 27: [110, 100], 28: [110, 100], 29: [110, 100], 30: [105, 95], 31: [99, 90],
      32: [94, 85], 33: [88, 80], 34: [83, 75], 35: [77, 70], 36: [72, 65], 37: [66, 60], 38: [61, 55], 39: [55, 50],
      40: [50, 45], 41: [39, 35], 42: [28, 25], 43: [17, 15], 44: [6, 5],
    },
    education: {
      none: [0, 0], secondary: [30, 28], 'one-year': [90, 84], 'two-year': [98, 91], bachelors: [120, 112],
      'two-or-more': [128, 119], masters: [135, 126], doctoral: [150, 140],
    },
    firstLanguage: [[10, [34, 32]], [9, [31, 29]], [8, [23, 22]], [7, [17, 16]], [6, [9, 8]], [4, [6, 6]]],
    secondLanguage: { rows: [[9, 6], [7, 3], [5, 1]], max: [24, 22] },
    canadianWork: [[0, 0], [40, 35], [53, 46], [64, 56], [72, 63], [80, 70]],
    spouse: {
      education: { none: 0, secondary: 2, 'one-year': 6, 'two-year': 7, bachelors: 8, 'two-or-more': 9, masters: 10, doctoral: 10 },
      language: [[9, 5], [7, 3], [5, 1]],
      canadianWork: [0, 5, 7, 8, 9, 10],
    },
    transferability: {
      eduLang: { oneYear: [13, 25], twoOrMore: [25, 50] },
      eduCdnWork: { oneYear: [13, 25], twoOrMore: [25, 50] },
      foreignLang: { oneToTwo: [13, 25], threePlus: [25, 50] },
      foreignCdnWork: { oneToTwo: [13, 25], threePlus: [25, 50] },
      certLang: [25, 50],
      groupCap: 50,
      max: 100,
    },
    additional: {
      sibling: 15, frenchWeakEnglish: 25, frenchStrongEnglish: 50,
      canadianEducation: { oneToTwo: 15, threePlus: 30 }, pnp: 600, jobOffer: 0, max: 600,
    },
  },
};
