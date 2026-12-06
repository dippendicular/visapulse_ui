import type { Metadata } from 'next';
import { ButtonLink, PageHero, Section } from '@/components/ui';
import { whatsappHref } from '@/content/site';

export const metadata: Metadata = { title: 'Thank you', robots: { index: false } };

export default function ThankYouPage() {
  const wa = whatsappHref('Hello Visa Pulse, I just sent an enquiry on your website.');
  return (
    <>
      <PageHero eyebrow="Received" title="Thank you — we’ve got your message" lead="A licensed consultant will review your details and reply." />
      <Section labelledBy="next-steps-title">
        <h2 id="next-steps-title" className="text-3xl">What happens next</h2>
        <ol className="mt-6 list-decimal space-y-3 pl-6">
          <li>We review your details.</li>
          <li>We contact you to arrange a consultation.</li>
          <li>After the consultation, you receive a written assessment and fixed-fee quote.</li>
        </ol>
        <div className="mt-10 flex flex-wrap gap-4">
          {wa ? <ButtonLink href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</ButtonLink> : null}
          <ButtonLink href="/tools" variant="secondary">Explore our tools</ButtonLink>
        </div>
      </Section>
    </>
  );
}
