/* One page per catalogue item, built from the catalogue API and refreshed once a day.
   Former addresses redirect permanently to the current one; an item that has left the catalogue redirects to its category.
   A page joins search engines only once its description is real content (isIndexable). */
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { groupTrail, isIndexable, itemPath, resolveItem, type CatalogueIndex, type CatalogueItem } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/catalogue-api';
import { siteIndexable, siteUrl } from '@/lib/site';
import { ItemTemplate } from '@/templates/pages';

type Props = { params: Promise<{ category: string; item: string }> };

export const revalidate = 86400;

export async function generateStaticParams(): Promise<{ category: string; item: string }[]> {
  const index = await getCatalogue();
  return [...index.items.values()].map((item) => ({ category: item.category, item: item.slug }));
}

async function find({ params }: Props) {
  const { category, item: slug } = await params;
  const index = await getCatalogue();
  return { index, found: resolveItem(index, category, slug) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { found } = await find(props);
  // The page does the redirect or the 404; those addresses need no metadata.
  if (!found || 'redirect' in found) return {};
  const { item } = found;
  return {
    title: item.name,
    description: item.summary ?? undefined,
    alternates: { canonical: itemPath(item) },
    // An indexable item takes the site-wide setting from the layout, which is still noindex until launch.
    ...(isIndexable(item) ? {} : { robots: { index: false, follow: siteIndexable } }),
  };
}

/* The item in the form search engines read. No offers: the website shows no prices. */
function productData(index: CatalogueIndex, item: CatalogueItem) {
  const url = `${siteUrl}${itemPath(item)}`;
  const place = [index.categories.get(item.category), ...groupTrail(index, item.group)].flatMap((entry) => entry?.name ?? []);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: item.name,
    url,
    category: place.join(' > '),
    ...(item.description ? { description: item.description } : {}),
    ...(item.images.length > 0 ? { image: item.images.map((image) => image.url) } : {}),
    ...(item.specs.length > 0 ? { additionalProperty: item.specs.map(({ label, value }) => ({ '@type': 'PropertyValue', name: label, value })) } : {}),
  };
}

export default async function Page(props: Props) {
  const { index, found } = await find(props);
  if (!found) notFound();
  if ('redirect' in found) permanentRedirect(found.redirect);
  const { item } = found;
  return (
    <>
      {/* Catalogue text comes from outside this repository, so "<" is escaped before it goes into a script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productData(index, item)).replace(/</g, '\\u003c') }} />
      <ItemTemplate index={index} item={item} />
    </>
  );
}
