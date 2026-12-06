import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = { title: 'Disclaimer' };

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <h2>General information only</h2>
      <p>The content on this website is general information and is not legal advice until you retain us under a written agreement.</p>
      <h2>Calculators</h2>
      <p>Calculator results are estimates based on the rules in effect on the date shown on each calculator. Final eligibility is decided by the government authority.</p>
      <h2>Destination data</h2>
      <p>Every figure shows its source and the date we last checked it. Rules and figures change; always check the official source before you act.</p>
      <h2>No guarantees</h2>
      <p>No one can guarantee a visa or permit outcome. Decisions are made solely by the relevant government authority.</p>
    </LegalPage>
  );
}
