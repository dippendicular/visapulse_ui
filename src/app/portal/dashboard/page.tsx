import type { Metadata } from 'next';
import { ButtonLink, Container } from '@/components/ui';

export const metadata: Metadata = { title: 'Dashboard — Client portal', robots: { index: false } };

// Placeholder until the portal is built with cms (docs/08). TODO: guard with auth once Firebase is wired.
export default function DashboardPage() {
  return (
    <section className="bg-surface pb-24 pt-36">
      <Container>
        <h1 className="text-4xl">Your dashboard</h1>
        <p className="mt-3 max-w-xl text-muted">Case tracking, documents and messages will appear here soon.</p>
        <ButtonLink href="/" variant="secondary" className="mt-8">Back to site</ButtonLink>
      </Container>
    </section>
  );
}
