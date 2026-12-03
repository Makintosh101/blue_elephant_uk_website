/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Built in phase 3 but kept out of
   the menu, the sitemap and search engines until the first articles are written (see docs/site-map.md). */
import type { Metadata } from 'next';
import { GuideTemplate } from '@/templates/pages';

/* One worked example for now. In phase 3 this route lists every real article here. */
export const dynamicParams = false;
export function generateStaticParams(): { slug: string }[] {
  return [{ slug: 'example' }];
}

export const metadata: Metadata = { title: 'Guide example', robots: { index: false, follow: false } };

export default function Page() {
  return <GuideTemplate />;
}
