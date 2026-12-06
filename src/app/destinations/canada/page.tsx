import { CloudSnow, Flower2, Leaf, Sun } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Gallery } from '@/components/Gallery';
import { ButtonLink, Card, Section, SectionHeading } from '@/components/ui';
import { atAGlance, canadaSources, cities, provinces, seasons } from '@/content/canada';
import { canadaGallery } from '@/content/gallery';
import { goals } from '@/content/goals';
import { servicesByGoal } from '@/content/services';

export const metadata: Metadata = { title: 'Canada — destination guide', description: 'Living, studying and settling in Canada: provinces, cities, climate, routes and a photo gallery.' };

function Source({ s }: { s: { label: string; url: string } }) {
  return (
    <p className="mt-4 text-xs text-muted">
      Source: <a href={s.url} className="underline" target="_blank" rel="noopener noreferrer">{s.label}</a>
      {canadaSources.lastVerified ? <> · Last verified {canadaSources.lastVerified}</> : <> · Pending verification</>}
    </p>
  );
}

const seasonIcons = { Winter: CloudSnow, Spring: Flower2, Summer: Sun, Autumn: Leaf } as const;
const regions = ['West Coast', 'Prairies', 'Central', 'Atlantic', 'North'] as const;

export default function CanadaPage() {
  return (
    <>
      <header id="overview" data-nav-section="" data-nav-label="Overview" className="relative isolate overflow-hidden bg-band pb-20 pt-40 text-band-fg">
        <div aria-hidden className="hero-bg absolute inset-0 -z-20" />
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <div className="mx-auto max-w-(--container-site) px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Destination guide</p>
          <h1 className="mt-4 text-(length:--text-display)">Canada</h1>
          <p className="mt-6 max-w-2xl text-xl text-band-fg/75">Ten provinces, three territories, two official languages and some of the world’s most established immigration pathways.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#routes">Immigration routes</ButtonLink>
            <ButtonLink href="/destinations/canada/gallery" variant="secondary">Photo gallery</ButtonLink>
          </div>
        </div>
      </header>

      <Section labelledBy="glance-title">
        <SectionHeading id="glance-title" eyebrow="At a glance" title="Canada in brief" />
        <dl data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {atAGlance.map((f) => <Card key={f.label}><dt className="text-sm text-muted">{f.label}</dt><dd className="mt-2 text-xl font-semibold">{f.value}</dd></Card>)}
        </dl>
        <Source s={canadaSources.languages} />
      </Section>

      <Section tone="dark" labelledBy="routes-title">
        <SectionHeading id="routes-title" eyebrow="Pathways" title="Immigration routes" lead="Every route links to our service page with eligibility, process and fees." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((g) => {
            const list = servicesByGoal(g.id);
            if (!list.length) return null;
            return (
              <div key={g.id} className="rounded-(--radius-card) border border-band-fg/15 p-6">
                <h3 className="text-xl">{g.label}</h3>
                <ul className="mt-4 space-y-2">{list.map((s) => <li key={s.slug}><a href={`/services/${s.slug}`} className="text-band-fg/80 hover:text-accent hover:underline">{s.title} →</a></li>)}</ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section labelledBy="provinces-title">
        <SectionHeading id="provinces-title" eyebrow="Geography" title="Provinces & territories" />
        <div className="grid gap-8 lg:grid-cols-5">
          {regions.map((r) => (
            <div key={r}>
              <p className="border-b-2 border-accent pb-2 text-sm font-semibold uppercase tracking-[0.15em]">{r}</p>
              <ul className="mt-4 space-y-3">
                {provinces.filter((p) => p.region === r).map((p) => (
                  <li key={p.name}><p className="font-medium">{p.name}</p><p className="text-sm text-muted">{p.kind} · capital {p.capital}</p></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Source s={canadaSources.provinces} />
      </Section>

      <Section tone="dark" labelledBy="cities-title">
        <SectionHeading id="cities-title" eyebrow="Where people settle" title="Major cities" />
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((c) => (
            <li key={c.name} className="rounded-(--radius-card) border border-band-fg/15 p-6">
              <p className="text-xs uppercase tracking-[0.15em] text-band-fg/60">{c.province}</p>
              <h3 className="mt-2 text-2xl">{c.name}</h3>
              <p className="mt-3 text-sm text-band-fg/75">{c.blurb}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="climate-title">
        <SectionHeading id="climate-title" eyebrow="Weather" title="Climate & seasons" lead="Canada is large, so climate varies widely. Most cities have cold winters and warm summers." />
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s) => {
            const Icon = seasonIcons[s.name as keyof typeof seasonIcons];
            return <li key={s.name}><Card><Icon className="text-accent" aria-hidden /><h3 className="mt-4 text-xl">{s.name}</h3><p className="text-sm text-muted">{s.months}</p><p className="mt-3 text-sm">{s.text}</p></Card></li>;
          })}
        </ul>
        <Source s={canadaSources.climate} />
      </Section>

      <Section tone="dark" labelledBy="gallery-title">
        <SectionHeading id="gallery-title" eyebrow="Gallery" title="Canada in pictures" />
        <Gallery items={canadaGallery.slice(0, 6)} label="Canada photos" />
        <ButtonLink href="/destinations/canada/gallery" variant="secondary" className="mt-6">View full gallery</ButtonLink>
      </Section>

      <CtaBand title="Ready to plan your move to Canada?" />
    </>
  );
}
