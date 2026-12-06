import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CtaBand } from '@/components/CtaBand';
import { DemoBadge } from '@/components/DemoBadge';
import { JsonLd } from '@/components/JsonLd';
import { Card, Container } from '@/components/ui';
import { articleBySlug, articles } from '@/content/demo/articles';
import { formatDate } from '@/lib/format';

export const generateStaticParams = () => articles.filter((a) => a.kind === 'guide').map((a) => ({ slug: a.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug('guide', (await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = articleBySlug('guide', (await params).slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug && x.tags.some((t) => a.tags.includes(t))).slice(0, 3);
  return (
    <>
      <header id="overview" data-nav-section="" data-nav-label="Overview" className="relative isolate overflow-hidden bg-band pb-14 pt-36 text-band-fg">
        <div aria-hidden className="hero-bg absolute inset-0 -z-20" />
        <Container>
          <a href="/resources#guides" className="text-sm text-band-fg/70 hover:underline">← All guides</a>
          <div className="mt-6 flex flex-wrap items-center gap-3"><DemoBadge />{a.tags.map((t) => <span key={t} className="rounded-full border border-band-fg/20 px-3 py-1 text-xs">{t}</span>)}</div>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl md:text-6xl">{a.title}</h1>
          <p className="mt-4 text-band-fg/70"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMins} min read</p>
        </Container>
      </header>
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">On this page</p>
            <ol className="mt-4 space-y-2 text-sm">{a.sections.map((s, i) => <li key={s.heading}><a href={`#s${i + 1}`} className="text-muted hover:text-accent">{s.heading}</a></li>)}</ol>
          </nav>
          <article className="max-w-3xl space-y-10 text-lg leading-relaxed">
            <p className="text-xl text-muted">{a.excerpt}</p>
            {a.sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} aria-labelledby={`s${i + 1}-h`}>
                <h2 id={`s${i + 1}-h`} className="text-3xl">{s.heading}</h2>
                {s.body.map((p) => <p key={p} className="mt-4">{p}</p>)}
              </section>
            ))}
          </article>
        </div>
        {related.length ? (
          <div className="border-t border-line py-16">
            <h2 className="text-3xl">Related</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">{related.map((r) => <li key={r.slug}><Card href={`/resources/${r.kind === 'guide' ? 'guides' : 'news'}/${r.slug}`}><h3 className="text-lg">{r.title}</h3><p className="mt-2 text-sm text-muted">{r.excerpt}</p></Card></li>)}</ul>
          </div>
        ) : null}
      </Container>
      <CtaBand />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.date, description: a.excerpt }} />
    </>
  );
}
