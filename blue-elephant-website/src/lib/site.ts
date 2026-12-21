/* Site settings that come from the environment (see .env.example). */

const trim = (url: string) => url.replace(/\/+$/, '');

/** Public address of the site. Falls back to the address Vercel gives the project, then to localhost. */
export const siteUrl = trim(
  process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
);

/** Search engines may index the site only when this is switched on, on the production deployment. */
export const siteIndexable = process.env.SITE_INDEXABLE === 'true' && process.env.VERCEL_ENV !== 'preview';

/** Where "Client login" goes: the App's login page. Until the address is set, the link is not shown. */
export const appLoginUrl = process.env.NEXT_PUBLIC_APP_LOGIN_URL || undefined;

/** Where "Request a quote" goes until the kit list exists (phase 4). */
export const quotePath = '/contact';
