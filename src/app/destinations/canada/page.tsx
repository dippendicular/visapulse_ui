import { ArrowUpRight, CloudSnow, Flower2, Leaf, Sun } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DestinationLife } from '@/components/DestinationLife';
import { DestinationIntelligence } from '@/components/DestinationIntelligence';
import { ButtonLink, Container } from '@/components/ui';
import { atAGlance, canadaSources, provinces, seasons } from '@/content/canada';
import { canadaLife } from '@/content/destination-life';
import { canadaIntelligence } from '@/content/destination-intelligence';
import { goals } from '@/content/goals';
import { servicesByGoal } from '@/content/services';

export const metadata: Metadata = { title: 'Canada — destination guide', description: 'Living, studying and settling in Canada: provinces, cities, climate, routes and a photo gallery.' };

function Source({ s }: { s: { label: string; url: string } }) {
  return <p className="mt-4 text-xs text-muted">Source: <a href={s.url} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">{s.label}</a>{canadaSources.lastVerified ? <> · Last verified {canadaSources.lastVerified}</> : <> · Pending verification</>}</p>;
}

const seasonIcons = { Winter: CloudSnow, Spring: Flower2, Summer: Sun, Autumn: Leaf } as const;
const regions = ['West Coast', 'Prairies', 'Central', 'Atlantic', 'North'] as const;

export default function CanadaPage() {
  return (
    <>
      <header id="overview" data-nav-section="" data-nav-label="Overview" className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-[#101b32] pb-20 pt-40 text-white">
        <div aria-hidden className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/destination-canada.webp')" }} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111f]/95 via-[#07111f]/75 to-[#07111f]/35" />
        <div className="mx-auto max-w-(--container-site) px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Destination guide</p>
          <h1 className="mt-4 text-(length:--text-display)">Canada</h1>
          <p className="mt-6 max-w-2xl text-xl text-white/80">Ten provinces, three territories, two official languages and some of the world’s most established immigration pathways.</p>
          <div className="mt-10 flex flex-wrap gap-4"><ButtonLink href="#intelligence">Explore the latest</ButtonLink><ButtonLink href="#routes" variant="secondary">Immigration routes</ButtonLink><ButtonLink href="/destinations/canada/gallery" variant="secondary">Photo gallery</ButtonLink></div>
          <p className="mt-12 text-xs uppercase tracking-[0.15em] text-white/60">A closer look at life, work &amp; opportunity</p>
        </div>
      </header>

      <DestinationIntelligence data={canadaIntelligence} />
      <DestinationLife guide={canadaLife} />

      <section aria-labelledby="guide-details-title" className="bg-surface pb-24 text-fg md:pb-32">
        <Container>
          <div className="border-t border-line pt-16 md:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">The practical guide</p>
            <h2 id="guide-details-title" className="mt-4 text-4xl tracking-tight md:text-5xl">Getting to know Canada.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">A closer look at the country, the pathways people explore, and the places and seasons that shape life here.</p>
          </div>

          <div id="glance" className="grid scroll-mt-28 gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div><h3 id="glance-title" className="text-2xl">The essentials</h3><p className="mt-3 max-w-xs text-sm leading-7 text-muted">A few useful facts to get your bearings.</p><Source s={canadaSources.languages} /></div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">{atAGlance.map((fact) => <div key={fact.label}><dt className="text-xs text-muted">{fact.label}</dt><dd className="mt-1 text-lg font-semibold">{fact.value}</dd></div>)}</dl>
          </div>

          <div id="routes" className="grid scroll-mt-28 gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Your next step</p><h3 id="routes-title" className="mt-3 text-2xl">Finding your route</h3><p className="mt-3 max-w-xs text-sm leading-7 text-muted">Your plans are personal. Explore the pathways that match where you want to go.</p></div>
            <div className="grid gap-x-8 sm:grid-cols-2">{goals.map((goal) => { const list = servicesByGoal(goal.id); if (!list.length) return null; return <div key={goal.id} className="border-t border-line py-5"><h4 className="text-lg font-semibold">{goal.label}</h4><ul className="mt-3 space-y-2">{list.map((service) => <li key={service.slug}><a href={`/services/${service.slug}`} className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent">{service.title} <ArrowUpRight size={14} aria-hidden /></a></li>)}</ul></div>; })}</div>
          </div>

          <div id="provinces" className="grid scroll-mt-28 gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Across the country</p><h3 id="provinces-title" className="mt-3 text-2xl">A country of regions</h3><p className="mt-3 max-w-xs text-sm leading-7 text-muted">From the Pacific coast to Atlantic communities and the northern territories, each region has its own character.</p><Source s={canadaSources.provinces} /></div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{regions.map((region) => <div key={region}><h4 className="border-b border-line pb-2 text-sm font-semibold">{region}</h4><ul className="mt-3 space-y-3">{provinces.filter((p) => p.region === region).map((p) => <li key={p.name}><p className="text-sm font-medium">{p.name}</p><p className="text-xs text-muted">{p.kind} · capital {p.capital}</p></li>)}</ul></div>)}</div>
          </div>

          <div id="climate" className="grid scroll-mt-28 gap-8 py-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Living with the seasons</p><h3 id="climate-title" className="mt-3 text-2xl">A year in Canada</h3><p className="mt-3 max-w-xs text-sm leading-7 text-muted">Weather changes across a very large country. Winters are cold in many cities, while summers are generally warm.</p><Source s={canadaSources.climate} /></div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">{seasons.map((season) => { const Icon = seasonIcons[season.name as keyof typeof seasonIcons]; return <div key={season.name} className="flex gap-4"><Icon size={20} className="mt-1 shrink-0 text-accent" aria-hidden /><div><h4 className="font-semibold">{season.name} <span className="ml-1 text-xs font-normal text-muted">{season.months}</span></h4><p className="mt-2 text-sm leading-7 text-muted">{season.text}</p></div></div>; })}</div>
          </div>

        </Container>
      </section>
      <CtaBand title="Ready to plan your move to Canada?" />
    </>
  );
}
