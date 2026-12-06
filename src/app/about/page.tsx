import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Prose } from '@/components/Prose';
import { ButtonLink, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { compliance, office } from '@/content/site';
import { getTeam } from '@/lib/data';
import { HowWeWork } from '../_sections/home/HowWeWork';
import { WhyUs } from '../_sections/home/WhyUs';

export const metadata: Metadata = { title: 'About us', description: 'Who we are, how we work, and how to verify our CICC licence.' };
export const revalidate = 86400;

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      {/* SPEC-QUESTION: mission statement and story timeline to be supplied by client. */}
      <PageHero eyebrow="About" title="Honest, licensed immigration advice" lead="We help people around the world choose the right route, prepare strong applications, and understand every step." />

      <Section labelledBy="licence-title">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading id="licence-title" title="Licensed and verifiable" />
            <Prose>
              <p>Every file is handled by a Regulated Canadian Immigration Consultant (RCIC), licensed by the {compliance.regulatorName}.</p>
              <p>Licence number: <strong>{compliance.licenceNumber}</strong></p>
            </Prose>
            <ButtonLink href={compliance.regulatorRegisterUrl} variant="secondary" className="mt-8" target="_blank" rel="noopener noreferrer">Verify on the CICC register</ButtonLink>
          </div>
          <Card>
            <h3 className="font-sans text-lg font-medium">Our policies</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/fees" className="underline">Fees and refunds</a></li>
              <li><a href="/complaints" className="underline">Complaints procedure</a></li>
              <li><a href="/privacy" className="underline">Data privacy</a></li>
              <li><a href="/disclaimer" className="underline">Disclaimer</a></li>
            </ul>
          </Card>
        </div>
      </Section>

      {team ? (
        <Section tone="dark" labelledBy="team-title">
          <SectionHeading id="team-title" title="Our team" />
          <ul data-reveal-group className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="rounded-(--radius-card) border border-band-fg/15 p-6">
                {m.photoUrl ? <img src={m.photoUrl} alt={m.name} loading="lazy" className="mb-4 aspect-square w-full rounded-(--radius-card) object-cover" /> : null}
                <h3 className="font-sans text-lg font-medium">{m.name}</h3>
                <p className="text-sm text-band-fg/70">{m.role} · {m.credentials}</p>
                <p className="mt-2 text-sm text-band-fg/70">Languages: {m.languages.join(', ')}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <HowWeWork pinned={false} />
      <WhyUs />

      {office.address ? (
        <Section labelledBy="office-title">
          <SectionHeading id="office-title" title="Visit us" />
          <address className="not-italic">{office.address}<br />{office.hours} · {office.timezone}</address>
          {office.mapUrl ? <ButtonLink href={office.mapUrl} variant="secondary" className="mt-6" target="_blank" rel="noopener noreferrer">Get directions</ButtonLink> : null}
        </Section>
      ) : null}

      <CtaBand />
    </>
  );
}
