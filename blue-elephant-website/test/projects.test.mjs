import assert from 'node:assert/strict';
import test from 'node:test';

const base = 'http://localhost:3000';
const cases = [
  { slug: 'profound-london', title: 'Zero Click London', venue: 'Magazine London', detail: '528 panels', other: 'cop28', film: false },
  { slug: 'cop28', title: 'COP28', venue: 'Dubai Exhibition Centre', detail: 'Up to 400 streams', other: 'profound-london', film: true },
];

for (const project of cases) {
  test(`${project.slug} renders its content, selected photos and draft metadata`, async () => {
    const response = await fetch(`${base}/work/${project.slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.doesNotMatch(html, /Draft preview\. Content, photo credits and media permissions are awaiting final sign-off\./);
    assert.match(html, new RegExp(`<h1[^>]*>[^<]*${project.title}`));
    assert.ok(html.includes(project.venue));
    assert.ok(html.includes(project.detail));
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.match(html, new RegExp(`rel="canonical" href="[^"]*/work/${project.slug}"`));
    assert.ok(html.includes(`href="/work/${project.other}"`));
    assert.ok(!html.includes(`href="/work/${project.slug}"`), 'Related projects must not link to the current page');
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.doesNotMatch(html, /drive\.google\.com|docs\.google\.com|BE-J-03440|Internal verification/);
    assert.doesNotMatch(html, /\[APPROVED CLIENT OR TEAM FEEDBACK TO BE SUPPLIED\.\]|\[PROMO (?:VIDEO TO BE SUPPLIED|FILM SUPPLIED)/);

    const images = [...html.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)]
      .filter(([, src]) => src.startsWith(`/media/projects/${project.slug}/`));
    assert.equal(images.length, 7, 'One hero plus six gallery photos');
    for (const [imageTag, src] of images) {
      assert.match(imageTag, /\bwidth="\d+"/);
      assert.match(imageTag, /\bheight="\d+"/);
      const image = await fetch(`${base}${src}`);
      assert.equal(image.status, 200, src);
      assert.match(image.headers.get('content-type'), /image\/webp/);
      await image.arrayBuffer();
    }

    const video = html.match(/<video\b[^>]*>/)?.[0];
    assert.equal(!!video, project.film, project.film ? 'Film supplied' : 'No film section without a film');
    if (video) {
      const poster = video.match(/poster="([^"]+)"/)?.[1];
      const source = html.match(/<source src="([^"]+)" type="video\/mp4"/)?.[1];
      assert.ok(poster?.startsWith(`/media/projects/${project.slug}/`));
      assert.ok(source?.startsWith(`/media/projects/${project.slug}/`));
      const posterImage = await fetch(`${base}${poster}`);
      assert.match(posterImage.headers.get('content-type'), /image\/webp/);
      await posterImage.arrayBuffer();
      // Browsers (Safari especially) stream video with byte-range requests.
      const range = await fetch(`${base}${source}`, { headers: { Range: 'bytes=0-1023' } });
      assert.equal(range.status, 206);
      assert.match(range.headers.get('content-type'), /video\/mp4/);
      assert.equal((await range.arrayBuffer()).byteLength, 1024);
    }
  });
}

test('work links resolve; unknown projects 404; drafts stay out of the sitemap', async () => {
  const [work, example, missing, sitemap] = await Promise.all([
    fetch(`${base}/work`),
    fetch(`${base}/work/example`),
    fetch(`${base}/work/unknown-project`),
    fetch(`${base}/sitemap.xml`),
  ]);
  assert.equal(work.status, 200);
  const html = await work.text();
  for (const { slug } of cases) assert.ok(html.includes(`href="/work/${slug}"`));
  assert.equal(example.status, 200);
  assert.equal(missing.status, 404);
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  for (const { slug } of cases) assert.ok(!xml.includes(`/work/${slug}`));
});

const venuePages = [
  { slug: 'somerset-house', spaces: ['Portico Rooms', 'Edmond J. Safra Fountain Court', 'Embankment Galleries'], hidden: 'River Terrace', work: ['dior-sauvage'] },
  { slug: 'copper-box-arena', spaces: ['Main arena'], work: ['davis-cup', 'zuffa-boxing-london', 'first-tech-challenge-uk', 'uts-london'] },
  { slug: 'olympia-london', spaces: ['Grand Hall'], work: ['xerocon'] },
  { slug: 'excel-london', spaces: [], work: ['monday-com'] },
];

for (const venue of venuePages) {
  test(`/venues/${venue.slug} lists its spaces and links both ways with its productions`, async () => {
    const response = await fetch(`${base}/venues/${venue.slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.match(html, new RegExp(`rel="canonical" href="[^"]*/venues/${venue.slug}"`));
    for (const space of venue.spaces) assert.ok(html.includes(`>${space}</h3>`), space);
    if (venue.hidden) assert.ok(!html.includes(venue.hidden), `${venue.hidden} has no job yet`);
    assert.doesNotMatch(html, /drive\.google\.com|docs\.google\.com|\[[A-Z][A-Z ,./]+\]/);
    for (const slug of venue.work) {
      assert.ok(html.includes(`href="/work/${slug}"`), slug);
      const project = await (await fetch(`${base}/work/${slug}`)).text();
      assert.ok(project.includes(`href="/venues/${venue.slug}"`), `${slug} links back to its venue`);
    }
    for (const [, src] of html.matchAll(/<img[^>]+src="(\/media\/(?:venues|projects)\/[^"]+)"/g)) {
      const image = await fetch(`${base}${src}`);
      assert.equal(image.status, 200, src);
      await image.arrayBuffer();
    }
  });
}

test('venue index links each venue; unknown venues 404; venue pages stay out of the sitemap', async () => {
  const [index, example, missing, sitemap] = await Promise.all([
    fetch(`${base}/venues`),
    fetch(`${base}/venues/example`),
    fetch(`${base}/venues/unknown-venue`),
    fetch(`${base}/sitemap.xml`),
  ]);
  assert.equal(index.status, 200);
  const html = await index.text();
  for (const { slug } of venuePages) assert.ok(html.includes(`href="/venues/${slug}"`), slug);
  assert.ok(html.indexOf('/venues/somerset-house') < html.indexOf('/venues/olympia-london'), 'Venue partners come first');
  assert.equal(example.status, 200);
  assert.equal(missing.status, 404);
  const xml = await sitemap.text();
  for (const { slug } of venuePages) assert.ok(!xml.includes(`/venues/${slug}`));
});
