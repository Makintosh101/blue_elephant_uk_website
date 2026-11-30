import type { MetadataRoute } from 'next';
import { siteIndexable, siteUrl } from '@/lib/site';

/* Until launch (SITE_INDEXABLE=true on production) every crawler is asked to stay away,
   so the unfinished site and preview links are not indexed. */
export default function robots(): MetadataRoute.Robots {
  if (!siteIndexable) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl };
}
