'use client';
import { ArrowRight, BadgeCheck, Clock, Coins, Info, Landmark, Languages } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ButtonLink, cn, Section, SectionHeading } from '@/components/ui';
import { destinations, worldClocks } from '@/content/world';
import { relativeToVisitor } from '@/lib/time';

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 30_000); return () => clearInterval(t); }, []);
  return now;
}

function WorldClocks() {
  const now = useNow();
  const [mine, setMine] = useState<{ city: string; tz: string } | null>(null);
  useEffect(() => { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; setMine({ city: 'Your time', tz }); }, []);
  const list = [...(mine ? [mine] : []), ...worldClocks.filter((c) => c.tz !== mine?.tz)];
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Current local times">
      {list.map((c) => (
        <li key={c.city} className={cn('rounded-(--radius-card) border bg-card p-4', c.city === 'Your time' ? 'border-accent/50' : 'border-line')}>
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted"><Clock size={13} aria-hidden />{c.city}</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums" suppressHydrationWarning>{now ? now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.tz }) : '--:--'}</p>
          <p className="text-xs text-muted" suppressHydrationWarning>{now ? now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: c.tz }) : ''}</p>
        </li>
      ))}
    </ul>
  );
}

/** World-focused destination explorer: country tabs with key facts, pathways and world clocks. */
export function ExploreWorld() {
  const [slug, setSlug] = useState(destinations[0]!.slug);
  const d = destinations.find((x) => x.slug === slug) ?? destinations[0]!;
  const now = useNow();
  const facts = [
    { Icon: Landmark, label: 'Capital', value: d.capital },
    { Icon: Coins, label: 'Currency', value: d.currency },
    { Icon: Languages, label: 'Languages', value: d.languages },
    { Icon: Clock, label: `Time in ${d.tzCity}`, value: now ? relativeToVisitor(d.tz, now) : d.timeZones },
  ];
  return (
    <Section labelledBy="explore-world-title">
      <SectionHeading id="explore-world-title" eyebrow="Explore destinations" title="Where in the world are you headed?" lead="Compare popular destinations at a glance — times shown relative to you." />
      <div role="tablist" aria-label="Destinations" className="flex flex-wrap gap-2">
        {destinations.map((x) => (
          <button key={x.slug} role="tab" type="button" aria-selected={slug === x.slug} aria-controls="destination-panel" onClick={() => setSlug(x.slug)}
            className={cn('min-h-11 rounded-full border px-5 text-sm font-medium transition', slug === x.slug ? 'btn-glow border-accent bg-accent text-white' : 'border-line bg-card hover:border-fg/40')}>
            {x.name}
          </button>
        ))}
      </div>
      <div id="destination-panel" role="tabpanel" aria-label={d.name} className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-(--radius-panel) border border-line bg-card p-8">
          <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-3">
            <h3 className="text-4xl">{d.name}</h3>
            {d.advised
              ? <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400"><BadgeCheck size={14} aria-hidden />We advise here</span>
              : <span className="inline-flex items-center gap-1.5 rounded-full bg-band px-3 py-1 text-xs font-medium text-muted"><Info size={14} aria-hidden />Information only</span>}
          </div>
          <p className="relative mt-3 text-lg text-muted">{d.tagline}</p>
          <dl className="relative mt-8 grid gap-5 sm:grid-cols-2">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={18} aria-hidden /></span>
                <div><dt className="text-xs uppercase tracking-[0.12em] text-muted">{label}</dt><dd className="mt-0.5 font-medium">{value}</dd></div>
              </div>
            ))}
          </dl>
          <p className="relative mt-6 text-xs text-muted">Official source: <a href={d.source.url} target="_blank" rel="noopener noreferrer" className="underline">{d.source.label} ↗</a></p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-(--radius-panel) border border-line bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Common pathways</p>
            <ul className="mt-4 grid gap-2">{d.pathways.map((p) => <li key={p} className="flex items-center justify-between rounded-xl bg-band px-4 py-3 text-sm font-medium">{p}<ArrowRight size={14} aria-hidden className="text-muted" /></li>)}</ul>
          </div>
          <ButtonLink href={d.href} variant="secondary" className="self-start">{d.href === '/destinations' ? 'All destinations' : `Explore ${d.name}`} <ArrowRight size={16} aria-hidden /></ButtonLink>
        </div>
      </div>
      <div className="mt-12">
        <p className="mb-4 text-sm font-medium">Local time around the world</p>
        <WorldClocks />
      </div>
    </Section>
  );
}
