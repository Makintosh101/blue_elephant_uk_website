import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { previewProjects, projectCard, type Project } from '../src/content/projects';
import { publishedVenues, venueCard, venueOtherCredits, venues, venueSpaces, type Venue } from '../src/content/venues';
import { ProjectTemplate, VenueTemplate } from '../src/templates/pages';

const render = (overrides: Partial<Project>) =>
  renderToStaticMarkup(<ProjectTemplate project={{ ...previewProjects[0], ...overrides }} />);

test('empty sections and unattributed or placeholder feedback are omitted entirely', () => {
  const html = render({
    photos: [], equipment: [], highlights: [],
    film: { src: '/media/test-film.mp4', poster: '/media/test-poster.webp', title: '[FILM TITLE]', duration: '1:00' },
    feedback: [{ text: 'Quote without a credit', who: ' ' }, { text: '[QUOTE]', who: 'Test client' }],
  });
  assert.doesNotMatch(html, /Client and team feedback|Quote without a credit|Event photos|Event film|<video|Equipment and technical highlights/);
});

test('supplying content brings back only the relevant sections', () => {
  const html = render({
    feedback: [{ text: 'Test quote.', who: 'Test client' }, { text: 'Incomplete quote.', who: '[NAME], [ROLE]' }],
    film: { src: '/media/test-film.mp4', poster: '/media/test-poster.webp', title: 'Test film', duration: '1:00' },
    highlights: [{ title: 'Test highlight', text: 'Test highlight text.' }],
    equipment: [],
  });
  assert.match(html, /Client and team feedback/);
  assert.match(html, /<blockquote[^>]*>Test quote\.<\/blockquote>/);
  assert.match(html, /<figcaption[^>]*>Test client<\/figcaption>/);
  assert.doesNotMatch(html, /Incomplete quote\./);
  assert.match(html, /Event film/);
  const video = html.match(/<video\b[^>]*>/)?.[0] ?? '';
  assert.match(video, /\bcontrols=""/);
  assert.match(video, /preload="none"/);
  assert.match(video, /poster="\/media\/test-poster\.webp"/);
  assert.doesNotMatch(video, /autoplay/i);
  assert.match(html, /<source src="\/media\/test-film\.mp4" type="video\/mp4"/);
  assert.doesNotMatch(html, /<track/, 'No empty captions track until captions are supplied');
  assert.match(html, /Equipment and technical highlights/);
  assert.doesNotMatch(html, /Equipment used/);
});

test('supplied captions are offered as the default track', () => {
  const html = render({
    film: { src: '/media/test-film.mp4', poster: '/media/test-poster.webp', title: 'Test film', duration: '1:00', captions: '/media/test-film.vtt' },
  });
  assert.match(html, /<track kind="captions" src="\/media\/test-film\.vtt" srcLang="en" label="English" default=""/);
});

