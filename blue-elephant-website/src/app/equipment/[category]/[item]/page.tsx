/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { ItemTemplate } from '@/templates/pages';

/* One worked example for now. In phase 3 and 4 this route lists every real entry here. */
export const dynamicParams = false;
export function generateStaticParams(): { category: string, item: string }[] {
  return [{ category: 'video', item: 'aquilon-rs2-rack' }];
}

export const metadata: Metadata = { title: 'Aquilon RS2 presentation system rack', robots: { index: false, follow: false } };

export default function Page() {
  return <ItemTemplate />;
}
