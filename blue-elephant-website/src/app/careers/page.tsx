/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { careers } from '@/content/pages';
import { SimpleTemplate } from '@/templates/pages';

const label = pageLabel('/careers');
export const metadata: Metadata = { title: label, alternates: { canonical: '/careers' }, robots: { index: false, follow: false } };

export default function Page() {
  return <SimpleTemplate title={label} sections={[...careers.sections, ...(careers.invitation.confirmed ? [careers.invitation] : [])]} />;
}
