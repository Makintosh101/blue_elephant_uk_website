/* The team, read from the App's team API and refreshed once a day (src/lib/team-api.ts). Someone who leaves is
   gone from the page at the next refresh. Kept out of search engines until the page's own wording is written. */
import type { Metadata } from 'next';
import { teamExtras } from '@/content/team';
import { teamDepartments } from '@/lib/team';
import { getTeam } from '@/lib/team-api';
import { TeamTemplate } from '@/templates/pages';

export const revalidate = 86400;

export const metadata: Metadata = { title: 'Team', alternates: { canonical: '/about/team' }, robots: { index: false, follow: false } };

export default async function Page() {
  return <TeamTemplate departments={teamDepartments(await getTeam(), teamExtras)} />;
}
