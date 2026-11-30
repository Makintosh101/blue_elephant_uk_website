/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { ContactTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: pageLabel('/contact'), alternates: { canonical: '/contact' }, robots: { index: false, follow: false } };

export default function Page() {
  return <ContactTemplate />;
}
