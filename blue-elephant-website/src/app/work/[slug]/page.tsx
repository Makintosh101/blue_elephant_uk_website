/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { ProjectTemplate } from '@/templates/pages';

/* One worked example for now. In phase 3 and 4 this route lists every real entry here. */
export const dynamicParams = false;
export function generateStaticParams(): { slug: string }[] {
  return [{ slug: 'example' }];
}

export const metadata: Metadata = { title: 'Project example', robots: { index: false, follow: false } };

export default function Page() {
  return <ProjectTemplate />;
}
