import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Terms of service' };

// TODO_CLIENT: terms of service text from the client's legal adviser.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" lead="The terms that apply when you use this website and our services.">
      <h2>Use of this website</h2>
      <p>Information on this website is general information, not legal advice. A consultant–client relationship begins only when you sign a written service agreement with us.</p>
      <h2>Our services</h2>
      <p>The scope, fees and refund terms of any service are set out in your written service agreement.</p>
      <h2>No guarantee of outcome</h2>
      <p>Decisions on applications are made solely by government authorities. We cannot guarantee any outcome.</p>
    </LegalPage>
  );
}
