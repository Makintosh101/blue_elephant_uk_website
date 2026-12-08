/* The one door to the App's integrations API, shared by every endpoint the website reads (catalogue, team).
   Server only: the key never reaches a browser. Both endpoints are refreshed together once a night: Vercel calls
   /api/refresh (src/app/api/refresh/route.ts), which marks every saved response stale, and the next visit fetches
   each endpoint once. A response older than 24 hours is also refetched, as a safety net where no nightly call runs.
   Any failure throws, which leaves the last good pages in place. */
import 'server-only';
import { siteIndexable } from './site';

/** Marks every response saved from the App's API. The nightly refresh makes them all stale by this tag. */
export const appDataTag = 'app-data';
const cacheSeconds = 86400;
// A key that has used up its request limit is told how long to wait. Wait and ask again, a few times at most.
const limitAttempts = 3;
const longestWaitSeconds = 60;

export type IntegrationEndpoint<T> = {
  /** Names the endpoint in the build log and in errors, e.g. "Catalogue". */
  name: string;
  path: string;
  timeoutMs: number;
  /** Checks a response body and returns what the pages use. Throws on a bad or empty response. */
  fromApi: (body: unknown) => T;
  /** The file Blue Elephant supplied for local work, used when no key is set. */
  fromFile: () => Promise<T>;
  /** What to know about that file, for the build log. */
  fileNote: string;
};

async function request(name: string, address: string, key: string, timeoutMs: number): Promise<Response> {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(address, {
      headers: { 'X-API-Key': key, Accept: 'application/json' },
      next: { revalidate: cacheSeconds, tags: [appDataTag] },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) return response;
    const wait = Number(response.headers.get('retry-after'));
    if (response.status === 429 && attempt < limitAttempts && wait > 0 && wait <= longestWaitSeconds) {
      console.warn(`${name} API: request limit reached, asking again in ${wait} seconds (attempt ${attempt} of ${limitAttempts}).`);
      await new Promise((resolve) => setTimeout(resolve, (wait + 1) * 1000));
      continue;
    }
    const problem = (await response.json().catch(() => null)) as { code?: string; correlation_id?: string } | null;
    const correlation = problem?.correlation_id ?? response.headers.get('x-correlation-id') ?? 'unknown';
    throw new Error(`${name} API answered ${response.status} ${problem?.code ?? ''} (correlation ${correlation})`);
  }
}

/** A function that reads one endpoint, from the API when the key is set and from the supplied file when it is not.
    Every page asks for the response itself, which is what ties the page to the nightly refresh; the saved copy is
    handed back without a call to the API. Reading and checking a response is the slow part, so that is done once
    per response: the API numbers each one (X-Correlation-ID), and a page that is handed a response already read
    reuses the result. A new response after a refresh has a new number, so it is never mistaken for the old one. */
export function integrationReader<T>({ name, path, timeoutMs, fromApi, fromFile, fileNote }: IntegrationEndpoint<T>): () => Promise<T> {
  let read: { id: string; result: T } | undefined;
  let file: Promise<T> | undefined;
  return async () => {
    const url = process.env.CATALOGUE_API_URL;
    const key = process.env.CATALOGUE_API_KEY;
    if (url && key) {
      const response = await request(name, `${url.replace(/\/+$/, '')}${path}`, key, timeoutMs);
      const id = response.headers.get('x-correlation-id');
      if (id && read?.id === id) {
        void response.body?.cancel();
        return read.result;
      }
      const result = fromApi(await response.json());
      if (id) read = { id, result };
      return result;
    }
    if (siteIndexable) throw new Error('CATALOGUE_API_URL and CATALOGUE_API_KEY must both be set on the launched site');
    if (!file) console.info(`${name}: CATALOGUE_API_URL and CATALOGUE_API_KEY are not both set, so the supplied file is used (${fileNote}).`);
    return (file ??= fromFile());
  };
}
