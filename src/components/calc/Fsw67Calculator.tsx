'use client';
import { useMemo, useState } from 'react';
import { calculateFsw67, registry, type Fsw67Input, type Fsw67Rules } from '@/calc';
import { Breakdown, ScoreDial } from './Result';
import { ClbFields, EducationSelect, NumberSelect, Toggle, years } from './fields';

const all = (n: number) => ({ reading: n, writing: n, listening: n, speaking: n });

export function Fsw67Calculator() {
  const rules = registry.getRuleSet<Fsw67Rules>('ca-fsw67');
  const [i, setI] = useState<Fsw67Input>({
    age: 29, education: 'bachelors', firstLanguage: all(7), secondLanguage: null, skilledWorkYears: 1, arrangedEmployment: false,
    adaptability: { spouseLanguageClb4: false, yourStudyInCanada: false, spouseStudyInCanada: false, yourWorkInCanada: false, spouseWorkInCanada: false, relativeInCanada: false },
  });
  const ad = (k: keyof Fsw67Input['adaptability'], v: boolean) => setI((p) => ({ ...p, adaptability: { ...p.adaptability, [k]: v } }));
  const r = useMemo(() => calculateFsw67(i, rules), [i, rules]);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
      <form className="space-y-8" onSubmit={(e) => e.preventDefault()} aria-label="FSW inputs">
        <NumberSelect label="Age" value={i.age} onChange={(v) => setI({ ...i, age: v })} options={Array.from({ length: 40 }, (_, n) => ({ value: n + 16, label: String(n + 16) }))} />
        <EducationSelect label="Highest education (with ECA if foreign)" value={i.education} onChange={(v) => setI({ ...i, education: v })} />
        <ClbFields legend="First official language (CLB)" value={i.firstLanguage} onChange={(v) => setI({ ...i, firstLanguage: v })} />
        <Toggle label="I have CLB 5+ in all abilities of my second official language" checked={!!i.secondLanguage} onChange={(v) => setI({ ...i, secondLanguage: v ? all(5) : null })} />
        <NumberSelect label="Years of skilled work experience" value={i.skilledWorkYears} onChange={(v) => setI({ ...i, skilledWorkYears: v })} options={years(6)} />
        <Toggle label="I have a valid job offer that qualifies as arranged employment" checked={i.arrangedEmployment} onChange={(v) => setI({ ...i, arrangedEmployment: v })} />
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Adaptability</legend>
          <Toggle label="Spouse has CLB 4+ in English or French" checked={i.adaptability.spouseLanguageClb4} onChange={(v) => ad('spouseLanguageClb4', v)} />
          <Toggle label="I studied 2+ years full-time in Canada" checked={i.adaptability.yourStudyInCanada} onChange={(v) => ad('yourStudyInCanada', v)} />
          <Toggle label="My spouse studied 2+ years full-time in Canada" checked={i.adaptability.spouseStudyInCanada} onChange={(v) => ad('spouseStudyInCanada', v)} />
          <Toggle label="I worked 1+ year full-time in Canada (skilled)" checked={i.adaptability.yourWorkInCanada} onChange={(v) => ad('yourWorkInCanada', v)} />
          <Toggle label="My spouse worked 1+ year full-time in Canada" checked={i.adaptability.spouseWorkInCanada} onChange={(v) => ad('spouseWorkInCanada', v)} />
          <Toggle label="I or my spouse have a close relative in Canada (citizen/PR, 18+)" checked={i.adaptability.relativeInCanada} onChange={(v) => ad('relativeInCanada', v)} />
        </fieldset>
      </form>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-(--radius-panel) border border-line bg-white p-8" aria-live="polite">
          <ScoreDial total={r.total} max={100} label={`Pass mark: ${rules.rules.passMark}`} />
          <p className={`mt-4 text-center text-lg font-medium ${r.eligible ? 'text-accent-2' : 'text-accent'}`}>{r.eligible ? 'Likely meets the FSW grid' : 'Does not meet the FSW grid yet'}</p>
          {r.reasons?.length ? <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul> : null}
          <div className="mt-8"><Breakdown result={r} /></div>
        </div>
      </aside>
    </div>
  );
}
