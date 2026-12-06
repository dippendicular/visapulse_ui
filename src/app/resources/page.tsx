import type { Metadata } from 'next';
import { Card, PageHero, Section } from '@/components/ui';
import { DrawTracker, ResourcesPreview } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Resources', description: 'Express Entry draws, immigration news, guides and a glossary of terms.' };
export const revalidate = 3600;

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Guides, news and data" lead="Up-to-date information with sources and dates." />
      <Section labelledBy="res-links">
        <h2 id="res-links" className="sr-only">Sections</h2>
        <ul className="grid gap-5 md:grid-cols-3">
          <li><Card href="/resources/glossary"><h3 className="font-sans text-lg font-medium">Glossary</h3><p className="mt-2 text-sm text-muted">CRS, ITA, LMIA, NOC, PGWP and more, explained simply.</p></Card></li>
        </ul>
      </Section>
      <DrawTracker />
      <ResourcesPreview />
    </>
  );
}
