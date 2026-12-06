import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Card, PageHero, Section } from '@/components/ui';
import { DestinationCompare } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Destinations', description: 'Guides to studying, working and settling abroad, starting with Canada.' };

export default function DestinationsPage() {
  return (
    <>
      <PageHero eyebrow="Destinations" title="Where do you want to go?" lead="In-depth country guides with sourced, dated data — starting with Canada." />
      <Section labelledBy="countries">
        <h2 id="countries" className="sr-only">Countries</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          <li>
            <Card href="/services#pr">
              <p className="text-xs uppercase tracking-[0.15em] text-muted">Available now</p>
              <h3 className="mt-2 text-3xl">Canada</h3>
              <p className="mt-2 text-sm text-muted">Study, work, permanent residence, family and visit routes. Full country guide coming soon.</p>
            </Card>
          </li>
          <li>
            <Card>
              <p className="text-xs uppercase tracking-[0.15em] text-muted">Coming later</p>
              <h3 className="mt-2 text-3xl">Australia, UK, USA</h3>
              <p className="mt-2 text-sm text-muted">Guides will be added as we expand our services.</p>
            </Card>
          </li>
        </ul>
      </Section>
      <DestinationCompare />
      <CtaBand />
    </>
  );
}
