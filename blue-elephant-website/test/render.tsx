/* Renders the header, a page and the footer to static HTML files in test/out, using the real components
   and the real CSS. A quick visual check that needs only Node, React and tsx (no Next.js install).
   Run:  npx tsx --tsconfig test/tsconfig.json test/render.tsx */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import HomePage from '../src/app/page';
import NotFound from '../src/app/not-found';
import { ComingSoon } from '../src/components/ComingSoon';
import { SiteFooter } from '../src/components/SiteFooter';
import { SiteHeader } from '../src/components/SiteHeader';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = ['src/styles/generated/tokens.css', 'src/styles/core.css', 'src/styles/site.css'].map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
const page = (body: ReactNode) =>
  '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
  css + '</style></head><body>' +
  renderToStaticMarkup(<><SiteHeader /><main id="main">{body}</main><SiteFooter /></>).replaceAll('src="/brand/', 'src="../../public/brand/') + '</body></html>';

mkdirSync(join(root, 'test/out'), { recursive: true });
writeFileSync(join(root, 'test/out/home.html'), page(<HomePage />));
writeFileSync(join(root, 'test/out/coming-soon.html'), page(<ComingSoon title="Equipment hire" />));
writeFileSync(join(root, 'test/out/not-found.html'), page(<NotFound />));
console.log('Rendered test/out/home.html, coming-soon.html, not-found.html');
