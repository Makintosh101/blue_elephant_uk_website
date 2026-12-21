/* No approved wording yet: the page shows the placeholder (SimpleTemplate). Kept out of search engines until the real text is in. */
import type { Metadata } from 'next';
import { pageLabel } from '@/lib/brand';
import { SimpleTemplate } from '@/templates/pages';

const label = pageLabel('/terms');
export const metadata: Metadata = { title: label, alternates: { canonical: '/terms' }, robots: { index: false, follow: false } };

export default function Page() {
  return <SimpleTemplate title={label} />;
}
