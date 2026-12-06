import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/ui';
import { Header } from '@/components/layout/Header';
import { Logo } from '@/components/layout/Logo';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { FooterGlobe } from '@/components/FooterGlobe';
import { SocialIcons } from '@/components/SocialIcons';
import { Providers } from '@/components/Providers';
import { footerColumns } from '@/content/nav';
import { compliance, office, siteName, siteUrl } from '@/content/site';
import { themeScript } from '@/components/theme/theme-script';
import { SectionNav } from '@/components/layout/SectionNav';
import { PageLoader } from '@/components/PageLoader';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} — Licensed immigration consultancy`, template: `%s | ${siteName}` },
  description: 'Licensed immigration and study-abroad guidance for applicants worldwide, with official data and free eligibility tools.',
  openGraph: { siteName, type: 'website', locale: 'en_GB' },
};
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f5f0' }, { media: '(prefers-color-scheme: dark)', color: '#11141a' }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: `(function(){var root=document.documentElement;root.classList.add('page-loading');var done=function(){root.classList.remove('page-loading')};if(document.readyState==='complete')done();else window.addEventListener('load',done,{once:true});setTimeout(done,4000)})()` }} />
      </head>
      <body className="grain">
        <PageLoader initial />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-surface focus:p-3 focus:text-fg">Skip to content</a>
        <Providers>
          <Header />
          <SectionNav />
          <main id="main">{children}</main>
          <Footer logo={<Logo className="h-14 w-auto" variant="onDark" />} background={<FooterGlobe />} social={<SocialIcons />} compliance={compliance} columns={footerColumns} office={office} siteName={siteName} />
          <MobileActionBar />
          <ChatWidget />
        </Providers>
      </body>
    </html>
  );
}
