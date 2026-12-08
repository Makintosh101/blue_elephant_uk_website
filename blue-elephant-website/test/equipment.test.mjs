/* The catalogue pages on a running site: links, metadata, the sitemap and the permanent redirects.
   Addresses are read from the pages themselves, so this passes against the supplied file and against a live API.
   Run against the local server on port 3000:  node --test test/equipment.test.mjs */
import assert from 'node:assert/strict';
import test from 'node:test';

const base = 'http://localhost:3000';
const get = (path) => fetch(`${base}${path}`, { redirect: 'manual' });
const links = (html, pattern) => [...new Set([...html.matchAll(pattern)].map(([, href]) => href))];

/* Where a permanent redirect points. */
function redirectTarget(response) {
  assert.equal(response.status, 308);
  return new URL(response.headers.get('location'), base).pathname;
}

async function firstAddresses() {
  const index = await (await get('/equipment')).text();
  const categories = links(index, /href="(\/equipment\/(?!kit-list|ex-hire)[a-z0-9-]+)"/g);
  assert.ok(categories.length > 0, '/equipment links the categories');
  const category = await (await get(categories[0])).text();
  const items = links(category, new RegExp(`href="(${categories[0]}/[a-z0-9-]+)"`, 'g'));
  assert.ok(items.length > 0, 'a category links its items');
  return { categories, category, items };
}

test('/equipment leads to a category and on to an item, each with its own metadata', async () => {
  const { categories, category, items } = await firstAddresses();
  assert.equal((category.match(/<h1\b/g) ?? []).length, 1);
  assert.match(category, new RegExp(`rel="canonical" href="[^"]*${categories[0]}"`));

  const response = await get(items[0]);
  assert.equal(response.status, 200);
  const item = await response.text();
  assert.equal((item.match(/<h1\b/g) ?? []).length, 1);
  assert.match(item, new RegExp(`rel="canonical" href="[^"]*${items[0]}"`));
  assert.match(item, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"Product"/);
  assert.doesNotMatch(item, /"offers"|bei_[A-Za-z0-9]/, 'No prices and no API key in the page');

  const sitemap = await (await get('/sitemap.xml')).text();
  assert.ok(sitemap.includes(`${categories[0]}</loc>`), 'Category pages join the sitemap');
  assert.ok(!sitemap.includes('/equipment/kit-list'));
});

test('retired and misplaced item addresses redirect permanently; unknown categories are not found', async () => {
  const { categories, items } = await firstAddresses();
  const slug = items[0].split('/').pop();

  assert.equal(redirectTarget(await get(`${categories[0]}/no-such-item-any-more`)), categories[0]);
  // The dev catalogue holds a single category, so there may be no second one to misplace an item under.
  if (categories[1]) assert.equal(redirectTarget(await get(`${categories[1]}/${slug}`)), items[0]);

  assert.equal((await get('/equipment/no-such-category')).status, 404);
  assert.equal((await get('/equipment/no-such-category/no-such-item')).status, 404);
});
