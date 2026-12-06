/** Education levels shared by CRS and FSW. */
export const EDUCATION = ['none', 'secondary', 'one-year', 'two-year', 'bachelors', 'two-or-more', 'masters', 'doctoral'] as const;
export type Education = (typeof EDUCATION)[number];

export const EDUCATION_LABELS: Record<Education, string> = {
  none: 'Less than secondary school',
  secondary: 'Secondary school (high school) diploma',
  'one-year': 'One-year post-secondary programme',
  'two-year': 'Two-year post-secondary programme',
  bachelors: 'Bachelor’s degree or three-year+ post-secondary programme',
  'two-or-more': 'Two or more credentials, one of them three years or longer',
  masters: 'Master’s degree or professional degree (licensed profession)',
  doctoral: 'Doctoral (PhD)',
};

/** CLB level per ability. */
export interface Clb4 { reading: number; writing: number; listening: number; speaking: number }
export const ABILITIES = ['reading', 'writing', 'listening', 'speaking'] as const;
export const minClb = (c: Clb4) => Math.min(c.reading, c.writing, c.listening, c.speaking);

/** Step lookup: first row whose `min` is <= value (rows sorted descending). */
export const step = (rows: readonly (readonly [number, number])[], value: number) => rows.find(([min]) => value >= min)?.[1] ?? 0;
