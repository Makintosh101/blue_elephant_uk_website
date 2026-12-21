/* The list of item names behind the search box on the equipment page (src/components/EquipmentSearch.tsx).
   Built on the server from the catalogue and refreshed once a day, so the browser never calls the catalogue API. */
import { catalogueSearchData } from '@/lib/catalogue';
import { getCatalogue } from '@/lib/catalogue-api';

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function GET() {
  return Response.json(catalogueSearchData(await getCatalogue()), { headers: { 'X-Robots-Tag': 'noindex' } });
}
