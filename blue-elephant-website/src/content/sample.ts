/* SAMPLE CONTENT for the design sandbox. Replace with real content files in phase 3.
   Anything in [SQUARE BRACKETS] is a placeholder for content Blue Elephant still has to supply.
   No client names, figures or testimonials are invented here. */
import { brand } from '@/lib/brand';
import type { Card, KitGroup, Product, Tile } from '@/components/sections';
import { previewProjects, projectCard } from './projects';

export const slug = (text: string) => text.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const serviceText: Record<string, string> = {
  Audio: 'Speech you can hear in every seat, and music with weight.',
  Video: 'LED walls, projection, cameras and switching.',
  Lighting: 'Stage, architectural and broadcast lighting.',
  Scenic: 'Sets, stages and branded environments, designed and built.',
  Rigging: 'Safe points, truss and motors, planned and certified.',
  Power: 'Distribution and backup sized for the show.',
  Broadcast: 'Streaming and hybrid events with a broadcast look.',
  'Development & Innovation': '[ONE LINE ON DEVELOPMENT & INNOVATION.]',
};
export type TileList = Tile[];
export const services: Tile[] = brand.disciplines.map((label) => ({ label, href: `/services/${slug(label)}`, text: serviceText[label] }));
/* Equipment hire filters until the catalogue API supplies its categories. Development & Innovation is a service, not a hire category. */
export const hireCategories = brand.disciplines.filter((label) => label !== 'Development & Innovation');
export const markets: Tile[] = brand.sectors.map((label) => ({ label, href: `/markets/${slug(label)}` }));

export const media = {
  loop: '/media/be-hero-loop.mp4', poster: '/media/be-hero-poster.jpg',
  party: '/media/event-after-party.jpg', hall: '/media/event-blue-hall.jpg', gala: '/media/event-gala-dinner.jpg', screens: '/media/event-three-screens.jpg',
  /* Real production photography, added December 2026. Blue Elephant has confirmed the right to showcase this client work. */
  billie: '/media/event-billie-eilish.webp',
  liveMusic: '/media/event-live-music.webp',
  audi: '/media/event-audi.webp',
  amy: '/media/event-amy-winehouse.webp',
  cop28: '/media/event-cop28.webp',
  nike: '/media/event-nike.webp',
  dior1: '/media/event-dior-1.webp',
  dior2: '/media/event-dior-2.webp',
  glenlivet: '/media/event-glenlivet.webp',
  xerocon: '/media/event-xerocon.webp',
  monday: '/media/event-monday.webp',
  softcat: '/media/event-softcat.webp',
  boomi: '/media/event-boomi.webp',
  webflow: '/media/event-webflow.webp',
  channel: '/media/event-channel.webp',
  toyota: '/media/event-toyota.webp',
  projectionMapping: '/media/event-projection-mapping.webp',
  profound1: '/media/event-profound-1.webp',
  profound2: '/media/event-profound-2.webp',
  profound3: '/media/event-profound-3.webp',
  profound4: '/media/event-profound-4.webp',
  profound5: '/media/event-profound-5.webp',
  profound6: '/media/event-profound-6.webp',
  camera: '/media/crew-camera.webp',
  audioConsole: '/media/crew-audio-console.webp',
  speakers: '/media/kit-l-acoustics.webp',
};

/* The hero image each service and market page shows, from the photo library above. */
export const serviceImages: Record<string, string> = {
  Audio: media.audioConsole,
  Video: media.projectionMapping,
  Lighting: media.liveMusic,
  Scenic: media.dior2,
  Rigging: media.billie,
  Power: media.xerocon,
  Broadcast: media.camera,
  'Development & Innovation': '/media/projects/cop28/05-rack-front.webp',
};
export const marketImages: Record<string, string> = {
  'Corporate & Conference': media.cop28,
  'Exhibition & Trade Show': media.webflow,
  'Sports': media.audi,
  'Fashion': media.dior1,
  'Brand Activation & Product Launches': media.nike,
  'Live Music': media.liveMusic,
  'Walk Through Experiences': media.amy,
  'Virtual Production': media.projectionMapping,
};

export const projects: Card[] = [
  ...previewProjects.map(projectCard),
  { title: 'Billie Eilish × American Express', href: '/work/example', image: media.billie, label: 'Brand Activation & Product Launches', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.liveMusic, label: 'Live Music', meta: '[VENUE] / [MONTH YEAR]' },
  { title: 'Amy Winehouse', href: '/work/example', image: media.amy, label: 'Walk Through Experiences', meta: '[VENUE] / [MONTH YEAR]' },
  { title: 'Dior Sauvage', href: '/work/example', image: media.dior2, label: 'Fashion', meta: '[VENUE] / [MONTH YEAR]' },
];

