import { Info } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DestinationLife } from '@/components/DestinationLife';
import { DestinationIntelligence } from '@/components/DestinationIntelligence';
import { Gallery } from '@/components/Gallery';
import { ButtonLink, Callout, Card, Section, SectionHeading } from '@/components/ui';
import { destinations } from '@/content/world';
import { australiaLife } from '@/content/destination-life';
import { australiaIntelligence } from '@/content/destination-intelligence';
import { australiaGallery } from '@/content/gallery';

export const metadata: Metadata = { title: 'Australia — destination guide', description: 'Australia at a glance: states, capitals, pathways and key facts.' };

// Stable facts. SPEC-QUESTION: verify against the official source and add lastVerified.
const states = [
  { name: 'New South Wales', capital: 'Sydney' }, { name: 'Victoria', capital: 'Melbourne' },
  { name: 'Queensland', capital: 'Brisbane' }, { name: 'Western Australia', capital: 'Perth' },
  { name: 'South Australia', capital: 'Adelaide' }, { name: 'Tasmania', capital: 'Hobart' },
  { name: 'Australian Capital Territory', capital: 'Canberra' }, { name: 'Northern Territory', capital: 'Darwin' },
];

export default function AustraliaPage() {
  const d = destinations.find((x) => x.slug === 'australia')!;
  return (
    <>
      <header id="overview" data-nav-section="" data-nav-label="Overview" className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-[#101b32] pb-20 pt-40 text-white">
        <div aria-hidden className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/destination-australia.webp')" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111f]/95 via-[#07111f]/75 to-[#07111f]/35" />
        <div className="mx-auto max-w-(--container-site) px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Destination guide</p>
          <h1 className="mt-4 text-(length:--text-display)">Australia</h1>
          <p className="mt-6 max-w-2xl text-xl text-white/80">{d.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4"><ButtonLink href="#intelligence">Explore the latest</ButtonLink><ButtonLink href="#gallery-title" variant="secondary">Photo gallery</ButtonLink></div>
          <p className="mt-12 text-xs uppercase tracking-[0.15em] text-white/60">A closer look at life, work &amp; opportunity</p>
        </div>
      </header>
      <DestinationIntelligence data={australiaIntelligence} />
      <DestinationLife guide={australiaLife} />
      <Section labelledBy="glance-title">
        <Callout title="Information only"><span className="inline-flex items-center gap-2"><Info size={14} aria-hidden />Visa Pulse currently provides licensed advice for Canada. This page is general information about Australia.</span></Callout>
        <div className="mt-10"><SectionHeading id="glance-title" eyebrow="At a glance" title="Australia in brief" /></div>
        <dl data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['Capital', d.capital], ['Currency', d.currency], ['Language', d.languages], ['Time zones', d.timeZones]].map(([k, v]) => <Card key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-2 text-xl font-semibold">{v}</dd></Card>)}
        </dl>
        <p className="mt-4 text-xs text-muted">Source: <a href={d.source.url} target="_blank" rel="noopener noreferrer" className="underline">{d.source.label}</a> · Pending verification</p>
      </Section>
      <Section tone="dark" labelledBy="states-title">
        <SectionHeading id="states-title" eyebrow="Geography" title="States & territories" />
        <ul data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {states.map((s) => <li key={s.name} className="rounded-(--radius-card) border border-band-fg/15 p-5"><p className="font-semibold">{s.name}</p><p className="text-sm text-band-fg/70">Capital: {s.capital}</p></li>)}
        </ul>
      </Section>
      <Section labelledBy="pathways-title">
        <SectionHeading id="pathways-title" eyebrow="Pathways" title="Common visa pathways" />
        <ul data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{d.pathways.map((p) => <li key={p}><Card><p className="font-semibold">{p}</p></Card></li>)}</ul>
        <ButtonLink href="/destinations" variant="secondary" className="mt-10">Explore all destinations</ButtonLink>
      </Section>
      <Section tone="dark" labelledBy="gallery-title">
        <SectionHeading id="gallery-title" eyebrow="Gallery" title="Australia in pictures" lead="Explore places across Australia." />
        <Gallery items={australiaGallery} label="Australia photos" />
      </Section>
      <CtaBand />
    </>
  );
}
