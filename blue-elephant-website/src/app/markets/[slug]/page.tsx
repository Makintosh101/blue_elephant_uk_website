/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import * as sample from '@/content/sample';
import { marketDetails } from '@/content/pages';
import { DetailTemplate } from '@/templates/pages';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => sample.markets.find((item) => item.href === `/markets/${slug}`);

export const dynamicParams = false;
export function generateStaticParams() {
  return sample.markets.map((item) => ({ slug: item.href.split('/').pop() ?? '' }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  return { title: item?.label, description: item && marketDetails[item.label]?.lede, alternates: { canonical: `/markets/${slug}` }, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  return <DetailTemplate kind="Market" name={item.label} image={sample.marketImages[item.label] ?? sample.media.hall} />;
}
