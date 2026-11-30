/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { pageLabel, sheetLabel } from '@/lib/brand';
import * as sample from '@/content/sample';
import { IndexTemplate } from '@/templates/pages';

const label = pageLabel('/services');
export const metadata: Metadata = { title: label, alternates: { canonical: '/services' }, robots: { index: false, follow: false } };

export default function Page() {
  return <IndexTemplate label={sheetLabel(1, label)} title={label} lede="[One sentence on the full range, from a single microphone to a full production.]" tiles={sample.services} />;
}
