/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { pageLabel, sheetLabel } from '@/lib/brand';
import * as sample from '@/content/sample';
import { IndexTemplate } from '@/templates/pages';

const label = pageLabel('/markets');
export const metadata: Metadata = { title: label, alternates: { canonical: '/markets' }, robots: { index: false, follow: false } };

export default function Page() {
  return <IndexTemplate label={sheetLabel(1, label)} title={label} lede="[One sentence on the kinds of events and clients Blue Elephant works with.]" tiles={sample.markets} />;
}
