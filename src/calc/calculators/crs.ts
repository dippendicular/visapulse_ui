import { suggestImprovements } from '../engine/points';
import type { BreakdownItem, CalcResult, RuleSet } from '../engine/types';
import type { CrsRules } from '../rules/ca-crs-2025-03-25';
import { ABILITIES, minClb, step, type Clb4, type Education } from '../rules/shared';

export interface CrsInput {
  age: number;
  /** Spouse/partner coming with you and not a Canadian citizen or PR. */
  withSpouse: boolean;
  education: Education;
  firstLanguage: Clb4;
  secondLanguage: Clb4 | null;
  /** Which official language `firstLanguage` is — needed for French bonus points. */
  firstLanguageIs: 'english' | 'french';
  canadianWorkYears: number; // 0..5 (5 = 5+)
  foreignWorkYears: number; // 0..3 (3 = 3+)
  certificateOfQualification: boolean;
  spouse: { education: Education; language: Clb4 | null; canadianWorkYears: number } | null;
  siblingInCanada: boolean;
  canadianEducation: 'none' | 'one-to-two' | 'three-plus';
  provincialNomination: boolean;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.floor(n)));
const ONE_YEAR_PLUS: Education[] = ['one-year', 'two-year', 'bachelors'];
const TWO_OR_MORE: Education[] = ['two-or-more', 'masters', 'doctoral'];

function score(input: CrsInput, r: CrsRules) {
  const s = input.withSpouse && input.spouse ? 1 : 0; // index into [single, withSpouse]
  const items: BreakdownItem[] = [];
  const add = (factor: string, label: string, points: number, max: number) => items.push({ factor, label, points: Math.min(points, max), max });

  // A. Core / human capital
  add('age', 'Age', r.age[clamp(input.age, 0, 99)]?.[s] ?? 0, s ? 100 : 110);
  add('education', 'Education', r.education[input.education][s], s ? 140 : 150);
  const firstLang = ABILITIES.reduce((sum, a) => sum + (r.firstLanguage.find(([min]) => input.firstLanguage[a] >= min)?.[1][s] ?? 0), 0);
  add('first-language', 'First official language', firstLang, s ? 128 : 136);
  const second = input.secondLanguage;
  const secondLang = second ? ABILITIES.reduce((sum, a) => sum + step(r.secondLanguage.rows, second[a]), 0) : 0;
  add('second-language', 'Second official language', secondLang, r.secondLanguage.max[s]);
  add('canadian-work', 'Canadian work experience', r.canadianWork[clamp(input.canadianWorkYears, 0, 5)]![s], s ? 70 : 80);

  // B. Spouse factors
  if (s && input.spouse) {
    const sp = input.spouse;
    add('spouse-education', 'Spouse: education', r.spouse.education[sp.education], 10);
    const spLang = sp.language ? ABILITIES.reduce((sum, a) => sum + step(r.spouse.language, sp.language![a]), 0) : 0;
    add('spouse-language', 'Spouse: first official language', spLang, 20);
    add('spouse-canadian-work', 'Spouse: Canadian work experience', r.spouse.canadianWork[clamp(sp.canadianWorkYears, 0, 5)]!, 10);
  }

  // C. Skill transferability
  const t = r.transferability;
  const lang = minClb(input.firstLanguage);
  const langIdx = lang >= 9 ? 1 : lang >= 7 ? 0 : null; // null = below CLB 7, no transferability points
  const eduBand = TWO_OR_MORE.includes(input.education) ? 'twoOrMore' : ONE_YEAR_PLUS.includes(input.education) ? 'oneYear' : null;
  const cdn = clamp(input.canadianWorkYears, 0, 5);
  const cdnIdx = cdn >= 2 ? 1 : cdn >= 1 ? 0 : null;
  const foreign = clamp(input.foreignWorkYears, 0, 3);
  const foreignBand = foreign >= 3 ? 'threePlus' : foreign >= 1 ? 'oneToTwo' : null;

  const eduLang = eduBand && langIdx !== null ? t.eduLang[eduBand][langIdx]! : 0;
  const eduCdn = eduBand && cdnIdx !== null ? t.eduCdnWork[eduBand][cdnIdx]! : 0;
  const forLang = foreignBand && langIdx !== null ? t.foreignLang[foreignBand][langIdx]! : 0;
  const forCdn = foreignBand && cdnIdx !== null ? t.foreignCdnWork[foreignBand][cdnIdx]! : 0;
  const cert = input.certificateOfQualification ? (lang >= 7 ? t.certLang[1] : lang >= 5 ? t.certLang[0] : 0) : 0;
  const transfer = Math.min(Math.min(eduLang + eduCdn, t.groupCap) + Math.min(forLang + forCdn, t.groupCap) + cert, t.max);
  add('transferability', 'Skill transferability', transfer, t.max);

  // D. Additional points
  const a = r.additional;
  const french = input.firstLanguageIs === 'french' ? input.firstLanguage : input.secondLanguage;
  const english = input.firstLanguageIs === 'english' ? input.firstLanguage : input.secondLanguage;
  let frenchPts = 0;
  if (french && minClb(french) >= 7) frenchPts = english && minClb(english) >= 5 ? a.frenchStrongEnglish : a.frenchWeakEnglish;
  const cdnEdu = input.canadianEducation === 'three-plus' ? a.canadianEducation.threePlus : input.canadianEducation === 'one-to-two' ? a.canadianEducation.oneToTwo : 0;
  const additional = (input.siblingInCanada ? a.sibling : 0) + frenchPts + cdnEdu + (input.provincialNomination ? a.pnp : 0);
  add('additional', 'Additional points', additional, a.max);

  return { items, total: items.reduce((x, i) => x + i.points, 0) };
}

