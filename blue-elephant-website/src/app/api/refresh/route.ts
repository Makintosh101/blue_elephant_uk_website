/* The nightly refresh of everything read from the App's API: the equipment catalogue and the team, together.
   Vercel calls this address once a night (vercel.json > crons) and sends the project's CRON_SECRET with it.
   It marks every saved response stale; the next visit to an equipment or team page then fetches that endpoint
   once and the pages rebuild from it as they are visited. Anyone without the secret is refused. */
import { revalidateTag } from 'next/cache';
import { appDataTag } from '@/lib/integrations-api';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ refreshed: false }, { status: 401 });
  }
  // No stale copy is served afterwards: someone who has left the team is gone from the next page shown.
  revalidateTag(appDataTag, { expire: 0 });
  return Response.json({ refreshed: true, at: new Date().toISOString() });
}
