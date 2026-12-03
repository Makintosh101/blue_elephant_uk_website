/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { ValuesTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: "What's important to us", alternates: { canonical: '/about/values' }, robots: { index: false, follow: false } };

export default function Page() {
  return <ValuesTemplate />;
}
