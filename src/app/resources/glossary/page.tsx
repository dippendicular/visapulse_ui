import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { PageHero, Section } from '@/components/ui';
import { glossary } from '@/content/glossary';

export const metadata: Metadata = { title: 'Immigration glossary', description: 'Plain-English definitions of Canadian immigration terms: CRS, ITA, LMIA, NOC, DLI, PGWP and more.' };

export default function GlossaryPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Glossary" lead="Common immigration terms in plain English." />
      <Section labelledBy="terms-title">
        <h2 id="terms-title" className="sr-only">Terms</h2>
        <dl className="divide-y divide-line border-y border-line">
          {glossary.map((g) => (
            <div key={g.term} id={g.term.toLowerCase().replace(/\s+/g, '-')} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]">
              <dt><span className="font-display text-2xl">{g.term}</span><span className="block text-sm text-muted">{g.name}</span></dt>
              <dd>{g.def}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Immigration glossary', hasDefinedTerm: glossary.map((g) => ({ '@type': 'DefinedTerm', name: g.term, alternateName: g.name, description: g.def })) }} />
    </>
  );
}
