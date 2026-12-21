/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { WorkTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: pageLabel('/work'), alternates: { canonical: '/work' }, robots: { index: false, follow: false } };

export default function Page() {
  return <WorkTemplate />;
}
