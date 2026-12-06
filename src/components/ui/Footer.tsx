import { Container } from './Container';

export interface ComplianceInfo {
  consultantName: string;
  licenceNumber: string;
  regulatorName: string;
  regulatorRegisterUrl: string;
}
export interface FooterLink { label: string; href: string }

/** Site footer. The compliance line is mandatory on every page (CLAUDE.md rule 7). */
export function Footer({ compliance, columns, office, siteName }: {
  compliance: ComplianceInfo;
  columns: { heading: string; links: FooterLink[] }[];
  office: { name: string; address: string; hours: string; timezone: string };
  siteName: string;
}) {
  return (
    <footer className="bg-ink pb-28 pt-20 text-paper md:pb-12">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <p className="font-display text-3xl">{siteName}</p>
            <p className="mt-4 max-w-xs text-sm text-white/70">Immigration and study-abroad guidance from Dhaka.</p>
            {office.address ? (
              <address className="mt-6 text-sm not-italic text-white/70">
                {office.name}<br />{office.address}<br />
                {office.hours ? <>{office.hours} · {office.timezone}</> : null}
              </address>
            ) : null}
          </div>
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="text-sm font-medium">{col.heading}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {col.links.map((l) => (
                  <li key={l.href}><a href={l.href} className="hover:text-white hover:underline">{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-16 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/70" data-testid="compliance-line">
          {compliance.consultantName} · Licence no. {compliance.licenceNumber} · Verify on the{' '}
          <a href={compliance.regulatorRegisterUrl} className="underline" target="_blank" rel="noopener noreferrer">
            {compliance.regulatorName} public register
          </a>
          . Information on this site is general and is not legal advice until you retain us. We cannot guarantee any visa outcome; decisions are made by the government authority.
        </p>
        <p className="mt-3 text-xs text-white/50">© {new Date().getFullYear()} {siteName}</p>
      </Container>
    </footer>
  );
}
