/* Design preview page: real template, SAMPLE content (src/content/sample.ts), with the team read from the App's team API
   and refreshed once a day. Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { teamExtras } from '@/content/team';
import { pageLabel } from '@/lib/brand';
import { teamDepartments } from '@/lib/team';
import { getTeam } from '@/lib/team-api';
import { AboutTemplate } from '@/templates/pages';

export const revalidate = 86400;

export const metadata: Metadata = { title: pageLabel('/about'), alternates: { canonical: '/about' }, robots: { index: false, follow: false } };

export default async function Page() {
  return <AboutTemplate departments={teamDepartments(await getTeam(), teamExtras)} />;
}
