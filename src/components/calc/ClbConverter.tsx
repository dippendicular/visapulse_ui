'use client';
import { useMemo, useState } from 'react';
import { ABILITIES, registry, toClb, type ClbRules, type LanguageTest } from '@/calc';
import { Field, inputCls } from './fields';

export function ClbConverter() {
  const rules = registry.getRuleSet<ClbRules>('lang-convert');
  const [test, setTest] = useState<LanguageTest>('ielts');
  const [scores, setScores] = useState({ reading: 6, writing: 6, listening: 6, speaking: 6 });
  const clb = useMemo(() => toClb(test, scores, rules), [test, scores, rules]);
  const isIelts = test === 'ielts';
  const opts = isIelts ? Array.from({ length: 19 }, (_, n) => n * 0.5) : Array.from({ length: 13 }, (_, n) => n);

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-label="Language scores">
        <Field label="Test">
          <select className={inputCls} value={test} onChange={(e) => { const t = e.target.value as LanguageTest; setTest(t); setScores(t === 'ielts' ? { reading: 6, writing: 6, listening: 6, speaking: 6 } : { reading: 7, writing: 7, listening: 7, speaking: 7 }); }}>
            {(Object.keys(rules.rules.tests) as LanguageTest[]).map((k) => <option key={k} value={k}>{rules.rules.tests[k].label}</option>)}
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          {ABILITIES.map((a) => (
            <Field key={a} label={a[0]!.toUpperCase() + a.slice(1)}>
              <select className={inputCls} value={scores[a]} onChange={(e) => setScores({ ...scores, [a]: Number(e.target.value) })}>
                {opts.map((o) => <option key={o} value={o}>{isIelts ? o.toFixed(1) : o}</option>)}
              </select>
            </Field>
          ))}
        </div>
      </form>
      <div className="rounded-(--radius-panel) border border-line bg-white p-8" aria-live="polite">
        <h2 className="font-sans text-lg font-medium">Your CLB levels</h2>
        <dl className="mt-6 grid grid-cols-2 gap-6">
          {ABILITIES.map((a) => (
            <div key={a}><dt className="text-sm capitalize text-muted">{a}</dt><dd className="font-display text-4xl">{clb[a] ? `CLB ${clb[a]}` : '≤ 3'}</dd></div>
          ))}
        </dl>
        <p className="mt-6 text-sm">Lowest ability: <strong>CLB {Math.min(...ABILITIES.map((a) => clb[a])) || '3 or less'}</strong>. Most programs look at your lowest ability.</p>
      </div>
    </div>
  );
}
