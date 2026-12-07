import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { previewProjects, projectCard, type Project } from '../src/content/projects';
import { ProjectTemplate } from '../src/templates/pages';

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
