/* One page per catalogue category, built from the catalogue API and refreshed once a day.
   A category's former slug redirects permanently to its current one. */
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { pageLabel } from '@/lib/brand';
import { categoryPath, equipmentPath, resolveCategory } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/catalogue-api';
import { CategoryTemplate } from '@/templates/pages';

type Props = { params: Promise<{ category: string }> };

export const revalidate = 86400;

export async function generateStaticParams(): Promise<{ category: string }[]> {
  const index = await getCatalogue();
  return index.catalogue.categories.map(({ slug }) => ({ category: slug }));
}

async function find({ params }: Props) {
  const { category: slug } = await params;
  const index = await getCatalogue();
  return { index, found: resolveCategory(index, slug) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { found } = await find(props);
  // The page does the redirect or the 404; those addresses need no metadata.
  if (!found || 'redirect' in found) return {};
  const { category } = found;
  return { title: `${category.name} ${pageLabel(equipmentPath).toLowerCase()}`, alternates: { canonical: categoryPath(category.slug) } };
}

export default async function Page(props: Props) {
  const { index, found } = await find(props);
  if (!found) notFound();
  if ('redirect' in found) permanentRedirect(found.redirect);
  return <CategoryTemplate index={index} category={found.category} />;
}
