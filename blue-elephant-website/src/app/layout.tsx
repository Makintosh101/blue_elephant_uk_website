import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { MenuAutoClose } from '@/components/MenuAutoClose';
import { MobileBar } from '@/components/MobileBar';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { actions, brand, siteCopy } from '@/lib/brand';
import { siteIndexable, siteUrl } from '@/lib/site';
import { fontVariables } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${brand.name} | ${brand.slogan.replace(/\.$/, '')}`, template: `%s | ${brand.name}` },
  description: siteCopy.description,
  applicationName: brand.name,
  openGraph: { type: 'website', siteName: brand.name, locale: 'en_GB', title: brand.name, description: siteCopy.description },
  // The red mark distinguishes pre-launch tabs; the real mark takes over when the site goes indexable at launch.
  icons: { icon: siteIndexable ? '/brand/icon.png' : '/brand/icon-dev.png', apple: siteIndexable ? '/brand/icon.png' : '/brand/icon-dev.png' },
  robots: siteIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables}>
      <body>
        <a className="skip-link be-btn be-btn--primary" href="#main">{actions.skip}</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
        <MenuAutoClose />
      </body>
    </html>
  );
}
