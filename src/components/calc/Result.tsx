'use client';
import type { CalcResult } from '@/calc';

/** Score dial + breakdown bars. Animates via CSS transitions only (reduced motion respected globally). */
export function ScoreDial({ total, max, label }: { total: number; max: number; label: string }) {
  const pct = Math.min(total / max, 1);
  const r = 54, c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center">
      <svg viewBox="0 0 120 120" className="size-48" role="img" aria-label={`${label}: ${total} out of ${max}`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 60 60)" className="transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none" />
        <text x="60" y="58" textAnchor="middle" className="fill-current font-display text-[28px]">{total}</text>
        <text x="60" y="78" textAnchor="middle" className="fill-current text-[9px] opacity-60">of {max}</text>
      </svg>
      <figcaption className="mt-2 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

export function Breakdown({ result }: { result: CalcResult }) {
  return (
    <ul className="space-y-4">
      {result.breakdown.map((b) => (
        <li key={b.factor}>
          <div className="flex justify-between text-sm"><span>{b.label}</span><span className="tabular-nums">{b.points} / {b.max}</span></div>
          <div className="mt-1 h-2 rounded-full bg-line"><div className="h-2 rounded-full bg-accent-2 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${b.max ? (b.points / b.max) * 100 : 0}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}

export function Improvements({ result }: { result: CalcResult }) {
  if (!result.improvements.length) return null;
  return (
    <div>
      <h3 className="font-sans text-lg font-medium">How you could improve</h3>
      <ul className="mt-4 divide-y divide-line">
        {result.improvements.map((i) => (
          <li key={i.action} className="flex items-center justify-between gap-4 py-3 text-sm">
            <span>{i.action}<span className="ml-2 text-xs text-muted">({i.effort === 'low' ? 'low' : i.effort === 'med' ? 'medium' : 'high'} effort)</span></span>
            <span className="shrink-0 font-medium tabular-nums text-accent-2">+{i.deltaPoints}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
