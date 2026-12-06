import type { RuleSet } from '@/calc';
import { Callout, SourceNote } from '@/components/ui';
import { formatDate } from '@/lib/format';

/** Rule version, effective date, source and the mandatory disclaimer (docs/06). */
export function Methodology({ rules }: { rules: RuleSet }) {
  return (
    <div className="space-y-4 text-sm">
      {rules.lastVerified ? null : (
        <Callout tone="warning" title="Rules pending verification">These rules are being checked against the official source. Treat results as indicative.</Callout>
      )}
      <p>
        Results are estimates based on rules effective on <time dateTime={rules.effectiveFrom}>{formatDate(rules.effectiveFrom)}</time> (rule version {rules.version}).
        This is not legal advice. Final eligibility is determined by the government authority.
      </p>
      {rules.lastVerified ? <SourceNote source={rules.source} lastVerified={rules.lastVerified} /> : (
        <p className="text-xs text-muted">Source: <a href={rules.source.url} className="underline" target="_blank" rel="noopener noreferrer">{rules.source.label}</a></p>
      )}
    </div>
  );
}
