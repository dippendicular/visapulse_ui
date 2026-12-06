import { Container } from './Container';

export interface ComplianceInfo {
  consultantName: string;
  licenceNumber: string;
  regulatorName: string;
  regulatorRegisterUrl: string;
}
export interface FooterLink { label: string; href: string }

/** Site footer. The compliance line is mandatory on every page (CLAUDE.md rule 7). */
export function Footer({ compliance, columns, office, siteName, logo, background, social }: {
  social?: import('react').ReactNode;
  logo?: import('react').ReactNode;
  background?: import('react').ReactNode;
  compliance: ComplianceInfo;
  columns: { heading: string; links: FooterLink[] }[];
  office: { name: string; address: string; hours: string; timezone: string };
  siteName: string;
}) {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-footer pb-28 pt-20 text-footer-fg md:pb-12">
      {background}
      {/* Fade so link columns stay readable over the globe */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-footer via-footer/85 to-footer/20" />
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            {logo ?? <p className="font-display text-3xl">{siteName}</p>}
            <p className="mt-4 max-w-xs text-sm text-footer-fg/70">Licensed immigration and study-abroad guidance, for applicants worldwide.</p>
            {office.address ? (
              <address className="mt-6 text-sm not-italic text-footer-fg/70">
                {office.name}<br />{office.address}<br />
                {office.hours ? <>{office.hours} · {office.timezone}</> : null}
              </address>
            ) : null}
          </div>
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="text-sm font-medium">{col.heading}</p>
              <ul className="mt-4 space-y-2 text-sm text-footer-fg/70">
                {col.links.map((l) => (
                  <li key={l.href}><a href={l.href} className="hover:text-footer-fg hover:underline">{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 border-t border-footer-fg/15 pt-10">
          {social}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-footer-fg/60 md:flex-row">
            <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
            {/* Compliance line (CLAUDE.md rule 7): licence + regulator register, every page. */}
            <p data-testid="compliance-line">
              CICC-licensed{compliance.licenceNumber.startsWith('TODO_CLIENT') ? '' : <> · Licence no. {compliance.licenceNumber}</>}
              {' · '}
              <a href={compliance.regulatorRegisterUrl} className="underline-offset-4 hover:text-footer-fg hover:underline" target="_blank" rel="noopener noreferrer">Verify on the CICC register ↗</a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
