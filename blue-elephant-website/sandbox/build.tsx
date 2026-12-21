/* Design sandbox. Renders every page template into ONE clickable page (sandbox/out/index.html) so the design
   can be reviewed on a laptop and a phone before production. It uses the real components, templates and CSS;
   only the links (which switch views instead of loading pages) and the sample content differ from the live site.
   Run:  npx tsx --tsconfig sandbox/tsconfig.json sandbox/build.tsx */
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { MobileBar } from '../src/components/MobileBar';
import { SiteFooter } from '../src/components/SiteFooter';
import { SiteHeader } from '../src/components/SiteHeader';
import fixture from '../src/content/catalogue-fixture.json';
import * as sample from '../src/content/sample';
import { indexCatalogue, parseCatalogue, withoutImages, withoutPrices } from '../src/lib/catalogue';
import * as T from '../src/templates/pages';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f: string) => readFileSync(join(root, f), 'utf8');

// The catalogue views use the file Blue Elephant supplied, without pictures: its image addresses are not live.
const catalogue = indexCatalogue(withoutPrices(withoutImages(parseCatalogue(fixture))).catalogue);
const [category] = catalogue.catalogue.categories;
const item = catalogue.items.get('l-acoustics-syva-system-white') ?? catalogue.catalogue.items[0];

const views: [id: string, name: string, node: ReactNode][] = [
  ['home', 'Home', <T.HomeTemplate index={catalogue} />],
  ['services', 'Services', <T.IndexTemplate label="SHEET 01 / SERVICES" title="Services" lede="[One sentence on the full range, from a single microphone to a full production.]" tiles={sample.services} />],
  ['service', 'Service: Video (example)', <T.DetailTemplate kind="Service" name="Video" image={sample.media.screens} index={catalogue} />],
  ['markets', 'Markets', <T.IndexTemplate label="SHEET 01 / MARKETS" title="Markets" lede="[One sentence on the kinds of events and clients Blue Elephant works with.]" tiles={sample.markets} />],
  ['market', 'Market: Corporate & Conference (example)', <T.DetailTemplate kind="Market" name="Corporate & Conference" image={sample.media.hall} />],
  ['work', 'Work', <T.WorkTemplate />],
  ['project', 'Project (example)', <T.ProjectTemplate />],
  ['venues', 'Venues', <T.VenuesTemplate />],
  ['venue', 'Venue (example)', <T.VenueTemplate />],
  ['equipment', 'Equipment hire', <T.EquipmentTemplate index={catalogue} />],
  ['category', `Equipment category: ${category.name}`, <T.CategoryTemplate index={catalogue} category={category} />],
  ['item', 'Equipment item (example)', <T.ItemTemplate index={catalogue} item={item} />],
  ['kit-list', 'Kit list and quote request', <T.KitListTemplate />],
  ['about', 'About', <T.AboutTemplate departments={sample.team} />],
  ['team', 'About: Team', <T.TeamTemplate departments={sample.team} />],
  ['values', "About: What's important to us", <T.ValuesTemplate />],
  ['guides', 'Guides', <T.GuidesTemplate />],
  ['guide', 'Guide article (example)', <T.GuideTemplate />],
  ['contact', 'Contact', <T.ContactTemplate />],
  ['simple-page', 'Simple page: Privacy (example)', <T.SimpleTemplate title="Privacy" />],
];

const relative = (html: string) => html.replaceAll('"/media/', '"media/').replaceAll('"/brand/', '"brand/');
const body = relative(renderToStaticMarkup(
  <>
    <SiteHeader />
    <main id="main">{views.map(([id, name, node]) => <div key={id} className="view" data-view={id} data-name={name} hidden={id !== 'home'}>{node}</div>)}</main>
    <SiteFooter />
    <MobileBar />
    <div className="sandbox-bar">
      <div className="wrap">
        <span className="be-data">DESIGN SANDBOX</span>
        <span className="sandbox-note">Sample content. Text in [square brackets] is still to be written.</span>
        <span className="be-data" id="sandbox-mode" />
        <label className="be-data" htmlFor="sandbox-jump">Page</label>
        <select id="sandbox-jump" className="be-field">{views.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
      </div>
    </div>
  </>,
));

// The intro script is the same file the live site uses, turned into plain browser JavaScript.
const introJs = ts.transpileModule(read('src/lib/heroIntro.ts'), { compilerOptions: { target: ts.ScriptTarget.ES2019, module: ts.ModuleKind.None } }).outputText
  .replace(/^"use strict";\n?/, '').replace(/^Object\.defineProperty\(exports.*\n/m, '').replace(/^exports\.\w+ = .*\n/gm, '').replace(/^function initHeroIntro/m, 'function initHeroIntro');

const css = ['src/styles/generated/tokens.css', 'src/styles/core.css', 'src/styles/site.css', 'sandbox/sandbox.css'].map(read).join('\n');
const page = `<title>Blue Elephant Website Sandbox</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
${css}
</style>
${body}
<script>
${introJs}
${read('sandbox/sandbox.js')}
</script>
`;
mkdirSync(join(root, 'sandbox/out'), { recursive: true });
writeFileSync(join(root, 'sandbox/out/index.html'), page);
cpSync(join(root, 'public/media'), join(root, 'sandbox/out/media'), { recursive: true });
cpSync(join(root, 'public/brand'), join(root, 'sandbox/out/brand'), { recursive: true });
console.log(`Sandbox built: ${views.length} views, ${Math.round(page.length / 1024)} KB -> sandbox/out/index.html`);
