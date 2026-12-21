/* Wording from src/content/pages.ts, supplied by Blue Elephant in December 2026. Kept out of search engines until the copy is signed off. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import * as sample from '@/content/sample';
import { serviceDetails } from '@/content/pages';
import { getCatalogue } from '@/lib/catalogue-api';
import { DetailTemplate } from '@/templates/pages';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => sample.services.find((item) => item.href === `/services/${slug}`);

// The featured equipment follows the catalogue, which is refreshed once a day.
export const revalidate = 86400;
export const dynamicParams = false;
export function generateStaticParams() {
  return sample.services.map((item) => ({ slug: item.href.split('/').pop() ?? '' }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  return { title: item?.label, description: item && serviceDetails[item.label]?.lede, alternates: { canonical: `/services/${slug}` }, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  return <DetailTemplate kind="Service" name={item.label} image={sample.serviceImages[item.label] ?? sample.media.screens} index={await getCatalogue()} />;
}
