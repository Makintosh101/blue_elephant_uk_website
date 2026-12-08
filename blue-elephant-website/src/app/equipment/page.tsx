/* The catalogue's front page, filled from the catalogue API and refreshed once a day (src/lib/catalogue-api.ts).
   Kept out of search engines until its introduction is written. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { getCatalogue } from '@/lib/catalogue-api';
import { EquipmentTemplate } from '@/templates/pages';

export const revalidate = 86400;

export const metadata: Metadata = { title: pageLabel('/equipment'), alternates: { canonical: '/equipment' }, robots: { index: false, follow: false } };

export default async function Page() {
  return <EquipmentTemplate index={await getCatalogue()} />;
}
