import type { Sourced } from '@/lib/api-types';
import { SourceNote } from './SourceNote';

/** A single real, sourced figure. Never use for unsourced marketing claims (CLAUDE.md rule 1). */
export function StatBlock({ value, unit, label, ...sourced }: Sourced & { value: string; unit?: string; label: string }) {
  return (
    <figure>
      <p className="font-display text-5xl leading-none">
        {value}
        {unit ? <span className="ml-1 text-2xl text-muted">{unit}</span> : null}
      </p>
      <figcaption className="mt-2 text-sm">{label}</figcaption>
      <SourceNote {...sourced} />
    </figure>
  );
}
