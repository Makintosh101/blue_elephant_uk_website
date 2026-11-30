/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { WorkTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: pageLabel('/work'), alternates: { canonical: '/work' }, robots: { index: false, follow: false } };

export default function Page() {
  return <WorkTemplate />;
}
