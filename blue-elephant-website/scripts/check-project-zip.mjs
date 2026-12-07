#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const [archiveArg, slug] = process.argv.slice(2);
if (!archiveArg || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run projects:check-zip -- <archive.zip> <project-slug>');
  process.exit(2);
}

const archivePath = resolve(archiveArg);
if (!existsSync(archivePath)) {
  console.error(`Archive not found: ${archivePath}`);
  process.exit(2);
}

function unzip(args, maxBuffer = 16 * 1024 * 1024) {
  return execFileSync('unzip', args, { encoding: 'utf8', maxBuffer });
}

try {
  unzip(['-tqq', archivePath], 1024 * 1024);
} catch {
  console.error('Archive failed ZIP integrity checks; no project data was read.');
  process.exit(1);
}

const entries = unzip(['-Z1', archivePath]).split(/\r?\n/).filter(Boolean);
const unsafeEntries = entries.filter((entry) => (
  entry.startsWith('/')
  || entry.includes('\\')
  || entry.split('/').includes('..')
));
if (unsafeEntries.length) {
  console.error('Archive contains unsafe paths; no project data was read.');
  for (const entry of unsafeEntries) console.error(`  ${entry}`);
  process.exit(1);
}

const projectFiles = entries.filter((entry) => entry.endsWith(`/${slug}/project.md`));
if (projectFiles.length !== 1) {
  console.error(`Expected one ${slug}/project.md in the archive; found ${projectFiles.length}.`);
  process.exit(1);
}

const projectPath = projectFiles[0];
const projectDirectory = projectPath.slice(0, -'project.md'.length);
const project = unzip(['-p', archivePath, projectPath], 1024 * 1024);
const mediaEntries = entries.filter((entry) => (
  (entry.startsWith(`${projectDirectory}photos/`) || entry.startsWith(`${projectDirectory}video/`))
  && !entry.endsWith('/')
));
const headings = [...project.matchAll(/^## (.+)$/gm)];
const sections = new Map(headings.map((heading, index) => {
  const start = heading.index + heading[0].length;
  const end = headings[index + 1]?.index ?? project.length;
  return [heading[1].trim(), project.slice(start, end).trim()];
}));

function firstParagraph(section) {
  const text = sections.get(section) ?? '';
  return text.split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .find((paragraph) => paragraph && !paragraph.startsWith('|') && !paragraph.startsWith('[')) ?? '';
}

function tableRows(section) {
  return (sections.get(section) ?? '')
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith('|'))
    .slice(2)
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
    .filter((cells) => cells.length > 1 && cells.some(Boolean));
}

function field(label) {
  const line = project.split(/\r?\n/).find((candidate) => candidate.startsWith(`**${label}:**`));
  return line?.slice(`**${label}:**`.length).trim() ?? '';
}

const title = project.match(/^# (.+)$/m)?.[1]?.trim() ?? '[MISSING TITLE]';
const photoRows = tableRows('Photos');
const photoHeader = (sections.get('Photos') ?? '').split(/\r?\n/).find((line) => line.trim().startsWith('|'))
  ?.split('|').slice(1, -1).map((cell) => cell.trim().toLowerCase()) ?? [];
const heroColumn = photoHeader.findIndex((cell) => /^hero\b/.test(cell));
// Filenames may be plain (01-hero.webp) or backticked with a Drive link (`01-hero.jpg` · [original](...)).
const photoFile = (cell = '') => cell.match(/`([^`]+)`/)?.[1] ?? cell.split(/\s+·\s+/)[0].trim();
const heroes = heroColumn < 0 ? [] : photoRows.filter((cells) => /^yes\b/i.test(cells[heroColumn] ?? '')).map((cells) => photoFile(cells[0]));
const hero = heroes[0] ?? '[NOT SELECTED]';
const photosSection = sections.get('Photos') ?? '';
const videoSection = sections.get('Promo video') ?? sections.get('Video') ?? '';
const feedbackSection = sections.get('Feedback') ?? '';
const approvalSection = sections.get('Credits and publication') ?? sections.get('Credits and publication — internal') ?? '';
const blockers = [];

if (!firstParagraph('One-line result')) blockers.push('One-line result is missing or still a placeholder.');
if (!firstParagraph('Brief')) blockers.push('Brief is missing or still a placeholder.');
if (!firstParagraph('Delivered')) blockers.push('Delivered section is missing or still a placeholder.');
if (!photoRows.length) blockers.push('No photo rows are documented.');
if (photoRows.length && !heroes.length) blockers.push('No main photo: mark one photo "Yes" in the Hero column.');
if (heroes.length > 1) blockers.push(`Only one photo can be the main photo; the Hero column says Yes for ${heroes.join(', ')}.`);
if (/\[[^\]]+\]/.test(photosSection)) blockers.push('Photo credits, web-use rights or releases still contain placeholders.');
if (!videoSection || /\[[^\]]+\]/.test(videoSection)) blockers.push('Promo video details are missing or incomplete.');
if (!feedbackSection || /\[[^\]]+\]/.test(feedbackSection)) blockers.push('Feedback or publishing permission details are missing.');
if (/\[[^\]]+\]/.test(approvalSection)) blockers.push('Publication credits, permissions or sign-off still contain placeholders.');
if (/\b(draft|noindex)\b/i.test(project.slice(0, 500))) blockers.push('Project is marked draft/noindex.');

const listedPhotos = photoRows
  .map((cells) => photoFile(cells[0]))
  .filter((filename) => filename && !filename.startsWith('['));
const availableMedia = new Set(mediaEntries.map((entry) => entry.slice(projectDirectory.length)));
const missingPhotos = listedPhotos.filter((filename) => !availableMedia.has(`photos/${filename}`));
if (missingPhotos.length) blockers.push(`Photo files referenced in the brief are missing: ${missingPhotos.join(', ')}.`);

const client = (field('Blue Elephant client') || field('Public client / agency credit'))
  .split(/\s*\.\s*\*\*Client may be named:/)[0]
  .replace(/\s*\([^)]*\)/g, '')
  .trim();
const venue = (field('Venue / city') || field('Venue / city / venue page')).split(' · ')[0].trim();

console.log(`Project ZIP preflight: ${slug}`);
console.log(`Archive: ${archivePath}`);
console.log(`Project document: ${projectPath}`);
console.log(`Title: ${title}`);
console.log(`Client: ${client || '[NOT SPECIFIED]'}`);
console.log(`Venue: ${venue || '[NOT SPECIFIED]'}`);
console.log(`Market / services: ${field('Market') || field('Market / services') || '[NOT SPECIFIED]'}`);
console.log(`Documented photos: ${photoRows.length}; main photo (Hero): ${hero}`);
console.log(`Project-folder media files: ${mediaEntries.length}`);
for (const media of mediaEntries) console.log(`  ${media.slice(projectDirectory.length)}`);
console.log('');
if (blockers.length) {
  console.log('Not ready for publication:');
  for (const blocker of blockers) console.log(`  - ${blocker}`);
} else {
  console.log('Content checks passed. Human review and explicit publication approval are still required.');
}
console.log('\nRead-only check: no files were extracted, copied, changed or published.');
