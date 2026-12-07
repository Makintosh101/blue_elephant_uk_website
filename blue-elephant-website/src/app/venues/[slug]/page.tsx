import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VenueTemplate } from '@/templates/pages';
import { findVenue, publishedVenues } from '@/content/venues';

/* One page per venue with at least one job (src/content/venues.ts), plus the design example.
   Kept out of search engines and the sitemap until the content is signed off. */
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams(): { slug: string }[] {
  return [{ slug: 'example' }, ...publishedVenues.map(({ slug }) => ({ slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const venue = findVenue(slug);
  if (!venue && slug !== 'example') notFound();
  return {
    title: venue ? venue.name : 'Venue example',
    description: venue?.intro,
    alternates: { canonical: `/venues/${slug}` },
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (slug === 'example') return <VenueTemplate />;
  const venue = findVenue(slug);
  if (!venue) notFound();
  return <VenueTemplate venue={venue} />;
}
