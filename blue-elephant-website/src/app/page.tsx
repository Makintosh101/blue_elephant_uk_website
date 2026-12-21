/* The home page. Its featured equipment is checked against the catalogue, read from the catalogue API and
   refreshed once a day (src/lib/catalogue-api.ts), so a card never links to a record that is not there. */
import type { Metadata } from 'next';
import { getCatalogue } from '@/lib/catalogue-api';
import { HomeTemplate } from '@/templates/pages';

export const revalidate = 86400;

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function HomePage() {
  return <HomeTemplate index={await getCatalogue()} />;
}
