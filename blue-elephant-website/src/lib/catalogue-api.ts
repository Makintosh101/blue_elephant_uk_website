/* Reads the equipment catalogue from the App's API Backend, through src/lib/integrations-api.ts. Server only.
   One call returns the whole catalogue, shared by every page, so a build or a daily refresh makes one call,
   not one per page. */
import 'server-only';
import { indexCatalogue, parseCatalogue, withoutImages, withoutPrices, type Catalogue, type CatalogueIndex } from './catalogue';
import { integrationReader } from './integrations-api';

function prepare(received: Catalogue): CatalogueIndex {
  const { catalogue, withheld } = withoutPrices(received);
  if (withheld.length > 0) console.warn(`Catalogue: text withheld because it contains a price, for ${withheld.join(', ')}. Correct it in the App.`);
  return indexCatalogue(catalogue);
}

export const getCatalogue = integrationReader<CatalogueIndex>({
  name: 'Catalogue',
  path: '/api/integrations/v1/catalogue',
  // The first call after a release, or after many images change, is slower than the rest.
  timeoutMs: 60_000,
  fromApi: (body) => prepare(parseCatalogue(body)),
  /* Every production item as built on 7 December 2026. Its pictures are left out: image addresses are only good
     from the latest API response, and the ones in this file answer 401 until the endpoint is released to production. */
  fromFile: async () => prepare(withoutImages(parseCatalogue((await import('@/content/catalogue-fixture.json')).default))),
  fileNote: 'no pictures',
});
