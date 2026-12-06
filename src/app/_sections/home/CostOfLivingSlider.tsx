'use client';
import { useState } from 'react';
import { Section, SectionHeading, SourceNote } from '@/components/ui';
import type { CostOfLivingResponse } from '@/lib/api-types';
import { formatBdt } from '@/lib/format';

const profiles = [{ id: 'student', label: 'Student' }, { id: 'single', label: 'Single professional' }, { id: 'family', label: 'Family' }] as const;
const cats = ['rent', 'food', 'transport', 'utilities'] as const;

export function CostOfLivingSlider({ data }: { data: CostOfLivingResponse }) {
  const [cityIdx, setCityIdx] = useState(0);
  const [pIdx, setPIdx] = useState(0);
  const city = data.cities[cityIdx] ?? data.cities[0]!;
  const profile = profiles[pIdx]!.id;
  const toBdt = (c: typeof city, n: number) => n * c.fxRate;
  const total = (c: typeof city) => cats.reduce((s, k) => s + toBdt(c, c.profiles[profile][k]), 0);
  const dhakaTotal = total(data.dhaka), cityTotal = total(city);
  const max = Math.max(dhakaTotal, cityTotal) || 1;

  return (
    <Section labelledBy="col-title">
      <SectionHeading id="col-title" eyebrow="Cost of living" title="Dhaka vs your destination, in BDT" />
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <label className="block text-sm font-medium">City
            <select className="mt-2 block min-h-12 w-full rounded-(--radius-input) border border-line bg-white px-4" value={cityIdx} onChange={(e) => setCityIdx(Number(e.target.value))}>
              {data.cities.map((c, i) => <option key={c.city} value={i}>{c.city}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">Lifestyle: {profiles[pIdx]!.label}
            <input type="range" min={0} max={2} step={1} value={pIdx} onChange={(e) => setPIdx(Number(e.target.value))} className="mt-3 w-full accent-accent" aria-valuetext={profiles[pIdx]!.label} />
          </label>
        </div>
        <div>
          {[{ label: 'Dhaka', c: data.dhaka, t: dhakaTotal }, { label: city.city, c: city, t: cityTotal }].map((row) => (
            <div key={row.label} className="mb-6">
              <div className="flex justify-between text-sm"><span className="font-medium">{row.label}</span><span className="tabular-nums">{formatBdt(row.t)} / month</span></div>
              <div className="mt-2 h-3 rounded-full bg-line"><div className="h-3 rounded-full bg-accent-2 transition-[width] duration-500" style={{ width: `${(row.t / max) * 100}%` }} /></div>
              <dl className="mt-2 grid grid-cols-4 gap-2 text-xs text-muted">
                {cats.map((k) => <div key={k}><dt className="capitalize">{k}</dt><dd className="tabular-nums">{formatBdt(toBdt(row.c, row.c.profiles[profile][k]))}</dd></div>)}
              </dl>
            </div>
          ))}
          <SourceNote source={city.source} lastVerified={city.lastVerified} />
        </div>
      </div>
    </Section>
  );
}
