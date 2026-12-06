import { MapPin, Quote } from 'lucide-react';
import type { Metadata } from 'next';
import { CtaBand } from '@/components/CtaBand';
import { DemoNotice } from '@/components/DemoBadge';
import { ButtonLink, Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { stories } from '@/content/demo/stories';

export const metadata: Metadata = { title: 'Success stories', description: 'Stories from Visa Pulse clients, shared with their permission.' };

export default function StoriesPage() {
  return (
    <>
      <PageHero eyebrow="Success stories" title="Real journeys, shared with permission" lead="Every story is published only with the client’s written consent, with personal details removed.">
        <ButtonLink href="/success-stories/analytics">See our outcomes</ButtonLink>
        <ButtonLink href="/success-stories/gallery" variant="secondary">Gallery</ButtonLink>
      </PageHero>
      <Section labelledBy="stories-title">
        <DemoNotice>These are sample stories for layout review. No real client data is shown.</DemoNotice>
        <SectionHeading id="stories-title" eyebrow="Clients" title="Client stories" />
        <ul data-reveal-group className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <li key={s.id}>
              <Card className="flex h-full flex-col">
                <Quote className="text-accent" aria-hidden />
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed">{s.quote}</blockquote>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-sm text-muted">{s.program} · {s.year}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} aria-hidden />{s.city}</p>
                  <p className="mt-3 inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">{s.result}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title="Start your own story" />
    </>
  );
}
