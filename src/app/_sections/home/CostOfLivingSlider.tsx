'use client';
import { useState } from 'react';
import { Section, SectionHeading, SourceNote } from '@/components/ui';
import type { CostOfLivingResponse } from '@/lib/api-types';
import { formatMoney } from '@/lib/format';

const profiles = [{ id: 'student', label: 'Student' }, { id: 'single', label: 'Single professional' }, { id: 'family', label: 'Family' }] as const;
const cats = ['rent', 'food', 'transport', 'utilities'] as const;
const select = 'mt-2 block min-h-12 w-full rounded-(--radius-input) border border-line bg-card px-4';

/** Compare monthly costs between any two cities, converted to one display currency. */
export function CostOfLivingSlider({ data }: { data: CostOfLivingResponse }) {
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(Math.min(1, data.cities.length - 1));
  const [pIdx, setPIdx] = useState(0);
  const profile = profiles[pIdx]!.id;
  const from = data.cities[fromIdx] ?? data.cities[0]!;
  const to = data.cities[toIdx] ?? data.cities[0]!;
  const conv = (c: typeof from, n: number) => n * c.fxRate;
  const total = (c: typeof from) => cats.reduce((s, k) => s + conv(c, c.profiles[profile][k]), 0);
  const rows = [{ c: from, t: total(from) }, { c: to, t: total(to) }];
  const max = Math.max(...rows.map((r) => r.t)) || 1;
  const money = (n: number) => formatMoney(n, data.displayCurrency);

  return (
    <Section labelledBy="cost-of-living-title">
      <SectionHeading id="cost-of-living-title" eyebrow="Cost of living" title="Compare monthly costs between cities" lead={`Shown in ${data.displayCurrency} so you can compare like for like.`} />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <label className="block text-sm font-medium">From
            <select className={select} value={fromIdx} onChange={(e) => setFromIdx(Number(e.target.value))}>{data.cities.map((c, i) => <option key={c.city} value={i}>{c.city}</option>)}</select>
          </label>
          <label className="block text-sm font-medium">To
            <select className={select} value={toIdx} onChange={(e) => setToIdx(Number(e.target.value))}>{data.cities.map((c, i) => <option key={c.city} value={i}>{c.city}</option>)}</select>
          </label>
          <label className="block text-sm font-medium">Lifestyle: {profiles[pIdx]!.label}
            <input type="range" min={0} max={2} step={1} value={pIdx} onChange={(e) => setPIdx(Number(e.target.value))} className="mt-3 w-full accent-accent" aria-valuetext={profiles[pIdx]!.label} />
          </label>
        </div>
        <div>
          {rows.map((row, i) => (
            <div key={`${row.c.city}-${i}`} className="mb-6">
              <div className="flex justify-between text-sm"><span className="font-medium">{row.c.city}</span><span className="tabular-nums">{money(row.t)} / month</span></div>
              <div className="mt-2 h-3 rounded-full bg-line"><div className="h-3 rounded-full bg-accent-2 transition-[width] duration-500" style={{ width: `${(row.t / max) * 100}%` }} /></div>
              <dl className="mt-2 grid grid-cols-4 gap-2 text-xs text-muted">
                {cats.map((k) => <div key={k}><dt className="capitalize">{k}</dt><dd className="tabular-nums">{money(conv(row.c, row.c.profiles[profile][k]))}</dd></div>)}
              </dl>
            </div>
          ))}
          <SourceNote source={to.source} lastVerified={to.lastVerified} />
        </div>
      </div>
    </Section>
  );
}
