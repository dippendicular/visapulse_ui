import { describe, expect, it } from 'vitest';
import { calculateCrs, calculateFsw67, registry, toClb, type CrsInput, type Fsw67Input } from '../index';

// Hand-computed from the 2025-03-25 tables. SPEC-QUESTION: add IRCC's official worked examples once verified.
const all = (n: number) => ({ reading: n, writing: n, listening: n, speaking: n });
const crsRules = registry.getRuleSet<import('../index').CrsRules>('ca-crs', '2025-06-01');
const base: CrsInput = {
  age: 29, withSpouse: false, education: 'bachelors', firstLanguage: all(9), secondLanguage: null, firstLanguageIs: 'english',
  canadianWorkYears: 0, foreignWorkYears: 3, certificateOfQualification: false, spouse: null,
  siblingInCanada: false, canadianEducation: 'none', provincialNomination: false,
};

describe('CRS 2025-03-25', () => {
  it('single, 29, bachelor’s, CLB 9, 3 yrs foreign work = 429', () => {
    expect(calculateCrs(base, crsRules).total).toBe(429);
  });
  it('with spouse, 30, master’s, CLB 8, 1 yr Canadian, 2 yrs foreign = 440', () => {
    const r = calculateCrs({ ...base, age: 30, withSpouse: true, education: 'masters', firstLanguage: all(8), canadianWorkYears: 1, foreignWorkYears: 2,
      spouse: { education: 'bachelors', language: all(7), canadianWorkYears: 0 } }, crsRules);
    expect(r.total).toBe(440);
  });
  it('provincial nomination adds 600', () => {
    expect(calculateCrs({ ...base, provincialNomination: true }, crsRules).total).toBe(1029);
  });
  it('French NCLC 7 with strong English adds second-language + 50 bonus', () => {
    expect(calculateCrs({ ...base, secondLanguage: all(7) }, crsRules).total).toBe(491);
  });
  it('total equals sum of breakdown and never exceeds max', () => {
    const r = calculateCrs({ ...base, provincialNomination: true, siblingInCanada: true, canadianEducation: 'three-plus' }, crsRules);
    expect(r.total).toBe(r.breakdown.reduce((s, b) => s + b.points, 0));
    r.breakdown.forEach((b) => expect(b.points).toBeLessThanOrEqual(b.max));
  });
  it('age 45+ and under 18 score zero for age', () => {
    expect(calculateCrs({ ...base, age: 45 }, crsRules).breakdown.find((b) => b.factor === 'age')?.points).toBe(0);
    expect(calculateCrs({ ...base, age: 17 }, crsRules).breakdown.find((b) => b.factor === 'age')?.points).toBe(0);
  });
  it('suggests only positive improvements', () => {
    calculateCrs(base, crsRules).improvements.forEach((i) => expect(i.deltaPoints).toBeGreaterThan(0));
  });
});

describe('FSW 67', () => {
  const rules = registry.getRuleSet<import('../index').Fsw67Rules>('ca-fsw67', '2025-06-01');
  const f: Fsw67Input = { age: 29, education: 'bachelors', firstLanguage: all(9), secondLanguage: null, skilledWorkYears: 3, arrangedEmployment: false,
    adaptability: { spouseLanguageClb4: false, yourStudyInCanada: false, spouseStudyInCanada: false, yourWorkInCanada: false, spouseWorkInCanada: false, relativeInCanada: false } };
  it('29, bachelor’s, CLB 9, 3 yrs = 68, eligible', () => {
    const r = calculateFsw67(f, rules);
    expect(r.total).toBe(68);
    expect(r.eligible).toBe(true);
  });
  it('CLB 7 drops below 67', () => {
    const r = calculateFsw67({ ...f, firstLanguage: all(7) }, rules);
    expect(r.total).toBe(60);
    expect(r.eligible).toBe(false);
  });
  it('requires CLB 7 minimum', () => {
    expect(calculateFsw67({ ...f, firstLanguage: { ...all(9), speaking: 6 } }, rules).eligible).toBe(false);
  });
});

describe('CLB converter', () => {
  const rules = registry.getRuleSet<import('../index').ClbRules>('lang-convert', '2025-06-01');
  it('IELTS 7/7/8/7 = CLB 9 across the board', () => {
    expect(toClb('ielts', { reading: 7, writing: 7, listening: 8, speaking: 7 }, rules)).toEqual(all(9));
  });
  it('IELTS mixed scores map per ability', () => {
    expect(toClb('ielts', { reading: 6.5, writing: 6, listening: 7.5, speaking: 6.5 }, rules)).toEqual({ reading: 8, writing: 7, listening: 8, speaking: 8 });
  });
  it('CELPIP 12 caps at CLB 10', () => {
    expect(toClb('celpip', all(12), rules)).toEqual(all(10));
  });
});

describe('registry', () => {
  it('has no rule set before its effective date', () => {
    expect(() => registry.getRuleSet('ca-crs', '2025-03-24')).toThrow();
  });
});
