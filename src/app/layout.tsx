import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/ui';
import { Header } from '@/components/layout/Header';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { Providers } from '@/components/Providers';
import { footerColumns } from '@/content/nav';
import { compliance, office, siteName, siteUrl } from '@/content/site';
import './globals.css';

const display = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} — Immigration consultancy in Dhaka`, template: `%s | ${siteName}` },
  description: 'Licensed immigration and study-abroad guidance for applicants in Bangladesh, with official data and free eligibility tools.',
  openGraph: { siteName, type: 'website', locale: 'en_GB' },
};
export const viewport: Viewport = { themeColor: '#0b0d12' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-paper focus:p-3 focus:text-ink">Skip to content</a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer compliance={compliance} columns={footerColumns} office={office} siteName={siteName} />
          <MobileActionBar />
        </Providers>
      </body>
    </html>
  );
}
