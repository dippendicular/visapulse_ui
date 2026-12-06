import { ButtonLink, Section } from '@/components/ui';
import { whatsappHref } from '@/content/site';

export function CtaBand({ title = 'Find your pathway', lead = 'Book a consultation with a licensed consultant, or start with our free tools.' }: { title?: string; lead?: string }) {
  const wa = whatsappHref();
  return (
    <Section tone="dark" labelledBy="get-started-title" navLabel="Get started">
      <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 id="get-started-title" className="text-4xl md:text-6xl">{title}</h2>
          <p className="mt-4 text-lg text-band-fg/80">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/book">Book a consultation</ButtonLink>
          {wa ? <ButtonLink href={wa} variant="secondary" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</ButtonLink> : <ButtonLink href="/tools" variant="secondary">Check eligibility</ButtonLink>}
        </div>
      </div>
    </Section>
  );
}
