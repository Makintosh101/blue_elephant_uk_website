import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

/* Pages that are ready for search engines. Add a page here when its real content is in place;
   placeholder pages are left out on purpose. Catalogue pages are added automatically in phase 4. */
const readyPages = ['/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return readyPages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: 'weekly' as const, priority: path === '/' ? 1 : 0.7 }));
}
