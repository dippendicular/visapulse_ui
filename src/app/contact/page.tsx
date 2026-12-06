import { CalendarDays, Mail, MessageCircle, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LeadForm } from '@/components/forms/LeadForm';
import { Card, PageHero, Section, SectionHeading } from '@/components/ui';
import { contact, emailHref, office, phoneHref, whatsappHref } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: 'Contact Visa Pulse by WhatsApp, phone, email or our enquiry form.' };

export default function ContactPage() {
  const options = [
    { label: 'WhatsApp', href: whatsappHref(), Icon: MessageCircle, external: true },
    { label: 'Call', href: phoneHref(), Icon: Phone, external: false },
    { label: 'Email', href: emailHref(), Icon: Mail, external: false },
    { label: 'Book a consultation', href: '/book', Icon: CalendarDays, external: false },
  ].filter((o): o is typeof o & { href: string } => Boolean(o.href));
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to a licensed consultant" lead={contact.responseTime ? `We reply ${contact.responseTime}.` : 'Send us a message and we’ll get back to you.'} />
      <Section labelledBy="contact-options-title">
        <h2 id="contact-options-title" className="sr-only">Ways to reach us</h2>
        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {options.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <Card href={href} className="flex items-center gap-4">
                <Icon className="text-accent" aria-hidden /><span className="font-medium">{label}</span>
                {external ? <span className="sr-only">(opens in a new tab)</span> : null}
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="enquiry-title">
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
          <div>
            <SectionHeading id="enquiry-title" title="Send an enquiry" />
            <Suspense><LeadForm sourcePage="/contact" /></Suspense>
          </div>
          {office.address ? (
            <div>
              <h2 className="text-2xl">{office.name}</h2>
              <address className="mt-4 not-italic text-muted">{office.address}</address>
              {office.hours ? <p className="mt-4 text-sm">{office.hours}<br />{office.timezone}</p> : null}
              {office.mapUrl ? <a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block underline">Get directions</a> : null}
            </div>
          ) : null}
        </div>
      </Section>
    </>
  );
}
