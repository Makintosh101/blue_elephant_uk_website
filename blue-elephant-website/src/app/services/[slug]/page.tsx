/* Design preview page: real template, SAMPLE content (src/content/sample.ts). Kept out of search engines until real content is in. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import * as sample from '@/content/sample';
import { DetailTemplate } from '@/templates/pages';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => sample.services.find((item) => item.href === `/services/${slug}`);

export const dynamicParams = false;
export function generateStaticParams() {
  return sample.services.map((item) => ({ slug: item.href.split('/').pop() ?? '' }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: find(slug)?.label, alternates: { canonical: `/services/${slug}` }, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  return <DetailTemplate kind="Service" name={item.label} image={sample.serviceImages[item.label] ?? sample.media.screens} />;
}
