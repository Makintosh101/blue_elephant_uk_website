/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { pageLabel, sheetLabel } from '@/lib/brand';
import { servicesIntro } from '@/content/pages';
import * as sample from '@/content/sample';
import { IndexTemplate } from '@/templates/pages';

const label = pageLabel('/services');
export const metadata: Metadata = { title: label, description: servicesIntro, alternates: { canonical: '/services' }, robots: { index: false, follow: false } };

export default function Page() {
  return <IndexTemplate label={sheetLabel(1, label)} title={label} lede={servicesIntro} tiles={sample.services} />;
}
