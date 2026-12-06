import type { Sourced } from '@/lib/api-types';

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Renders source + lastVerified for every factual data block (CLAUDE.md rule 2). */
export function SourceNote({ source, lastVerified }: Sourced) {
  return (
    <p className="mt-2 text-xs text-muted">
      Source:{' '}
      <a href={source.url} className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">
        {source.label}
      </a>{' '}
      · Last verified <time dateTime={lastVerified}>{fmt(lastVerified)}</time>
    </p>
  );
}
