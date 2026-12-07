import assert from 'node:assert/strict';
import test from 'node:test';

const base = 'http://localhost:3000';
const cases = [
  { slug: 'profound-london', title: 'Profound London', venue: 'Magazine London', detail: '528 panels', other: 'cop28', film: false },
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
