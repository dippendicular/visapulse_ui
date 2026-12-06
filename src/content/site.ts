import type { ComplianceInfo } from '@/components/ui';

/**
 * Site settings. Moves to the cms `siteSettings` endpoint in the backend phase.
 * Empty strings marked TODO_CLIENT are hidden in the UI and fail `pnpm build:production`.
 */
export const siteName = 'Visa Pulse';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const compliance: ComplianceInfo = {
  consultantName: 'TODO_CLIENT: licensed consultant name',
  licenceNumber: 'TODO_CLIENT: CICC licence number',
  regulatorName: 'College of Immigration and Citizenship Consultants (CICC)',
  regulatorRegisterUrl: 'https://register.college-ic.ca/Public-Register-EN/RCIC_Search.aspx',
};

export const contact = {
  whatsapp: '', // TODO_CLIENT: WhatsApp number in international format, digits only (e.g. 8801XXXXXXXXX)
  phone: '', // TODO_CLIENT: office phone in international format
  email: '', // TODO_CLIENT: public enquiries email
  responseTime: '', // TODO_CLIENT: committed response time, e.g. "within 1 business day"
};

export const office = {
  name: 'Dhaka office',
  address: '', // TODO_CLIENT: full street address
  mapUrl: '', // TODO_CLIENT: Google Maps link
  hours: '', // TODO_CLIENT: e.g. "Sun–Thu, 10:00–18:00"
  timezone: 'Asia/Dhaka (GMT+6)',
};

export const whatsappHref = (text = 'Hello Visa Pulse, I would like to discuss my immigration options.') =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}` : null;
export const phoneHref = () => (contact.phone ? `tel:${contact.phone.replace(/\s+/g, '')}` : null);
export const emailHref = () => (contact.email ? `mailto:${contact.email}` : null);

/** Social profiles. Empty = shown as "coming soon" (not a link). TODO_CLIENT: fill in real profile URLs. */
export const social: { id: 'facebook' | 'linkedin' | 'youtube' | 'instagram' | 'discord' | 'pinterest'; label: string; url: string }[] = [
  { id: 'facebook', label: 'Facebook', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
  { id: 'youtube', label: 'YouTube', url: '' },
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'discord', label: 'Discord', url: '' },
  { id: 'pinterest', label: 'Pinterest', url: '' },
];

/** Currency used to show our own fees. TODO_CLIENT: confirm (e.g. USD for an international audience). */
export const pricingCurrency = 'USD';
