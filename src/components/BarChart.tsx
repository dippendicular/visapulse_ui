'use client';
import { useId, useState } from 'react';

/**
 * Single-series bar chart (one hue → no legend; the title names the series).
 * Thin bars with 4px rounded data-ends, recessive grid, per-bar hover/focus tooltip, table view toggle.
 */
export function BarChart({ title, data, unit = '', max }: { title: string; data: { label: string; value: number }[]; unit?: string; max?: number }) {
  const id = useId();
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const top = max ?? Math.max(...data.map((d) => d.value), 1);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(top * t));
  const fmt = (v: number) => `${v.toLocaleString('en-US')}${unit}`;

  return (
    <figure className="rounded-(--radius-card) border border-line bg-card p-6" aria-labelledby={`${id}-t`}>
      <div className="flex items-start justify-between gap-4">
        <figcaption id={`${id}-t`} className="font-display text-lg font-semibold">{title}</figcaption>
        <button type="button" onClick={() => setTable((t) => !t)} aria-pressed={table} className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-fg">{table ? 'Chart' : 'Table'}</button>
      </div>
      {table ? (
        <table className="mt-4 w-full text-sm">
          <thead className="text-left text-muted"><tr><th scope="col" className="py-2">Item</th><th scope="col" className="text-right">Value</th></tr></thead>
          <tbody>{data.map((d) => <tr key={d.label} className="border-t border-line"><td className="py-2">{d.label}</td><td className="text-right tabular-nums">{fmt(d.value)}</td></tr>)}</tbody>
        </table>
      ) : (
        <div className="relative mt-6 h-56">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 flex items-center gap-2" style={{ bottom: `${(t / top) * 100}%` }}>
              <span className="w-10 -translate-y-1/2 text-right text-[11px] tabular-nums text-muted">{fmt(t)}</span>
              <span className="h-px flex-1 bg-line/70" />
            </div>
          ))}
          <ul className="absolute inset-y-0 left-12 right-0 flex items-end gap-2" role="list">
            {data.map((d, i) => (
              <li key={d.label} className="relative flex h-full flex-1 flex-col justify-end">
                <button
                  type="button"
                  aria-label={`${d.label}: ${fmt(d.value)}`}
                  onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                  className="group flex h-full items-end justify-center px-1"
                >
                  <span className="block w-full max-w-7 rounded-t-[4px] bg-accent-2 transition-[height,opacity] duration-700 group-hover:opacity-80" style={{ height: `${(d.value / top) * 100}%` }} />
                </button>
                {hover === i ? (
                  <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-card px-3 py-1.5 text-xs shadow-lg">
                    <span className="text-muted">{d.label}</span> <strong className="tabular-nums">{fmt(d.value)}</strong>
                  </span>
                ) : null}
                <span className="mt-2 truncate text-center text-[11px] text-muted">{d.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
