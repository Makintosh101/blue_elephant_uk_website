import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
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
  openGraph: {
    type: 'website',
    siteName: brand.name,
    locale: 'en_GB',
    title: brand.name,
    description: siteCopy.description,
    images: [{ url: '/brand/og.png', width: 1200, height: 630, alt: brand.name }],
  },
  twitter: { card: 'summary_large_image' },
  // The red mark distinguishes pre-launch tabs; the real mark takes over when the site goes indexable at launch.
  icons: { icon: siteIndexable ? '/brand/icon.png' : '/brand/icon-dev.png', apple: siteIndexable ? '/brand/icon.png' : '/brand/icon-dev.png' },
  robots: siteIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

/* Who Blue Elephant is, in the form search engines and AI answer engines read.
   Every value comes from the brand files and the environment; nothing is typed here. */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: brand.name,
      url: siteUrl,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/brand/icon.png`, width: 512, height: 512 },
      image: `${siteUrl}/brand/og.png`,
      description: siteCopy.description,
      slogan: brand.slogan,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: brand.name,
      url: siteUrl,
      description: siteCopy.description,
      publisher: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en-GB',
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a className="skip-link be-btn be-btn--primary" href="#main">{actions.skip}</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
        <MenuAutoClose />
        <Analytics />
      </body>
    </html>
  );
}
