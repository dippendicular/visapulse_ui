import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Privacy policy' };

// TODO_CLIENT: legal review of this draft (docs/12: align with the data protection laws of the countries we serve, including Bangladesh (office) and Canada).
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" lead="How we collect, use and protect your personal information.">
      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us (name, email, phone).</li>
        <li>Information you enter into enquiry forms and calculators.</li>
        <li>Documents you upload to the client portal, if you become a client.</li>
        <li>Basic usage analytics, only if you accept analytics cookies.</li>
      </ul>
      <h2>Why we use it</h2>
      <p>To answer your enquiry, assess your options, provide our services, and meet our legal and regulatory obligations.</p>
      <h2>Who we share it with</h2>
      <p>Service providers that help us run the service — payment processors, email and WhatsApp messaging, hosting and analytics — under contracts that protect your data. We submit applications to government authorities only on your instruction.</p>
      <h2>How long we keep it</h2>
      <p>Case documents are kept for seven years after your case closes, unless you ask us to delete them and the law allows it.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, export, correct or delete your data. <a href="/contact">Contact us</a> to make a request.</p>
      <h2>Cookies</h2>
      <p>We use only necessary cookies by default. Analytics cookies are used only if you opt in.</p>
    </LegalPage>
  );
}