const bump = (c: Clb4, to: number): Clb4 => ({ reading: Math.max(c.reading, to), writing: Math.max(c.writing, to), listening: Math.max(c.listening, to), speaking: Math.max(c.speaking, to) });

export function calculateCrs(input: CrsInput, rules: RuleSet<CrsRules>): CalcResult {
  const { items, total } = score(input, rules.rules);
  const run = (i: CrsInput) => score(i, rules.rules).total;
  const lang = minClb(input.firstLanguage);
  const improvements = suggestImprovements(input, run, [
    ...(lang < 9 ? [{ action: 'Reach CLB 9 in all four first-language abilities', effort: 'med' as const, apply: (i: CrsInput) => ({ ...i, firstLanguage: bump(i.firstLanguage, 9) }) }] : []),
    ...(lang < 10 ? [{ action: 'Reach CLB 10 in all four first-language abilities', effort: 'high' as const, apply: (i: CrsInput) => ({ ...i, firstLanguage: bump(i.firstLanguage, 10) }) }] : []),
    { action: 'Take a French test and reach NCLC 7 in all abilities', effort: 'high' as const, apply: (i: CrsInput) => i.firstLanguageIs === 'english' ? { ...i, secondLanguage: bump(i.secondLanguage ?? { reading: 0, writing: 0, listening: 0, speaking: 0 }, 7) } : i },
    ...(input.canadianWorkYears < 5 ? [{ action: 'Gain one more year of skilled work in Canada', effort: 'high' as const, apply: (i: CrsInput) => ({ ...i, canadianWorkYears: i.canadianWorkYears + 1 }) }] : []),
    ...(input.foreignWorkYears < 3 ? [{ action: 'Gain one more year of skilled work experience', effort: 'high' as const, apply: (i: CrsInput) => ({ ...i, foreignWorkYears: i.foreignWorkYears + 1 }) }] : []),
    ...(!TWO_OR_MORE.includes(input.education) ? [{ action: 'Complete a master’s degree (with ECA)', effort: 'high' as const, apply: (i: CrsInput) => ({ ...i, education: 'masters' as const }) }] : []),
    ...(input.spouse && !input.spouse.language ? [{ action: 'Spouse takes a language test (CLB 7+)', effort: 'low' as const, apply: (i: CrsInput) => ({ ...i, spouse: i.spouse && { ...i.spouse, language: { reading: 7, writing: 7, listening: 7, speaking: 7 } } }) }] : []),
    ...(!input.provincialNomination ? [{ action: 'Receive a provincial nomination', effort: 'high' as const, apply: (i: CrsInput) => ({ ...i, provincialNomination: true }) }] : []),
  ]);
  return { calculatorId: 'ca-crs', ruleVersion: rules.version, total, max: 1200, breakdown: items, improvements };
}
