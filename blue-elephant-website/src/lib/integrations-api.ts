/* The one door to the App's integrations API, shared by every endpoint the website reads (catalogue, team).
   Server only: the key never reaches a browser. A response is cached for 24 hours, so a build or a daily
   refresh makes one call per endpoint. Any failure throws, which leaves the last good pages in place. */
import 'server-only';
import { siteIndexable } from './site';

const cacheSeconds = 86400;
// A key that has used up its request limit is told how long to wait. Wait and ask again, a few times at most.
const limitAttempts = 3;
const longestWaitSeconds = 60;
// Pages rendered close together reuse one parsed response instead of each reading it again.
const shareMs = 5 * 60 * 1000;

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

async function request(name: string, address: string, key: string, timeoutMs: number): Promise<unknown> {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(address, {
      headers: { 'X-API-Key': key, Accept: 'application/json' },
      next: { revalidate: cacheSeconds },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) return response.json();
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

async function load<T>({ name, path, timeoutMs, fromApi, fromFile, fileNote }: IntegrationEndpoint<T>): Promise<T> {
  const url = process.env.CATALOGUE_API_URL;
  const key = process.env.CATALOGUE_API_KEY;
  if (url && key) return fromApi(await request(name, `${url.replace(/\/+$/, '')}${path}`, key, timeoutMs));
  if (siteIndexable) throw new Error('CATALOGUE_API_URL and CATALOGUE_API_KEY must both be set on the launched site');
  console.info(`${name}: CATALOGUE_API_URL and CATALOGUE_API_KEY are not both set, so the supplied file is used (${fileNote}).`);
  return fromFile();
}

/** A function that reads one endpoint, from the API when the key is set and from the supplied file when it is not. */
export function integrationReader<T>(endpoint: IntegrationEndpoint<T>): () => Promise<T> {
  let shared: { until: number; result: Promise<T> } | undefined;
  return () => {
    if (shared && shared.until > Date.now()) return shared.result;
    const result = load(endpoint);
    shared = { until: Date.now() + shareMs, result };
    result.catch(() => { if (shared?.result === result) shared = undefined; });
    return result;
  };
}
