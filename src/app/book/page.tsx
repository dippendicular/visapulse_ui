import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LeadForm } from '@/components/forms/LeadForm';
import { Callout, PageHero, Section } from '@/components/ui';

export const metadata: Metadata = { title: 'Book a consultation', description: 'Book a paid consultation with a CICC-licensed immigration consultant.' };

// Cal.com embed + payment arrive with the backend (docs/11). TODO_CLIENT: Cal.com account and event types.
const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK ?? '';

export default function BookPage() {
  return (
    <>
      <PageHero eyebrow="Book" title="Book a consultation" lead="Choose a time that suits you. You’ll receive a confirmation with next steps." />
      <Section labelledBy="booking-title">
        {CAL_LINK ? (
          <iframe title="Booking calendar" src={`https://cal.com/${CAL_LINK}?embed=true`} className="h-[720px] w-full rounded-(--radius-card) border border-line" loading="lazy" />
        ) : (
          <>
            <Callout>Online booking is coming soon. Send your details and we’ll confirm a time with you.</Callout>
            <h2 id="booking-title" className="mb-8 mt-12 text-3xl">Request a consultation</h2>
            <Suspense><LeadForm formType="booking" sourcePage="/book" /></Suspense>
          </>
        )}
      </Section>
    </>
  );
}
