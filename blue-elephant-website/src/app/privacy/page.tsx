/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { SimpleTemplate } from '@/templates/pages';

const label = pageLabel('/privacy');
export const metadata: Metadata = { title: label, alternates: { canonical: '/privacy' }, robots: { index: false, follow: false } };

export default function Page() {
  return <SimpleTemplate title={label} />;
}
