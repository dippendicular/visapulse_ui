import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Faqs } from '@/components/Faqs';
import { JsonLd, breadcrumbSchema } from '@/components/JsonLd';
import { LeadForm } from '@/components/forms/LeadForm';
import { ButtonLink, Callout, Card, PageHero, Section, SectionHeading, SourceNote } from '@/components/ui';
import { serviceBySlug, services } from '@/content/services';
import { siteUrl } from '@/content/site';
import { getServiceDetail } from '@/lib/data';

export const revalidate = 86400;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: s.title, description: s.summary.slice(0, 155) } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const detail = await getServiceDetail(slug);
  const related = s.related.map(serviceBySlug).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <PageHero eyebrow="Canada" title={s.title} lead={s.summary}>
        <ButtonLink href="/book">Book a consultation</ButtonLink>
        <ButtonLink href="#enquire" variant="secondary">Ask a question</ButtonLink>
      </PageHero>

      <Section labelledBy="who-its-for-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="who-its-for-title" title="Who it’s for" />
            <ul className="space-y-3">{s.whoFor.map((w) => <li key={w} className="border-l-2 border-accent pl-4">{w}</li>)}</ul>
          </div>
          <div className="space-y-5">
            <Callout title="Official source">
              Read the government’s own guidance: <a href={s.official.url} target="_blank" rel="noopener noreferrer" className="underline">{s.official.label}</a>.
            </Callout>
            {detail?.processingTime ? (
              <Card>
                <p className="text-sm text-muted">Government processing time</p>
                <p className="mt-1 text-3xl">{detail.processingTime.value}</p>
                <SourceNote source={detail.processingTime.source} lastVerified={detail.processingTime.lastVerified} />
              </Card>
            ) : null}
          </div>
        </div>
      </Section>

      {detail?.eligibility.length ? (
        <Section tone="dark" labelledBy="eligibility-title">
          <SectionHeading id="eligibility-title" title="Eligibility checklist" />
          <ul data-reveal-group className="grid gap-3 md:grid-cols-2">{detail.eligibility.map((e) => <li key={e} className="rounded-(--radius-card) border border-band-fg/15 p-4">{e}</li>)}</ul>
          {s.relatedCalculator ? <ButtonLink href={s.relatedCalculator.href} className="mt-8">{s.relatedCalculator.label}</ButtonLink> : null}
        </Section>
      ) : null}

      {detail?.steps.length ? (
        <Section labelledBy="steps-title">
          <SectionHeading id="steps-title" title="Step-by-step process" />
          <ol className="space-y-6 border-l border-line pl-8">
            {detail.steps.map((st, i) => (
              <li key={st.title}><p className="text-sm text-muted">Step {i + 1} · {st.duration}</p><h3 className="text-2xl">{st.title}</h3><p className="mt-2 text-muted">{st.body}</p></li>
            ))}
          </ol>
        </Section>
      ) : null}

      {detail?.documents.length ? (
        <Section labelledBy="documents-title">
          <SectionHeading id="documents-title" title="Documents you’ll need" />
          <ul data-reveal-group className="grid gap-2 md:grid-cols-2">{detail.documents.map((d) => <li key={d}>☐ {d}</li>)}</ul>
        </Section>
      ) : null}

      {detail?.governmentFees?.length ? (
        <Section labelledBy="government-fees-title">
          <SectionHeading id="government-fees-title" title="Government fees" />
          <ul className="space-y-4">
            {detail.governmentFees.map((f) => (
              <li key={f.label} className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-3">
                <span>{f.label}</span><span className="tabular-nums">{f.currency} {f.amount.toLocaleString('en-US')}</span>
                <div className="w-full"><SourceNote source={f.source} lastVerified={f.lastVerified} /></div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {detail?.refusalReasons.length ? (
        <Section tone="dark" labelledBy="refusal-reasons-title">
          <SectionHeading id="refusal-reasons-title" title="Common refusal reasons — and how we prevent them" />
          <dl className="grid gap-6 md:grid-cols-2">
            {detail.refusalReasons.map((r) => <div key={r.reason}><dt className="font-medium">{r.reason}</dt><dd className="mt-1 text-band-fg/75">{r.prevention}</dd></div>)}
          </dl>
        </Section>
      ) : null}

      {related.length ? (
        <Section labelledBy="related-programs-title">
          <SectionHeading id="related-programs-title" title="Related programs" />
          <ul data-reveal-group className="grid gap-5 md:grid-cols-3">
            {related.map((r) => <li key={r.slug}><Card href={`/services/${r.slug}`}><h3 className="font-sans text-lg font-medium">{r.title}</h3><p className="mt-2 line-clamp-2 text-sm text-muted">{r.summary}</p></Card></li>)}
          </ul>
        </Section>
      ) : null}

      {detail?.faqs.length ? <Faqs faqs={detail.faqs} id="service-faq" /> : null}

      <Section labelledBy="enquire-title" id="enquire">
        <SectionHeading id="enquire-title" title={`Ask about ${s.title}`} lead="Tell us about your situation and a licensed consultant will reply." />
        <Suspense><LeadForm sourcePage={`/services/${s.slug}`} /></Suspense>
      </Section>

      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: siteUrl }, { name: 'Services', url: `${siteUrl}/services` }, { name: s.title, url: `${siteUrl}/services/${s.slug}` }])} />
    </>
  );
}
