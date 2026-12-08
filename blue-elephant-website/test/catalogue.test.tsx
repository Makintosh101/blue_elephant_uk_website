/* The catalogue rules and templates, checked against the nine-item sample Blue Elephant supplied
   (test/fixtures/catalogue-sample.json): no description, no pictures, nothing but a name, a long description,
   an item directly on its category, a group three levels deep, and one invented former address.
   Run:  npx tsx --tsconfig test/tsconfig.json --test test/catalogue.test.tsx */
import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueSitemap, categorySections, indexCatalogue, parseCatalogue, resolveCategory, resolveItem, withoutPrices } from '../src/lib/catalogue';
import { CategoryTemplate, ItemTemplate } from '../src/templates/pages';
import sample from './fixtures/catalogue-sample.json';

const catalogue = parseCatalogue(sample);
const index = indexCatalogue(catalogue);
const item = (slug: string) => index.items.get(slug)!;
const amp = 'd-b-audiotechnik-d40-and-ds10-dual-amplifier-rack';
const syva = 'l-acoustics-syva-system-white';

test('a response with no items, or without the catalogue lists, is rejected rather than published', () => {
  assert.throws(() => parseCatalogue({ data: { ...sample.data, items: [] } }), /no items/);
  assert.throws(() => parseCatalogue({ title: 'Unauthorized', status: 401 }), /missing/);
});

test('item addresses: current, former, wrong category, retired and unknown', () => {
  assert.deepEqual(resolveItem(index, 'audio', amp), { item: item(amp) });
  assert.deepEqual(resolveItem(index, 'audio', 'd-b-audiotechnik-d40-ds10-dual-amplifier-rack'), { redirect: `/equipment/audio/${amp}` });
  assert.deepEqual(resolveItem(index, 'sfx', amp), { redirect: `/equipment/audio/${amp}` });
  assert.deepEqual(resolveItem(index, 'audio', 'no-longer-hired'), { redirect: '/equipment/audio' });
  assert.equal(resolveItem(index, 'not-a-category', 'no-longer-hired'), undefined);
  assert.equal(resolveCategory(index, 'not-a-category'), undefined);
});

test('a renamed category redirects its page and every address under it', () => {
  const renamed = indexCatalogue({ ...catalogue, categories: catalogue.categories.map((category) => (category.slug === 'audio' ? { ...category, previousSlugs: ['sound'] } : category)) });
  assert.deepEqual(resolveCategory(renamed, 'sound'), { redirect: '/equipment/audio' });
  assert.deepEqual(resolveItem(renamed, 'sound', syva), { redirect: `/equipment/audio/${syva}` });
  assert.deepEqual(resolveItem(renamed, 'sound', 'no-longer-hired'), { redirect: '/equipment/audio' });
});

test('the sitemap lists categories that hold items, and only items with a real description', () => {
  assert.deepEqual(catalogueSitemap(index), [
    { path: '/equipment/audio', lastModified: '2026-12-07T21:20:07Z' },
    { path: '/equipment/sfx', lastModified: '2026-12-07T21:20:07Z' },
    { path: `/equipment/audio/${syva}`, lastModified: item(syva).updatedAt },
  ]);
});

test('text that carries a price is withheld and reported', () => {
  const priced = { ...item(syva), summary: 'Chassis: 1U Nano £1042.72', description: 'Chassis: 1U Nano £1042.72\nCPU: Intel i3' };
  const { catalogue: safe, withheld } = withoutPrices({ ...catalogue, items: [priced, item(amp)] });
  assert.deepEqual(withheld, [syva]);
  assert.deepEqual([safe.items[0].summary, safe.items[0].description], [null, null]);
  assert.equal(safe.items[1], item(amp));
});

test('a category page puts items under the catalogue groups, however deep, and keeps ungrouped items', () => {
  const microphones = categorySections(index, 'audio').sections.find(({ group }) => group.slug === 'microphones-and-accessories')!;
  assert.deepEqual(
    microphones.nested.map(({ group, within }) => [group.slug, within.map(({ slug }) => slug)]),
    [['lectern-microphones', []], ['wireless-instrument-microphone-clips', ['wireless-instrument-microphones']]],
  );
  assert.equal(microphones.count, 2);
  assert.deepEqual(categorySections(index, 'sfx'), { ungrouped: [item('chauvet-amhaze-eco-haze-machine-with-2-fans')], sections: [] });

  const html = renderToStaticMarkup(<CategoryTemplate index={index} category={index.categories.get('audio')!} />);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.match(html, /<span class="be-label">Wireless Instrument Microphones<\/span><h3[^>]*>Wireless Instrument Microphone Clips<\/h3>/);
  assert.match(html, /<h4[^>]*><a href="\/equipment\/audio\/dpa-bc4099-clip-for-bass">/);
  assert.match(html, /<a class="chip be-data" href="#microphones-and-accessories">/);
});

test('an item page shows only what the catalogue holds', () => {
  const bare = renderToStaticMarkup(<ItemTemplate index={index} item={item('sennheiser-spectera-skm-com')} />);
  assert.doesNotMatch(bare, /<img|<table|item-text|\[[A-Z]/);
  assert.match(bare, /Wireless Microphone Components/);

  const full = renderToStaticMarkup(<ItemTemplate index={index} item={item(amp)} />);
  const pictures = [...full.matchAll(/<img[^>]*>/g)].map(([tag]) => tag);
  assert.equal(pictures.length, 2);
  for (const tag of pictures) assert.match(tag, /\bwidth="\d+"[^>]*\bheight="\d+"/);
  assert.match(pictures[0], /alt="d&amp;b audiotechnik - D40 &amp; DS10 Dual Amplifier Rack"/);
  assert.match(full, /<th scope="row">Weight<\/th><td class="be-data">86\.45 kg<\/td>/);
  assert.match(full, /href="\/equipment\/audio#amplifiers"/);

  const long = renderToStaticMarkup(<ItemTemplate index={index} item={item(syva)} />);
  assert.equal((long.match(/class="be-body item-text"/g) ?? []).length, 5, 'One paragraph per blank-line break in the description');
});
