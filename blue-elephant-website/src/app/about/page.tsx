/* The team is read from the App's team API and refreshed once a day; the wording is from src/content/pages.ts,
   supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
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
