import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { ImageSlot, type Tone } from '@/components/ImageSlot';
import { PageHero, Section } from '@/components/ui';
import { destinations } from '@/content/world';
import { DestinationCompare } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Destinations', description: 'Study, work and settle abroad: Canada, Australia, the UK, the USA, New Zealand and Ireland at a glance.' };

const tones: Tone[] = ['red', 'amber', 'navy', 'sky', 'green', 'stone'];
const destinationPhotos: Record<string, string> = {
  canada: '/assets/images/destination-canada.webp',
  australia: '/assets/images/destination-australia.webp',
  uk: '/assets/images/destination-uk.webp',
  usa: '/assets/images/destination-usa.webp',
  'new-zealand': '/assets/images/destination-new-zealand.webp',
  ireland: '/assets/images/destination-ireland.webp',
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero eyebrow="Destinations" title="Where do you want to go?" lead="Key facts for popular destinations. We currently provide licensed advice for Canada." />
      <Section labelledBy="countries-title">
        <h2 id="countries-title" className="sr-only">Countries</h2>
        <ul data-reveal-group className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => {
            const linked = d.href !== '/destinations';
            const inner = (
              <>
                <div className="aspect-[16/9] overflow-hidden"><ImageSlot src={destinationPhotos[d.slug]} alt={d.name} tone={tones[i % tones.length]} /></div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl">{d.name}</h3>
                    {d.advised ? <BadgeCheck className="text-emerald-600" aria-label="We advise here" /> : null}
                  </div>
                  <p className="mt-2 text-sm text-muted">{d.tagline}</p>
                  <p className="mt-4 text-xs text-muted">{d.capital} · {d.currency}</p>
                  {linked ? <p className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">Explore {d.name}<ArrowUpRight size={16} aria-hidden /></p> : <p className="mt-5 text-sm text-muted">Guide coming soon</p>}
                </div>
              </>
            );
            return (
              <li key={d.slug}>
                {linked
                  ? <a href={d.href} data-spotlight className="group block h-full overflow-hidden rounded-(--radius-panel) border border-line bg-card">{inner}</a>
                  : <div data-spotlight className="group h-full overflow-hidden rounded-(--radius-panel) border border-line bg-card">{inner}</div>}
              </li>
            );
          })}
        </ul>
      </Section>
      <DestinationCompare />
      <CtaBand />
    </>
  );
}
