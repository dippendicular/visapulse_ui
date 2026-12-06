import { ArrowUpRight, Languages } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { ButtonLink, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { consultant } from '@/content/demo/consultant';

export const metadata: Metadata = { title: 'Our consultant', description: 'Meet the VisaPulse team and plan your next immigration step.' };

export default function ConsultantPage() {
  const c = consultant;
  return (
    <>
      <PageHero eyebrow="About VisaPulse" title="Guidance that starts with you" lead="A thoughtful, practical conversation about where you are and where you want to go." />
      <Section labelledBy="profile-title">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(300px,0.78fr)_1.22fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-(--radius-panel) border border-line bg-band">
              <img src={c.photo} alt="A VisaPulse consultant speaking with a client" className="aspect-[4/5] w-full object-cover" />
            </div>
            <Card className="mt-5 space-y-4 p-5">
              <p className="text-sm font-semibold">Start with a conversation</p>
              <p className="flex items-center gap-2 text-sm"><Languages size={16} className="text-accent-2" aria-hidden />{c.languages.join(' · ')}</p>
              <ButtonLink href="/book" className="w-full">Book a consultation <ArrowUpRight size={16} aria-hidden /></ButtonLink>
            </Card>
          </aside>
          <div>
            <SectionHeading id="profile-title" eyebrow={c.title} title={c.name} lead={c.years} />
            <div className="space-y-4 text-lg leading-relaxed">{c.bio.map((p) => <p key={p}>{p}</p>)}</div>
            <h3 className="mt-12 text-2xl">Areas of focus</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{c.focus.map((f) => <li key={f} className="rounded-full border border-line bg-card px-4 py-2 text-sm">{f}</li>)}</ul>
            <h3 className="mt-12 text-2xl">What to expect</h3>
            <ul data-reveal-group className="mt-4 grid gap-4 sm:grid-cols-2">{c.credentials.map((x) => <li key={x.label}><Card><p className="font-semibold">{x.label}</p><p className="mt-1 text-sm text-muted">{x.detail}</p></Card></li>)}</ul>
          </div>
        </div>
      </Section>
      <Section tone="dark" labelledBy="journey-title">
        <SectionHeading id="journey-title" eyebrow="Your consultation" title="A simple way forward" />
        <ol className="grid gap-6 md:grid-cols-4">
          {c.timeline.map((t) => <li key={t.year} className="border-t-2 border-accent pt-4"><p className="text-sm font-semibold text-accent">{t.year}</p><p className="mt-2">{t.text}</p></li>)}
        </ol>
      </Section>
      <CtaBand title="Ready to talk through your options?" />
    </>
  );
}
