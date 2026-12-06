import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { ButtonLink, Card, Section, SectionHeading, SourceNote } from '@/components/ui';
import { Carousel } from '@/components/ui/Carousel';
import { Sparkline } from '@/components/Sparkline';
import {
  getCompare, getDraws, getFeaturedUniversities, getFees, getInDemandJobs, getLatestArticles, getProcessingTimes, getTeam,
} from '@/lib/data';
import { formatDate, formatMoney } from '@/lib/format';

// Each section renders nothing when cms has no data — never placeholders (CLAUDE.md rule 1).

export async function DrawTracker() {
  const data = await getDraws();
  if (!data?.draws.length) return null;
  return (
    <Section labelledBy="draws-title">
      <SectionHeading id="draws-title" eyebrow="Draw tracker" title="Latest Express Entry & PNP draws" />
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Last {data.draws.length} draws</caption>
            <thead className="border-b border-line text-muted"><tr><th scope="col" className="py-3">Date</th><th scope="col">Program</th><th scope="col" className="text-right">ITAs</th><th scope="col" className="text-right">Cutoff</th></tr></thead>
            <tbody>
              {data.draws.map((d) => (
                <tr key={`${d.date}-${d.program}`} className="border-b border-line">
                  <td className="py-3"><time dateTime={d.date}>{formatDate(d.date)}</time></td><td>{d.program}</td>
                  <td className="text-right tabular-nums">{d.itas.toLocaleString('en-US')}</td><td className="text-right tabular-nums">{d.cutoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <SourceNote source={data.source} lastVerified={data.lastVerified} />
        </div>
        {data.cutoffHistory.length > 1 ? (
          <Card>
            <p className="text-sm text-muted">CRS cutoffs, last 12 months</p>
            <div className="mt-4 text-accent-2"><Sparkline values={data.cutoffHistory.map((c) => c.cutoff)} width={240} height={64} /></div>
          </Card>
        ) : null}
      </div>
    </Section>
  );
}

const trendIcon = { up: ArrowUp, down: ArrowDown, flat: ArrowRight } as const;
const trendLabel = { up: 'getting longer', down: 'getting shorter', flat: 'no change' } as const;

export async function ProcessingTimes() {
  const data = await getProcessingTimes();
  if (!data?.countries.length) return null;
  return (
    <Section tone="dark" labelledBy="processing-times-title">
      <SectionHeading id="processing-times-title" eyebrow="Processing times" title="Current published processing times" />
      {data.countries.map((c) => (
        <div key={c.country} className="mb-10">
          <h3 className="font-sans text-lg font-medium">{c.country}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.items.map((it) => {
              const Icon = trendIcon[it.trend];
              return (
                <li key={it.visaType} className="flex items-center justify-between rounded-(--radius-card) border border-band-fg/15 p-4">
                  <span className="text-sm">{it.visaType}</span>
                  <span className="flex items-center gap-2 font-medium tabular-nums">{it.time}<Icon size={16} aria-label={trendLabel[it.trend]} /></span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="[&_*]:text-band-fg/70"><SourceNote source={data.source} lastVerified={data.lastVerified} /></div>
    </Section>
  );
}

export async function DestinationCompare() {
  const data = await getCompare();
  if (!data?.rows.length) return null;
  return (
    <Section labelledBy="compare-title">
      <SectionHeading id="compare-title" eyebrow="Compare" title="How the main destinations compare" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead><tr className="border-b border-line"><th scope="col" className="py-3"><span className="sr-only">Measure</span></th>{data.countries.map((c) => <th key={c} scope="col" className="capitalize">{c}</th>)}</tr></thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.label} className="border-b border-line align-top">
                <th scope="row" className="py-4 pr-4 font-medium">{r.label}<SourceNote source={r.source} lastVerified={r.lastVerified} /></th>
                {data.countries.map((c) => <td key={c} className="py-4 pr-4">{r.values[c] ?? '—'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

export async function UniversitiesCarousel() {
  const unis = await getFeaturedUniversities();
  if (!unis) return null;
  return (
    <Section labelledBy="universities-title">
      <SectionHeading id="universities-title" eyebrow="Study" title="Featured universities" />
      <Carousel label="Featured universities">
        {unis.map((u) => (
          <Card key={u.slug}>
            <p className="text-xs uppercase tracking-[0.15em] text-muted">{u.city}</p>
            <h3 className="mt-2 font-sans text-lg font-medium">{u.name}</h3>
            <dl className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-muted">Tuition</dt><dd>{u.tuitionLocal}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Next intake</dt><dd>{u.nextIntake}</dd></div>
            </dl>
            {u.pgwpEligible ? <p className="mt-4 inline-block rounded-full bg-accent-2/10 px-3 py-1 text-xs text-accent-2">PGWP eligible</p> : null}
            <SourceNote source={u.source} lastVerified={u.lastVerified} />
          </Card>
        ))}
      </Carousel>
    </Section>
  );
}

export async function InDemandJobs() {
  const jobs = await getInDemandJobs();
  if (!jobs) return null;
  return (
    <Section tone="dark" labelledBy="in-demand-jobs-title">
      <SectionHeading id="in-demand-jobs-title" eyebrow="Work" title="In-demand occupations" />
      <ul data-reveal-group className="grid gap-3 md:grid-cols-2">
        {jobs.map((j) => (
          <li key={`${j.country}-${j.code}`} className="rounded-(--radius-card) border border-band-fg/15 p-5">
            <p className="text-xs text-band-fg/60">{j.country} · {j.code}</p>
            <p className="mt-1 font-medium">{j.title}{j.shortage ? <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs">Shortage</span> : null}</p>
            <p className="mt-1 text-sm text-band-fg/75">Median salary: {j.medianSalary}</p>
            <div className="[&_*]:text-band-fg/60"><SourceNote source={j.source} lastVerified={j.lastVerified} /></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export async function FeePackages() {
  const data = await getFees();
  if (!data?.packages.length) return null;
  return (
    <Section labelledBy="fees-title">
      <SectionHeading id="fees-title" eyebrow="Fees" title="Fixed-fee packages" />
      <ul data-reveal-group className="grid gap-5 lg:grid-cols-3">
        {data.packages.map((p) => (
          <li key={p.id}>
            <Card className="flex flex-col">
              <h3 className="font-sans text-xl font-medium">{p.name}</h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <p className="mt-6 text-3xl">From {formatMoney(p.startingPrice, data.currency)}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">{p.inclusions.map((i) => <li key={i}>✓ {i}</li>)}</ul>
              <ButtonLink href={p.href} variant="secondary" className="mt-8">Choose {p.name}</ButtonLink>
            </Card>
          </li>
        ))}
      </ul>
      <a href="/fees" className="mt-8 inline-block underline underline-offset-4">See all fees</a>
    </Section>
  );
}

export async function TeamPreview() {
  const team = await getTeam();
  const lead = team?.[0];
  if (!lead) return null;
  return (
    <Section labelledBy="team-title">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {lead.photoUrl ? <img src={lead.photoUrl} alt={`${lead.name}, ${lead.role}`} className="aspect-[4/5] w-full rounded-(--radius-panel) object-cover" loading="lazy" /> : null}
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Your consultant</p>
          <h2 id="team-title" className="mt-3 text-4xl">{lead.name}</h2>
          <p className="mt-2 text-muted">{lead.role} · {lead.credentials}</p>
          <p className="mt-6">{lead.bio}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {lead.registerUrl ? <ButtonLink href={lead.registerUrl} variant="secondary" target="_blank" rel="noopener noreferrer">Verify licence</ButtonLink> : null}
            <ButtonLink href="/about" variant="ghost">About us</ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

export async function ResourcesPreview() {
  const articles = await getLatestArticles();
  if (!articles) return null;
  return (
    <Section labelledBy="resources-title">
      <SectionHeading id="resources-title" eyebrow="Resources" title="Latest guides and news" />
      <ul data-reveal-group className="grid gap-5 md:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <Card href={`/resources/${a.kind === 'guide' ? 'guides' : 'news'}/${a.slug}`}>
              <p className="text-xs uppercase tracking-[0.15em] text-muted">{a.kind} · <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></p>
              <h3 className="mt-3 font-sans text-lg font-medium">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
