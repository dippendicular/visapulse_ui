import { BadgeCheck, MapPin, Receipt } from 'lucide-react';
import { Container } from '@/components/ui';
import { compliance, office } from '@/content/site';

export function TrustStrip() {
  return (
    <section aria-label="Credentials" className="border-b border-line bg-paper">
      <Container wide>
        <ul className="grid gap-6 py-8 text-sm md:grid-cols-3">
          <li className="flex items-center gap-3">
            <BadgeCheck className="shrink-0 text-accent-2" aria-hidden />
            <span>
              CICC licence {compliance.licenceNumber} ·{' '}
              <a href={compliance.regulatorRegisterUrl} target="_blank" rel="noopener noreferrer" className="underline">verify on the public register</a>
            </span>
          </li>
          {office.address ? (
            <li className="flex items-center gap-3"><MapPin className="shrink-0 text-accent-2" aria-hidden />{office.address}</li>
          ) : null}
          <li className="flex items-center gap-3"><Receipt className="shrink-0 text-accent-2" aria-hidden />Fixed fees. No hidden charges.</li>
        </ul>
      </Container>
    </section>
  );
}
