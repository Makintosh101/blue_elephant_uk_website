/* Reads the team from the App's API Backend, through src/lib/integrations-api.ts. Server only. */
import 'server-only';
import { integrationReader } from './integrations-api';
import { parseTeam, photoAllowed, type Team } from './team';

function prepare(team: Team): Team {
  const unlisted = team.people.filter((person) => person.photo && !photoAllowed(person.photo)).length;
  if (unlisted > 0) console.warn(`Team: ${unlisted} photos are not shown because their address is not allowed yet. Add the photo path to teamPhotoPaths in src/lib/team.ts and to next.config.ts.`);
  return team;
}

export const getTeam = integrationReader<Team>({
  name: 'Team',
  path: '/api/integrations/v1/team',
  timeoutMs: 30_000,
  fromApi: (body) => prepare(parseTeam(body)),
  fromFile: async () => prepare(parseTeam((await import('@/content/team-fixture.json')).default)),
  fileNote: 'its six people are invented',
});
