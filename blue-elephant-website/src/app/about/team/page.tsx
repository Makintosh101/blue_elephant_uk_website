/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { TeamTemplate } from '@/templates/pages';

export const metadata: Metadata = { title: 'Team', alternates: { canonical: '/about/team' }, robots: { index: false, follow: false } };

export default function Page() {
  return <TeamTemplate />;
}
