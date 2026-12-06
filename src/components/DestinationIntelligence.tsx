import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui';
import type { DestinationIntelligenceData } from '@/content/destination-intelligence';

function SourceLink({ source }: { source: { label: string; url: string } }) {
  return <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-muted underline decoration-line underline-offset-4 hover:text-accent">{source.label}<ArrowUpRight size={13} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a>;
}

export function DestinationIntelligence({ data }: { data: DestinationIntelligenceData }) {
  return (
    <section id="intelligence" aria-labelledby="intelligence-title" className="scroll-mt-24 bg-surface py-20 text-fg md:py-28">
      <Container>
        <div className="grid gap-10 border-b border-line pb-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">The {data.country} briefing</p><h2 id="intelligence-title" className="mt-4 max-w-md text-4xl leading-[1.08] tracking-tight md:text-6xl">A place in motion.</h2><p className="mt-5 text-sm text-muted">A snapshot checked {data.updated}</p></div>
          <div className="lg:pt-1"><p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{data.summary}</p><p className="mt-5 text-sm leading-relaxed text-muted">This is a dated snapshot; each figure below links to its original source and reporting period.</p></div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-line py-10 lg:grid-cols-4 lg:gap-10">
          {data.metrics.map((metric) => <div key={metric.label}><p className="text-4xl tracking-tight md:text-5xl">{metric.value}</p><p className="mt-2 text-sm font-semibold">{metric.label}</p><p className="mt-1 min-h-9 text-xs leading-relaxed text-muted">{metric.period}</p><div className="mt-3"><SourceLink source={metric.source} /></div></div>)}
        </div>

        <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-20">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">What to know</p><h3 className="mt-3 text-3xl tracking-tight md:text-4xl">The stories shaping the moment</h3>
            <div className="mt-8">{data.stories.map((story) => <article key={story.title} className="grid gap-3 border-t border-line py-7 sm:grid-cols-[8rem_1fr] sm:gap-8"><p className="text-xs leading-relaxed text-muted"><span className="block font-semibold uppercase tracking-[0.14em] text-accent">{story.tag}</span><span className="mt-2 block">{story.date}</span></p><div><h4 className="text-2xl leading-tight">{story.title}</h4><p className="mt-3 max-w-xl text-sm leading-7 text-muted">{story.summary} {story.takeaway}</p><div className="mt-4"><SourceLink source={story.source} /></div></div></article>)}</div>
          </div>
          <aside className="self-start border-t-2 border-accent pt-5"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">In the numbers</p><div className="mt-7 space-y-10">{data.charts.map((chart) => <figure key={chart.title}><figcaption><h4 className="text-xl">{chart.title}</h4><p className="mt-2 text-xs leading-relaxed text-muted">{chart.description}</p></figcaption><div className="mt-5 space-y-4" role="img" aria-label={`${chart.title}: ${chart.rows.map((row) => `${row.label} ${row.value}%`).join(', ')}. Scale zero to ${chart.max} percent.`}>{chart.rows.map((row, index) => <div key={row.label}><div className="mb-1.5 flex justify-between gap-3 text-xs"><span>{row.label}</span><span className="font-semibold tabular-nums">{row.value}%</span></div><div className="h-2 bg-line"><div className={`h-full ${index === chart.rows.length - 1 ? 'bg-accent' : 'bg-accent-2'}`} style={{ width: `${(row.value / chart.max) * 100}%` }} /></div></div>)}<div className="flex justify-between text-[10px] text-muted"><span>0%</span><span>{chart.max}%</span></div></div><div className="mt-3"><SourceLink source={chart.source} /></div></figure>)}</div></aside>
        </div>

        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-2 lg:gap-20"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Working here</p><h3 className="mt-3 text-3xl tracking-tight">Where the jobs are moving</h3><div className="mt-6">{data.signals.map((signal) => <article key={signal.label} className="border-t border-line py-5"><h4 className="text-lg font-semibold">{signal.label}</h4><p className="mt-2 text-sm leading-7 text-muted">{signal.detail}</p><div className="mt-2"><SourceLink source={signal.source} /></div></article>)}</div><p className="mt-3 text-xs leading-relaxed text-muted">These are labour-market signals, not job offers or immigration eligibility lists.</p></div>
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">A realistic view</p><h3 className="mt-3 text-3xl tracking-tight">What to plan for</h3><div className="mt-6">{data.challenges.map((story) => <article key={story.title} className="border-t border-line py-5"><p className="text-xs text-muted">{story.date}</p><h4 className="mt-2 text-lg font-semibold">{story.title}</h4><p className="mt-2 text-sm leading-7 text-muted">{story.summary} {story.takeaway}</p><div className="mt-2"><SourceLink source={story.source} /></div></article>)}</div></div></div>
      </Container>
    </section>
  );
}
