import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { compliance } from '@/content/site';

export const metadata: Metadata = { title: 'Complaints procedure' };

// TODO_CLIENT: confirm internal complaint handling timelines.
export default function ComplaintsPage() {
  return (
    <LegalPage title="Complaints procedure" lead="If you are unhappy with our service, here is how to raise it.">
      <h2>1. Tell us</h2>
      <p>Write to us through our <a href="/contact">contact page</a> describing your concern. We will acknowledge it and respond in writing.</p>
      <h2>2. Escalate to the regulator</h2>
      <p>If you are not satisfied with our response, you can file a complaint with the {compliance.regulatorName}. Our consultant’s licence can be checked on the <a href={compliance.regulatorRegisterUrl} target="_blank" rel="noopener noreferrer">CICC public register</a>.</p>
    </LegalPage>
  );
}
