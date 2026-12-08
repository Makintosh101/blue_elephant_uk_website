/* The team rules and the People section, checked against the six invented people Blue Elephant supplied
   (src/content/team-fixture.json): everything set, two in one department, no job title, no department, no email.
   Run:  npx tsx --tsconfig test/tsconfig.json --test test/team.test.tsx */
import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { People } from '../src/components/sections';
import sample from '../src/content/team-fixture.json';
import { parseTeam, teamDepartments, type Team } from '../src/lib/team';

const team = parseTeam(sample);
const photo = { url: 'https://api.example/api/public/team/photos/1/abc', width: 800, height: 800, alt: 'Bea Sample' };
const withPhoto: Team = { ...team, people: team.people.map((person) => (person.firstName === 'Bea' ? { ...person, photo } : person)) };

test('a response with no people, or without the lists, is rejected rather than published', () => {
  assert.throws(() => parseTeam({ data: { ...sample.data, people: [] } }), /no people/);
  assert.throws(() => parseTeam({ title: 'Forbidden', status: 403 }), /missing/);
});

test('email addresses are left behind when the response is read, and never reach the page', () => {
  assert.doesNotMatch(JSON.stringify(team), /@|email/);
  assert.doesNotMatch(renderToStaticMarkup(<People departments={teamDepartments(team)} />), /@|mailto/);
});

test('departments keep their order, empty ones are left out, and people without one come last with no heading', () => {
  const stray: Team = { ...team, people: [...team.people, { ...team.people[0], id: 'x', firstName: 'Gus', lastName: 'Stray', department: 'closed-department' }] };
  assert.deepEqual(
    teamDepartments(stray).map(({ name, people }) => [name, people.map((person) => person.name)]),
    [['Managment', ['Alex Example']], ['Events', ['Bea Sample', 'Chris Placeholder']], ['Warehouse', ['Dana Invented']], [undefined, ['Eli Madeup', 'Fran Fictional', 'Gus Stray']]],
  );

  const html = renderToStaticMarkup(<People departments={teamDepartments(team)} />);
  assert.equal((html.match(/class="team-head"/g) ?? []).length, 3, 'One heading per department that has people');
  assert.match(html, /<h4 class="be-h4">Dana Invented<\/h4>/);
  assert.match(html, /<h3 class="be-h4">Eli Madeup<\/h3>/, 'With no department heading above them, names sit one level up');
  assert.equal((html.match(/class="person"/g) ?? []).length, 6);
  assert.equal((html.match(/person-title/g) ?? []).length, 4, 'No job title, no title line');
  assert.match(html, /<span class="be-h2" aria-hidden="true">FF<\/span>/, 'Initials stand in for a missing photo');
  assert.doesNotMatch(html, /person-line|<img|undefined|null/);
});

test('a photo from the API is shown only from an allowed address', () => {
  const card = (paths: string[]) => teamDepartments(withPhoto, {}, paths)[1].people[0];
  assert.equal(card([]).photo, undefined);
  assert.deepEqual(card(['https://api.example/api/public/team/']).photo, { src: photo.url, width: 800, height: 800 });
});

test('a landscape photo is asked for wide enough to fill the upright frame after its sides are cropped', () => {
  const sized = (width: number, height: number) => {
    const wide: Team = { ...team, people: team.people.map((person) => (person.firstName === 'Bea' ? { ...person, photo: { ...photo, width, height } } : person)) };
    return renderToStaticMarkup(<People departments={teamDepartments(wide, {}, ['https://api.example/'])} />).match(/sizes="([^"]*)"/)?.[1];
  };
  assert.equal(sized(1920, 1080), '(max-width: 760px) 174vw, 756px');
  assert.equal(sized(800, 1000), '(max-width: 760px) 78vw, 340px');
});

test('the website adds its own line, portrait and clip by name, and only for people the API sends', () => {
  const extras = {
    'Bea Sample': { line: 'Plans your show.', photo: '/media/team/bea-sample.webp', video: '/media/team/bea-sample.mp4' },
    'Dana Invented': { photo: '/media/team/dana-invented.webp' },
    'Left Lastyear': { line: 'No longer here.', photo: '/media/team/left-lastyear.webp' },
  };
  const departments = teamDepartments(withPhoto, extras, ['https://api.example/']);
  const person = (name: string) => departments.flatMap(({ people }) => people).find((entry) => entry.name === name)!;

  // A clip starts from its own still, so that pair wins over the photo the API sends.
  assert.deepEqual(person('Bea Sample'), {
    id: '00000000-0000-4000-8000-000000000002', name: 'Bea Sample', title: 'Project Manager', line: 'Plans your show.',
    photo: { src: '/media/team/bea-sample.webp', width: 800, height: 1000 }, video: '/media/team/bea-sample.mp4',
  });
  assert.equal(person('Dana Invented').photo?.src, '/media/team/dana-invented.webp');
  assert.equal(person('Dana Invented').video, undefined);

  const html = renderToStaticMarkup(<People departments={departments} />);
  assert.match(html, /<button[^>]*data-video="\/media\/team\/bea-sample\.mp4"[^>]*aria-label="Play video of Bea Sample"/);
  assert.match(html, /<img[^>]*alt="Dana Invented, Warehouse Technician"/);
  assert.doesNotMatch(html, /Lastyear/);
});
