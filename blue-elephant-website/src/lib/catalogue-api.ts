/* Reads the equipment catalogue from the App's API Backend. Server only: the key never reaches a browser.
   One call returns the whole catalogue. It is cached for 24 hours and shared by every page, so a build or a
   daily refresh makes one call, not one per page. Any failure throws, which leaves the last good pages in place. */
import 'server-only';
import { indexCatalogue, parseCatalogue, withoutImages, withoutPrices, type Catalogue, type CatalogueIndex } from './catalogue';
import { siteIndexable } from './site';

const apiPath = '/api/integrations/v1/catalogue';
const cacheSeconds = 86400;
const timeoutMs = 60_000;
// A key that has used up its request limit is told how long to wait. Wait and ask again, a few times at most.
const limitAttempts = 3;
const longestWaitSeconds = 60;
// Pages rendered close together reuse one parsed catalogue instead of each reading the response again.
const shareMs = 5 * 60 * 1000;

function prepare(received: Catalogue): CatalogueIndex {
  const { catalogue, withheld } = withoutPrices(received);
  if (withheld.length > 0) console.warn(`Catalogue: text withheld because it contains a price, for ${withheld.join(', ')}. Correct it in the App.`);
  return indexCatalogue(catalogue);
}

async function fromApi(url: string, key: string): Promise<CatalogueIndex> {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch(`${url.replace(/\/+$/, '')}${apiPath}`, {
      headers: { 'X-API-Key': key, Accept: 'application/json' },
      next: { revalidate: cacheSeconds },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.ok) return prepare(parseCatalogue(await response.json()));
    const wait = Number(response.headers.get('retry-after'));
    if (response.status === 429 && attempt < limitAttempts && wait > 0 && wait <= longestWaitSeconds) {
      console.warn(`Catalogue API: request limit reached, asking again in ${wait} seconds (attempt ${attempt} of ${limitAttempts}).`);
      await new Promise((resolve) => setTimeout(resolve, (wait + 1) * 1000));
      continue;
    }
    const problem = (await response.json().catch(() => null)) as { code?: string; correlation_id?: string } | null;
    const correlation = problem?.correlation_id ?? response.headers.get('x-correlation-id') ?? 'unknown';
    throw new Error(`Catalogue API answered ${response.status} ${problem?.code ?? ''} (correlation ${correlation})`);
  }
}

/* The file Blue Elephant supplied for local work: every production item as built on 7 December 2026.
   Its pictures are left out. Image addresses are only good from the latest API response, and the ones in
   this file answer 401 until the endpoint is released to production. */
async function fromFile(): Promise<CatalogueIndex> {
  const { default: body } = await import('@/content/catalogue-fixture.json');
  return prepare(withoutImages(parseCatalogue(body)));
}

function load(): Promise<CatalogueIndex> {
  const url = process.env.CATALOGUE_API_URL;
  const key = process.env.CATALOGUE_API_KEY;
  if (url && key) return fromApi(url, key);
  if (siteIndexable) return Promise.reject(new Error('CATALOGUE_API_URL and CATALOGUE_API_KEY must both be set on the launched site'));
  console.info('Catalogue: CATALOGUE_API_URL and CATALOGUE_API_KEY are not both set, so the supplied file is used (no pictures).');
  return fromFile();
}

let shared: { until: number; index: Promise<CatalogueIndex> } | undefined;

export function getCatalogue(): Promise<CatalogueIndex> {
  if (shared && shared.until > Date.now()) return shared.index;
  const index = load();
  shared = { until: Date.now() + shareMs, index };
  index.catch(() => { if (shared?.index === index) shared = undefined; });
  return index;
}
