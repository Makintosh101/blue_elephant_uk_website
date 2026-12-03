/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Built in phase 3 but kept out of
   the menu, the sitemap and search engines until the first articles are written (see docs/site-map.md). */
import type { Metadata } from 'next';
import { GuidesTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: 'Guides', alternates: { canonical: '/guides' }, robots: { index: false, follow: false } };

export default function Page() {
  return <GuidesTemplate />;
}
