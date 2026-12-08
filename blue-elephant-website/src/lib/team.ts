/* The team as the App's API Backend sends it, and the rules the website applies to it
   (website-team-api-developer-handoff.md at the repository root). Nothing here fetches: reading the API is src/lib/team-api.ts. */
import type { Department, Person } from '@/components/sections';

export type TeamDepartment = { slug: string; name: string };
export type TeamPhoto = { url: string; width: number; height: number; alt: string };
/** A person as the website keeps them. The API also sends a work email address. Blue Elephant decided on
    8 December 2026 not to show addresses on the website, so parseTeam leaves it behind. */
export type TeamPerson = { id: string; firstName: string; lastName: string; jobTitle: string | null; department: string | null; photo: TeamPhoto | null };
export type Team = { generatedAt: string; departments: TeamDepartment[]; people: TeamPerson[] };

/** What the website holds for a person that the API does not send, by full name as the API sends it (src/content/team.ts). */
export type TeamExtras = Record<string, { line?: string; photo?: string; video?: string }>;

/* Where the API serves staff photos from, on dev and on production. The same hosts and path are allowed in
   images.remotePatterns in next.config.ts: change both together. A photo from anywhere else is not shown,
   because next/image would refuse it and the card would show a broken picture. */
export const teamPhotoPaths: string[] = [
  'https://be-app-api-service-dev-ot6qzqpgva-ew.a.run.app/api/public/team/photos/',
  'https://be-app-api-service-qc652ookkq-ew.a.run.app/api/public/team/photos/',
];

// Portraits kept in public/media/team are all this size (brand/guidelines/01-foundations.md > Staff portraits).
const portrait = { width: 800, height: 1000 };

/** Checks an API response and returns the team inside it, keeping only the fields the website uses.
    Throws rather than returning an empty or half-formed team, so a bad response leaves the last good page in place. */
export function parseTeam(body: unknown): Team {
  const data = (body as { data?: { generatedAt?: string; departments?: TeamDepartment[]; people?: TeamPerson[] } } | null)?.data;
  if (!data || !Array.isArray(data.departments) || !Array.isArray(data.people)) throw new Error('Team response is missing data.departments or data.people');
  if (data.people.length === 0) throw new Error('Team response has no people');
  return {
    generatedAt: data.generatedAt ?? '',
    departments: data.departments.map(({ slug, name }) => ({ slug, name })),
    people: data.people.map(({ id, firstName, lastName, jobTitle, department, photo }) => ({
      id, firstName, lastName, jobTitle: jobTitle ?? null, department: department ?? null, photo: photo ?? null,
    })),
  };
}

export const photoAllowed = (photo: TeamPhoto, paths = teamPhotoPaths) => paths.some((path) => photo.url.startsWith(path));

function card(person: TeamPerson, extras: TeamExtras, photoPaths: string[]): Person {
  const name = `${person.firstName} ${person.lastName}`.trim();
  const extra = extras[name];
  const kept = extra?.photo ? { src: extra.photo, ...portrait } : undefined;
  const sent = person.photo && photoAllowed(person.photo, photoPaths) ? { src: person.photo.url, width: person.photo.width, height: person.photo.height } : undefined;
  // A clip is filmed to start from its own still, so the two are used together.
  const photo = extra?.video && kept ? kept : sent ?? kept;
  return { id: person.id, name, title: person.jobTitle ?? undefined, line: extra?.line, photo, video: kept && photo === kept ? extra?.video : undefined };
}

/** The team page's contents: the departments in the order Blue Elephant set, each with its people in the order sent,
    then everyone without a department as a last group with no heading. Departments with nobody in them are left out. */
export function teamDepartments(team: Team, extras: TeamExtras = {}, photoPaths = teamPhotoPaths): Department[] {
  const known = new Set(team.departments.map(({ slug }) => slug));
  const cards = (people: TeamPerson[]) => people.map((person) => card(person, extras, photoPaths));
  const groups = team.departments
    .map(({ slug, name }) => ({ name, people: cards(team.people.filter((person) => person.department === slug)) }))
    .filter((group) => group.people.length > 0);
  const unplaced = cards(team.people.filter((person) => !person.department || !known.has(person.department)));
  return unplaced.length > 0 ? [...groups, { people: unplaced }] : groups;
}
