/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { ValuesTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: "What's important to us", alternates: { canonical: '/about/values' }, robots: { index: false, follow: false } };

export default function Page() {
  return <ValuesTemplate />;
}