export const quotes = [
  { text: '[A short quote from a client about working with Blue Elephant.]', who: '[NAME], [ROLE], [COMPANY]' },
  { text: '[A short quote from a client about working with Blue Elephant.]', who: '[NAME], [ROLE], [COMPANY]' },
  { text: '[A short quote from a client about working with Blue Elephant.]', who: '[NAME], [ROLE], [COMPANY]' },
];

export const products: Product[] = [
  { ref: 'V-001', brand: 'Analog Way', name: 'Aquilon RS2 presentation system rack', image: '/media/rack-aquilon.webp', href: '/equipment/video/aquilon-rs2-rack', isNew: true, specs: [['WEIGHT', '131.16 kg'], ['CASE', 'Flight case']] },
  { ref: 'V-002', brand: 'Barco', name: 'E2 Event Master processing rack', image: '/media/rack-barco-e2.webp', href: '/equipment/video/aquilon-rs2-rack', specs: [['WEIGHT', '129.15 kg'], ['CASE', 'Flight case']] },
  { ref: 'A-001', brand: 'd&b audiotechnik', name: 'D40 & DS10 dual amplifier rack', image: '/media/rack-d40-ds10.webp', href: '/equipment/video/aquilon-rs2-rack', isNew: true, specs: [['WEIGHT', '86.45 kg'], ['CASE', 'Flight case']] },
  { ref: 'V-003', brand: '[BRAND]', name: '[Item name]', image: '/media/rack-barco-e2.webp', href: '/equipment/video/aquilon-rs2-rack', specs: [['WEIGHT', '[N] kg'], ['CASE', '[CASE]']] },
];

export const itemSpecs: [string, string][] = [
  ['Reference', 'V-001'], ['Brand', 'Analog Way'], ['Category', 'Video / Racks & systems'], ['Weight', '131.16 kg'],
  ['Outputs', '[FROM THE API]'], ['Inputs', '[FROM THE API]'], ['Power', '[FROM THE API]'], ['In the case', '[FROM THE API]'],
];

export const kit: KitGroup[] = [
  { name: 'Plenary', rows: [
    { item: 'Aquilon RS2 presentation system rack', qty: 1 },
    { item: 'D40 & DS10 dual amplifier rack', qty: 1, note: 'Radio mics: might need some DPAs, not included at this stage.' },
    { item: '[Item name]', qty: 2 },
  ] },
  { name: 'Breakout room 1', rows: [
    { item: 'E2 Event Master processing rack', qty: 1 },
    { item: '[Item name]', qty: 4 },
  ] },
];

/* The team. One entry per person, grouped by department, in the order they appear on the page.
   Portraits are cut-outs; leave out photo until one is supplied. Optional video clips play on hover or tap.
   Names, titles and one-line descriptions remain placeholders until supplied. */
export const team = [
  { name: 'Leadership', people: [
    { name: 'Will [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Will does for the client.]', photo: '/media/team/will.webp', video: '/media/team/will.mp4' },
    { name: 'Jason [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Jason does for the client.]', photo: '/media/team/jason.webp', video: '/media/team/jason.mp4' },
    { name: 'Gareth [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Gareth does for the client.]', photo: '/media/team/gareth.webp', video: '/media/team/gareth.mp4' },
  ] },
  { name: '[Department]', people: [
    { name: '[First name] [Surname]', title: '[JOB TITLE]', line: '[One sentence on what this person does for the client.]' },
    { name: '[First name] [Surname]', title: '[JOB TITLE]', line: '[One sentence on what this person does for the client.]' },
    { name: '[First name] [Surname]', title: '[JOB TITLE]', line: '[One sentence on what this person does for the client.]' },
    { name: '[First name] [Surname]', title: '[JOB TITLE]', line: '[One sentence on what this person does for the client.]' },
  ] },
];

export const guides: Card[] = [
  { title: '[Guide title]', href: '/guides/example', image: media.screens, label: '[TOPIC]', meta: '[MONTH YEAR]' },
  { title: '[Guide title]', href: '/guides/example', image: media.hall, label: '[TOPIC]', meta: '[MONTH YEAR]' },
  { title: '[Guide title]', href: '/guides/example', image: media.gala, label: '[TOPIC]', meta: '[MONTH YEAR]' },
];