test('the photo marked main is the card and page-header image; otherwise the first photo is', () => {
  const photo = (src: string, main?: boolean) => ({ src, width: 1800, height: 1200, caption: `Caption for ${src}`, main });
  const chosen = { ...previewProjects[0], photos: [photo('/media/a.webp'), photo('/media/b.webp', true), photo('/media/c.webp')] };
  assert.equal(projectCard(chosen).image, '/media/b.webp');
  const html = renderToStaticMarkup(<ProjectTemplate project={chosen} />);
  assert.match(html, /<img class="hero-bg" src="\/media\/b\.webp"/);
  assert.deepEqual([...html.matchAll(/<figure><a class="project-photo[^"]*" href="([^"]+)"/g)].map(([, src]) => src),
    ['/media/a.webp', '/media/b.webp', '/media/c.webp'], 'Gallery keeps the listed order');

  const unmarked = { ...chosen, photos: [photo('/media/a.webp'), photo('/media/b.webp')] };
  assert.equal(projectCard(unmarked).image, '/media/a.webp');
});

test('every project and credit points at a published venue and at spaces listed for it', () => {
  for (const project of previewProjects.filter(({ venueSlug }) => venueSlug)) {
    const venue = publishedVenues.find(({ slug }) => slug === project.venueSlug);
    assert.ok(venue, `${project.slug}: unknown venue ${project.venueSlug}`);
    for (const id of project.spaces ?? []) assert.ok(venue.spaces?.some((space) => space.id === id), `${project.slug}: unknown space ${id}`);
  }
  for (const venue of venues) {
    for (const credit of venue.credits ?? []) {
      for (const id of credit.spaces ?? []) assert.ok(venue.spaces?.some((space) => space.id === id), `${venue.slug}: unknown space ${id}`);
    }
  }
});

test('venue pages list only spaces with jobs, and loose jobs under the venue', () => {
  const venue: Venue = {
    slug: 'test-venue', name: 'Test Venue', city: 'London',
    spaces: [{ id: 'empty', name: 'Unused Room' }, { id: 'hall', name: 'Test Hall' }],
    credits: [{ title: 'Hall job', spaces: ['hall'] }, { title: 'Loose job' }, { title: '[JOB TITLE]', spaces: ['empty'] }],
  };
  assert.deepEqual(venueSpaces(venue).map(({ space }) => space.id), ['hall']);
  assert.deepEqual(venueOtherCredits(venue).map(({ title }) => title), ['Loose job']);
  assert.equal(venueCard(venue).meta, '2 productions / 1 space');
  const html = renderToStaticMarkup(<VenueTemplate venue={venue} />);
  assert.match(html, /Test Hall[\s\S]*Hall job[\s\S]*Also at this venue[\s\S]*Loose job/);
  assert.doesNotMatch(html, /Unused Room|\[JOB TITLE\]/);
});

test('case studies link their venue, name the space and drop blank facts', () => {
  const html = render({ client: '', audience: '[AUDIENCE]', venue: 'Somerset House, London', venueSlug: 'somerset-house', spaces: ['portico-rooms'] });
  assert.match(html, /<a [^>]*href="\/venues\/somerset-house"[^>]*>Somerset House, London<\/a>/);
  assert.match(html, /<dt class="be-label">Space<\/dt><dd[^>]*>Portico Rooms<\/dd>/);
  assert.doesNotMatch(html, />Client \/ agency<|>Audience<|\[AUDIENCE\]/);

  const unlisted = render({ venue: 'Unlisted Hall, Leeds', venueSlug: 'unlisted-hall', spaces: ['main'] });
  assert.ok(unlisted.includes('Unlisted Hall, Leeds'));
  assert.doesNotMatch(unlisted, /href="\/venues\/unlisted-hall"|>Spaces?</);
});

test('a written article stands in place of the brief and delivered paragraphs; a card leaves out a blank date', () => {
  const article = { byline: 'Written by a test author', intro: ['Test introduction.'], sections: [{ title: 'Test section', text: ['First paragraph.', 'Second paragraph.'] }] };
  const written = render({ article, brief: 'Old brief.', delivered: 'Old delivery.' });
  assert.match(written, /Written by a test author[\s\S]*Test introduction\.[\s\S]*<h2[^>]*>Test section<\/h2><p[^>]*>First paragraph\.<\/p><p[^>]*>Second paragraph\.<\/p>/);
  assert.doesNotMatch(written, /Old brief\.|Old delivery\.|What we delivered/);

  const plain = render({ article: undefined, brief: 'Plain brief.', delivered: 'Plain delivery.' });
  assert.match(plain, /The brief<\/h2><p[^>]*>Plain brief\.[\s\S]*What we delivered<\/h2><p[^>]*>Plain delivery\./);

  assert.equal(projectCard({ ...previewProjects[0], venue: 'Test Hall, Leeds', date: '' }).meta, 'Test Hall, Leeds');
});
