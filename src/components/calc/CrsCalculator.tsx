'use client';
import { useEffect, useMemo, useState } from 'react';
import { calculateCrs, registry, type CrsInput, type CrsRules } from '@/calc';
import { track } from '@/lib/analytics';
import { Breakdown, Improvements, ScoreDial } from './Result';
import { ClbFields, EducationSelect, Field, NumberSelect, Toggle, inputCls, years } from './fields';

const all = (n: number) => ({ reading: n, writing: n, listening: n, speaking: n });
const initial: CrsInput = {
  age: 29, withSpouse: false, education: 'bachelors', firstLanguage: all(7), secondLanguage: null, firstLanguageIs: 'english',
  canadianWorkYears: 0, foreignWorkYears: 0, certificateOfQualification: false, spouse: null,
  siblingInCanada: false, canadianEducation: 'none', provincialNomination: false,
};
const STORAGE = 'crs-input-v1';

export function CrsCalculator() {
  const rules = registry.getRuleSet<CrsRules>('ca-crs');
  const [input, setInput] = useState<CrsInput>(initial);
  const set = <K extends keyof CrsInput>(k: K, v: CrsInput[K]) => setInput((p) => ({ ...p, [k]: v }));

  // Restore from the shareable URL (?s=base64) or local storage.
  useEffect(() => {
    try {
      const s = new URLSearchParams(location.search).get('s');
      const raw = s ? atob(s) : localStorage.getItem(STORAGE);
      if (raw) setInput({ ...initial, ...(JSON.parse(raw) as Partial<CrsInput>) });
    } catch { /* ignore malformed state */ }
    track('calc_started', { calculatorId: 'ca-crs' });
  }, []);
  useEffect(() => {
    const raw = JSON.stringify(input);
    localStorage.setItem(STORAGE, raw);
    history.replaceState(null, '', `?s=${btoa(raw)}`);
  }, [input]);

  const result = useMemo(() => calculateCrs(input, rules), [input, rules]);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
      <form className="space-y-10" onSubmit={(e) => e.preventDefault()} aria-label="CRS inputs">
        <section className="space-y-5">
          <h2 className="text-2xl">About you</h2>
          <NumberSelect label="Age" value={input.age} onChange={(v) => set('age', v)} options={Array.from({ length: 50 }, (_, i) => ({ value: i + 16, label: i + 16 === 65 ? '65+' : String(i + 16) }))} help="Your age on the day you would receive an invitation." />
          <Toggle label="My spouse or partner will come with me to Canada" help="Leave unticked if they are a Canadian citizen or PR, or are not coming." checked={input.withSpouse}
            onChange={(v) => setInput((p) => ({ ...p, withSpouse: v, spouse: v ? (p.spouse ?? { education: 'bachelors', language: null, canadianWorkYears: 0 }) : null }))} />
          <EducationSelect label="Highest level of education (with ECA if foreign)" value={input.education} onChange={(v) => set('education', v)} />
          <Field label="Canadian post-secondary education">
            <select className={inputCls} value={input.canadianEducation} onChange={(e) => set('canadianEducation', e.target.value as CrsInput['canadianEducation'])}>
              <option value="none">None</option><option value="one-to-two">One- or two-year credential</option><option value="three-plus">Three years or longer</option>
            </select>
          </Field>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl">Language</h2>
          <Field label="First official language">
            <select className={inputCls} value={input.firstLanguageIs} onChange={(e) => set('firstLanguageIs', e.target.value as 'english' | 'french')}>
              <option value="english">English</option><option value="french">French</option>
            </select>
          </Field>
          <ClbFields legend="First language results (CLB)" value={input.firstLanguage} onChange={(v) => set('firstLanguage', v)} />
          <Toggle label={`I have test results in ${input.firstLanguageIs === 'english' ? 'French' : 'English'} too`} checked={!!input.secondLanguage} onChange={(v) => set('secondLanguage', v ? all(5) : null)} />
          {input.secondLanguage ? <ClbFields legend="Second language results (CLB / NCLC)" value={input.secondLanguage} onChange={(v) => set('secondLanguage', v)} /> : null}
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl">Work experience</h2>
          <NumberSelect label="Skilled work experience in Canada (last 10 years)" value={input.canadianWorkYears} onChange={(v) => set('canadianWorkYears', v)} options={years(5)} />
          <NumberSelect label="Skilled work experience outside Canada (last 10 years)" value={input.foreignWorkYears} onChange={(v) => set('foreignWorkYears', v)} options={years(3)} />
          <Toggle label="I have a Canadian certificate of qualification in a trade" checked={input.certificateOfQualification} onChange={(v) => set('certificateOfQualification', v)} />
        </section>

        {input.spouse ? (
          <section className="space-y-5">
            <h2 className="text-2xl">Your spouse or partner</h2>
            <EducationSelect label="Spouse’s highest education" value={input.spouse.education} onChange={(v) => set('spouse', { ...input.spouse!, education: v })} />
            <Toggle label="My spouse has language test results" checked={!!input.spouse.language} onChange={(v) => set('spouse', { ...input.spouse!, language: v ? all(5) : null })} />
            {input.spouse.language ? <ClbFields legend="Spouse’s language results (CLB)" value={input.spouse.language} onChange={(v) => set('spouse', { ...input.spouse!, language: v })} /> : null}
            <NumberSelect label="Spouse’s skilled work experience in Canada" value={input.spouse.canadianWorkYears} onChange={(v) => set('spouse', { ...input.spouse!, canadianWorkYears: v })} options={years(5)} />
          </section>
        ) : null}

        <section className="space-y-5">
          <h2 className="text-2xl">Additional</h2>
          <Toggle label="I have a provincial or territorial nomination" checked={input.provincialNomination} onChange={(v) => set('provincialNomination', v)} />
          <Toggle label="I (or my spouse) have a sibling in Canada who is a citizen or PR" checked={input.siblingInCanada} onChange={(v) => set('siblingInCanada', v)} />
        </section>
      </form>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-(--radius-panel) border border-line bg-white p-8">
          <div aria-live="polite"><ScoreDial total={result.total} max={1200} label="Estimated CRS score" /></div>
          <div className="mt-8"><Breakdown result={result} /></div>
          <div className="mt-8"><Improvements result={result} /></div>
          <a href="/book" className="mt-8 flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-white">Discuss your score with a consultant</a>
        </div>
      </aside>
    </div>
  );
}
