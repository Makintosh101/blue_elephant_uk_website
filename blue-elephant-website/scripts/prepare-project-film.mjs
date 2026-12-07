#!/usr/bin/env node
// Encodes a project's master film into the files the case-study page plays:
// public/media/projects/<slug>/film.mp4 (H.264/AAC, streams before fully downloaded)
// and film-poster.webp (one frame, 1600 x 900). Needs ffmpeg and ffprobe installed.
//
//   npm run projects:film -- <master video> <project-slug> [poster time in seconds]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [source, slug, posterAt = '0'] = process.argv.slice(2);
const fail = (message) => { console.error(message); process.exit(1); };

if (!source || !slug) fail('Usage: npm run projects:film -- <master video> <project-slug> [poster time in seconds]');
if (!existsSync(source)) fail(`Video not found: ${source}`);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`Use the project's lowercase slug, for example cop28: ${slug}`);
if (!/^\d+(?:\.\d+)?$/.test(posterAt)) fail(`Poster time must be in seconds, for example 40: ${posterAt}`);

const run = (command, args) => {
  const result = spawnSync(command, args, { encoding: 'utf8' });
  if (result.error?.code === 'ENOENT') fail(`${command} is not installed. Install ffmpeg, then run this again.`);
  if (result.status !== 0) fail(`${command} failed:\n${result.stderr}`);
  return result.stdout;
};

const duration = Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', source]));
if (!(duration > 0)) fail(`Could not read the running time of ${source}`);
if (Number(posterAt) >= duration) fail(`Poster time ${posterAt}s is beyond the end of the film (${duration.toFixed(2)}s).`);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'public', 'media', 'projects', slug);
mkdirSync(folder, { recursive: true });
const film = path.join(folder, 'film.mp4');
const poster = path.join(folder, 'film-poster.webp');

console.log(`Encoding ${path.basename(source)} for /work/${slug} ...`);
run('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y', '-i', source,
  '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1',
  '-vf', "scale=w='min(1920,iw)':h='min(1080,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-maxrate', '6M', '-bufsize', '12M',
  '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '160k', '-ac', '2',
  '-movflags', '+faststart', film,
]);
run('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y', '-ss', posterAt, '-i', source, '-frames:v', '1',
  '-vf', 'scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900',
  '-c:v', 'libwebp', '-quality', '78', poster,
]);

const seconds = Math.round(duration);
const runningTime = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const megabytes = (file) => `${(statSync(file).size / 1024 / 1024).toFixed(1)} MB`;
console.log(`Film:   /media/projects/${slug}/film.mp4 (${megabytes(film)})`);
console.log(`Poster: /media/projects/${slug}/film-poster.webp (${megabytes(poster)})`);
console.log(`\nAdd to the project in src/content/projects.ts:\n
    film: {
      src: '/media/projects/${slug}/film.mp4',
      poster: '/media/projects/${slug}/film-poster.webp',
      title: '[FILM TITLE]',
      duration: '${runningTime}',
    },`);
