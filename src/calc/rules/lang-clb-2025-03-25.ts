import type { RuleSet } from '../engine/types';

/** Minimum test score per ability for each CLB level (descending). */
export type ClbTable = readonly { clb: number; reading: number; writing: number; listening: number; speaking: number }[];

export interface ClbRules { tests: Record<'ielts' | 'celpip', { label: string; table: ClbTable }> }

export const clb20250325: RuleSet<ClbRules> = {
  calculatorId: 'lang-convert',
  version: '2025-03-25',
  effectiveFrom: '2025-03-25',
  source: { label: 'IRCC — Language test equivalency charts', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-requirements/language-testing.html' },
  lastVerified: null, // SPEC-QUESTION: verify; add PTE Core, TEF Canada, TCF Canada once checked.
  rules: {
    tests: {
      ielts: {
        label: 'IELTS General Training',
        table: [
          { clb: 10, reading: 8, writing: 7.5, listening: 8.5, speaking: 7.5 },
          { clb: 9, reading: 7, writing: 7, listening: 8, speaking: 7 },
          { clb: 8, reading: 6.5, writing: 6.5, listening: 7.5, speaking: 6.5 },
          { clb: 7, reading: 6, writing: 6, listening: 6, speaking: 6 },
          { clb: 6, reading: 5, writing: 5.5, listening: 5.5, speaking: 5.5 },
          { clb: 5, reading: 4, writing: 5, listening: 5, speaking: 5 },
          { clb: 4, reading: 3.5, writing: 4, listening: 4.5, speaking: 4 },
        ],
      },
      celpip: {
        label: 'CELPIP-General',
        table: [10, 9, 8, 7, 6, 5, 4].map((n) => ({ clb: n, reading: n, writing: n, listening: n, speaking: n })),
      },
    },
  },
};
