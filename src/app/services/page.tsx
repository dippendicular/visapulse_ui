import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { Faqs } from '@/components/Faqs';
import { ButtonLink, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { generalFaqs } from '@/content/faqs';
import { goals } from '@/content/goals';
import { servicesByGoal } from '@/content/services';
import { HowWeWork } from '../_sections/home/HowWeWork';
import { FeePackages } from '../_sections/home/DataSections';

export const metadata: Metadata = { title: 'Immigration services', description: 'Canada study, work, PR, family, visit, business and refusal services from a CICC-licensed consultant.' };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Services for every stage of your move" lead="Choose your goal to see the routes we handle. Every file is prepared by a licensed consultant.">
        <ButtonLink href="/tools">Not sure? Try our tools</ButtonLink>
      </PageHero>
      {goals.map((g) => {
        const items = servicesByGoal(g.id);
        if (!items.length) return null;
        return (
          <Section key={g.id} id={g.id} labelledBy={`goal-${g.id}`}>
            <SectionHeading id={`goal-${g.id}`} title={g.label} lead={g.description} />
            <ul data-reveal-group className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((s) => (
                <li key={s.slug}>
                  <Card href={`/services/${s.slug}`}>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted">Canada</p>
                    <h3 className="mt-2 font-sans text-xl font-medium">{s.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm text-muted">{s.summary}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}
      <HowWeWork pinned={false} />
      <FeePackages />
      <Faqs faqs={generalFaqs.slice(0, 5)} />
      <CtaBand />
    </>
  );
}
