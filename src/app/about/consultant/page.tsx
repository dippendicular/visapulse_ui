import { BadgeCheck, Languages } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { ButtonLink, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { consultant } from '@/content/demo/consultant';
import { compliance } from '@/content/site';

export const metadata: Metadata = { title: 'Our consultant', description: 'Meet the CICC-licensed consultant who handles every Visa Pulse file.' };

export default function ConsultantPage() {
  const c = consultant;
  return (
    <>
      <PageHero eyebrow="About" title="Your licensed consultant" lead="Every file is prepared and submitted by a Regulated Canadian Immigration Consultant." />
      <Section labelledBy="profile-title">
        <DemoNotice />
        <div className="grid gap-12 lg:grid-cols-[360px_1fr]">
          <div>
            <div className="overflow-hidden rounded-(--radius-panel) border border-line bg-band">
              <img src={c.photo} alt={`${c.name}, ${c.title}`} className="aspect-[4/5] w-full object-cover" />
            </div>
            <Card className="mt-5 space-y-3">
              <p className="flex items-center gap-2 text-sm"><BadgeCheck size={16} className="text-accent" aria-hidden />Licence {c.licence}</p>
              <p className="flex items-center gap-2 text-sm"><Languages size={16} className="text-accent-2" aria-hidden />{c.languages.join(' · ')}</p>
              <ButtonLink href={compliance.regulatorRegisterUrl} variant="secondary" target="_blank" rel="noopener noreferrer" className="w-full">Verify on the CICC register ↗</ButtonLink>
            </Card>
          </div>
          <div>
            <SectionHeading id="profile-title" eyebrow={c.title} title={c.name} lead={c.years} />
            <div className="space-y-4 text-lg leading-relaxed">{c.bio.map((p) => <p key={p}>{p}</p>)}</div>
            <h3 className="mt-12 text-2xl">Areas of focus</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{c.focus.map((f) => <li key={f} className="rounded-full border border-line bg-card px-4 py-2 text-sm">{f}</li>)}</ul>
            <h3 className="mt-12 text-2xl">Credentials</h3>
            <ul data-reveal-group className="mt-4 grid gap-4 sm:grid-cols-2">{c.credentials.map((x) => <li key={x.label}><Card><p className="font-semibold">{x.label}</p><p className="mt-1 text-sm text-muted">{x.detail}</p></Card></li>)}</ul>
          </div>
        </div>
      </Section>
      <Section tone="dark" labelledBy="journey-title">
        <SectionHeading id="journey-title" eyebrow="Journey" title="Career timeline" />
        <ol className="grid gap-6 md:grid-cols-4">
          {c.timeline.map((t) => <li key={t.year} className="border-t-2 border-accent pt-4"><p className="text-sm font-semibold text-accent">{t.year}</p><p className="mt-2">{t.text}</p></li>)}
        </ol>
      </Section>
      <CtaBand title="Talk to our consultant" />
    </>
  );
}
