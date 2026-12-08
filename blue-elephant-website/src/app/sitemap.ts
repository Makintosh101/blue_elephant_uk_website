import type { MetadataRoute } from 'next';
import { catalogueSitemap } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/catalogue-api';
import { siteUrl } from '@/lib/site';

/* Pages that are ready for search engines. Add a page here when its real content is in place;
   placeholder pages are left out on purpose. Catalogue pages add themselves: every category, and each
   item once its description is real content, with the date the catalogue last changed it. */
const readyPages = ['/'];

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...readyPages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: 'weekly' as const, priority: path === '/' ? 1 : 0.7 })),
    ...catalogueSitemap(await getCatalogue()).map(({ path, lastModified }) => ({ url: `${siteUrl}${path}`, lastModified })),
  ];
}
