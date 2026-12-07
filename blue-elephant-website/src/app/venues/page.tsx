/* Lists the venues in src/content/venues.ts. Kept out of search engines until the content is signed off. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { VenuesTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: pageLabel('/venues'), alternates: { canonical: '/venues' }, robots: { index: false, follow: false } };

export default function Page() {
  return <VenuesTemplate />;
}
