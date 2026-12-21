/* The page copy and how the templates use it: every service and market has its wording, related work follows the
   real tags, and what Blue Elephant has asked to hold back stays off the pages.
   Run:  npx tsx --tsconfig test/tsconfig.json --test test/pages.test.tsx */
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { brand, promises, stats } from '../src/lib/brand';
import { indexCatalogue, parseCatalogue, type Catalogue } from '../src/lib/catalogue';
import CareersPage from '../src/app/careers/page';
import * as content from '../src/content/pages';
import * as sample from '../src/content/sample';
import { previewProjects, projectsForMarket, projectsForService } from '../src/content/projects';
import { DetailTemplate, HomeTemplate } from '../src/templates/pages';

// Every production item, as supplied on 7 December 2026, and the same catalogue with only its Audio category (as the dev API has).
const full: Catalogue = parseCatalogue(JSON.parse(readFileSync(new URL('../src/content/catalogue-fixture.json', import.meta.url), 'utf8')));
const audioOnly: Catalogue = { ...full, categories: full.categories.filter(({ slug }) => slug === 'audio'), items: full.items.filter(({ category }) => category === 'audio') };
const index = indexCatalogue(full);

const placeholder = /\[[A-Za-z][^\]<]{2,}\]/;
const detail = (kind: 'Service' | 'Market', name: string, catalogue = index) =>
  renderToStaticMarkup(<DetailTemplate kind={kind} name={name} image="/media/test.webp" index={catalogue} />);

test('every service and market has its own copy, and each worked example names a real case study', () => {
  for (const [kind, names, details] of [['Service', brand.disciplines, content.serviceDetails], ['Market', brand.sectors, content.marketDetails]] as const) {
    for (const name of names) {
      const entry = details[name];
      assert.ok(entry?.lede && entry.deliver.length > 0 && entry.work.length > 0, `${kind} ${name} has no copy`);
      if (entry.caseStudy) assert.ok(previewProjects.some(({ slug }) => slug === entry.caseStudy), `${name}: unknown case study ${entry.caseStudy}`);
      assert.doesNotMatch(detail(kind, name), placeholder, `${kind} ${name}`);
    }
  }
  for (const name of brand.disciplines) assert.ok(content.serviceCards[name], `${name} has no card line`);
});

test('a renamed market keeps its address', () => {
  assert.equal(sample.markets.find(({ label }) => label === 'Virtual & Hybrid Events')?.href, '/markets/virtual-production');
  assert.equal(new Set(sample.markets.map(({ href }) => href)).size, brand.sectors.length);
});

test('service and market pages show only work that carries their tag, and leave out a block with nothing in it', () => {
  const links = (html: string) => [...html.matchAll(/href="\/work\/([a-z0-9-]+)" class="card/g)].map(([, slug]) => slug);
  const sports = detail('Market', 'Sports');
  assert.deepEqual(links(sports), projectsForMarket('Sports').slice(0, 3).map(({ slug }) => slug));
  assert.ok(projectsForMarket('Walk Through Experiences').some(({ slug }) => slug === 'profound-london'), 'a further market counts');

  const power = detail('Service', 'Power');
  assert.deepEqual(links(power), projectsForService('Power').slice(0, 3).map(({ slug }) => slug));
  assert.match(power, /Case study<\/span> <a [^>]*href="\/work\/dior-sauvage"/);
  assert.doesNotMatch(power, /Kit we use/, 'no power equipment is featured');

  assert.equal(projectsForMarket('Virtual & Hybrid Events').length, 0);
  const virtual = detail('Market', 'Virtual & Hybrid Events');
  assert.doesNotMatch(virtual, /Related productions/);
  assert.match(virtual, /Ways to join and watch[\s\S]*Recording and on-demand viewing/);
});

test('featured equipment links to its catalogue record, and is left out when the catalogue does not hold it', () => {
  const equipment = (html: string) => [...html.matchAll(/class="be-h4 product-name"><a href="([^"]+)"/g)].map(([, href]) => href);
  const home = equipment(renderToStaticMarkup(<HomeTemplate index={index} />));
  assert.equal(home.length, sample.products.length);
  for (const href of home) assert.ok(index.items.has(href.split('/').pop()!), href);
  assert.equal(new Set(home).size, home.length, 'each card has its own record');
  assert.deepEqual(equipment(detail('Service', 'Audio')), home.filter((href) => href.startsWith('/equipment/audio/')));

  const partial = indexCatalogue(audioOnly);
  assert.deepEqual(equipment(renderToStaticMarkup(<HomeTemplate index={partial} />)), home.filter((href) => href.startsWith('/equipment/audio/')));
  assert.doesNotMatch(detail('Service', 'Video', partial), /Kit we use|href="\/equipment\/video\//);
});

test('held content stays off the pages until it is confirmed', () => {
  const home = renderToStaticMarkup(<HomeTemplate index={index} />);
  assert.doesNotMatch(home, placeholder);
  assert.equal(content.testimonials.confirmed, false);
  for (const { who } of content.testimonials.quotes) assert.ok(!home.includes(who.split(',')[0]), who);
  assert.doesNotMatch(home, /What our clients say/);
  assert.equal(stats.length, 0);
  assert.doesNotMatch(home, /class="be-stat"/);
  for (const promise of promises) assert.ok(home.includes(promise), promise);
  assert.doesNotMatch(home, /kit list/i, 'no kit list wording until the kit list works');

  const invitation = content.careers.invitation;
  assert.equal(invitation.confirmed, false);
  const careers = renderToStaticMarkup(<CareersPage />);
  assert.doesNotMatch(careers, placeholder);
  assert.ok(careers.includes(content.careers.sections[0].text[0]));
  assert.ok(!careers.includes(invitation.title));
});
