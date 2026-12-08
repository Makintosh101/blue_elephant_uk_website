import type { NextConfig } from 'next';

/* Security headers for every page. The CSP matches what the site actually uses:
   self-hosted fonts (next/font), same-origin media and the Vercel analytics script.
   Catalogue pictures need no entry in img-src: next/image fetches them on the server (images.remotePatterns below)
   and serves the resized copy from this site's own address.
   Dev needs 'unsafe-eval' for fast refresh; production stays strict. */
const scriptSrc = `'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`;
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src ${scriptSrc}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "media-src 'self'",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join('; '),
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/* The only outside hosts next/image may fetch from: the App's API Backend, dev and production, which serve the
   catalogue pictures (docs/catalogue-api.md) and the staff photos (docs/team-api.md; the same path is listed in
   teamPhotoPaths in src/lib/team.ts). Both hosts are listed so previews and production work from one build setting. */
const appImageHosts = ['be-app-api-service-dev-ot6qzqpgva-ew.a.run.app', 'be-app-api-service-qc652ookkq-ew.a.run.app'];
const appImagePaths = ['/api/public/catalog/images/**', '/api/public/team/photos/**'];

/* Each deployment keeps its own copy of what it fetches from the App's API. Next.js saves a response for 24 hours and
   reuses it across deployments, so without this a redeploy would rebuild from yesterday's copy and miss a change made
   in the App. With it, every deployment starts from a fresh response and then refreshes daily as before. */
const deployment = process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? '';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { fetchCacheKeyPrefix: deployment },
  images: {
    remotePatterns: appImageHosts.flatMap((hostname) => appImagePaths.map((pathname) => ({ protocol: 'https' as const, hostname, pathname }))),
    /* A resized picture is kept for an hour unless its source allows longer. Staff photos are served for an hour so
       that someone who leaves is gone promptly; the default here is four hours and would win. Catalogue pictures
       are served as permanent, so they are still kept for a year. */
    minimumCacheTTL: 3600,
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};

export default nextConfig;
