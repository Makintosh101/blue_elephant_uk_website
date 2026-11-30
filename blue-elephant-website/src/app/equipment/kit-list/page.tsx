/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { KitListTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: 'Kit list', alternates: { canonical: '/equipment/kit-list' }, robots: { index: false, follow: false } };

export default function Page() {
  return <KitListTemplate />;
}
