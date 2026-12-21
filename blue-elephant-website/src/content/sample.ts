/* The lists every page draws on (services, markets, the photo library), plus what is still SAMPLE content:
   the kit list, the sandbox's team and the guides. Page wording is in pages.ts; projects are in projects.ts.
   Anything in [SQUARE BRACKETS] is a placeholder for content Blue Elephant still has to supply.
   No client names, figures or testimonials are invented here. */
import { brand } from '@/lib/brand';
import type { Card, KitGroup, Product, Tile } from '@/components/sections';
import { serviceCards } from './pages';

export const slug = (text: string) => text.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* A market keeps its address when its name changes: Virtual & Hybrid Events was Virtual Production. */
const marketAddress: Record<string, string> = { 'Virtual & Hybrid Events': 'virtual-production' };

export type TileList = Tile[];
export const services: Tile[] = brand.disciplines.map((label) => ({ label, href: `/services/${slug(label)}`, text: serviceCards[label] }));
export const markets: Tile[] = brand.sectors.map((label) => ({ label, href: `/markets/${marketAddress[label] ?? slug(label)}` }));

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
  'Virtual & Hybrid Events': media.projectionMapping,
};

/* The equipment featured on the home page and on its own service's page: Blue Elephant's suggestion for the first
   release (the API has no "featured" field). `category` and `slug` name the item's catalogue record; a card is shown,
   linked to that record, only while the record is in the catalogue (featuredProducts in src/templates/pages.tsx). */
const rack = (file: string) => ({ src: `/media/${file}.webp`, width: 900, height: 1000 });
export type FeaturedProduct = Omit<Product, 'href'> & { service: string; category: string; slug: string };
export const products: FeaturedProduct[] = [
  { ref: 'V-001', service: 'Video', category: 'video', slug: 'analog-way-aquilon-rs2-4k-8k-multi-screen-presentation-system', label: 'Analog Way', name: 'Aquilon RS2 presentation system rack', image: rack('rack-aquilon'), isNew: true, specs: [['WEIGHT', '131.16 kg'], ['CASE', 'Flight case']] },
  { ref: 'V-002', service: 'Video', category: 'video', slug: 'barco-e2-event-master-video-processing-system', label: 'Barco', name: 'E2 Event Master processing rack', image: rack('rack-barco-e2'), specs: [['WEIGHT', '129.15 kg'], ['CASE', 'Flight case']] },
  { ref: 'A-001', service: 'Audio', category: 'audio', slug: 'd-b-audiotechnik-d40-and-ds10-dual-amplifier-rack', label: 'd&b audiotechnik', name: 'D40 & DS10 dual amplifier rack', image: rack('rack-d40-ds10'), isNew: true, specs: [['WEIGHT', '86.45 kg'], ['CASE', 'Flight case']] },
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

/* The team as the design sandbox shows it. The live pages are filled from the App's team API (src/lib/team-api.ts).
   One entry per person, grouped by department, in the order they appear on the page. Without a photo a card shows
   the person's initials; these placeholder names have none. */
export const team = [
  { name: 'Leadership', people: [
    { name: 'Will [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Will does for the client.]' },
    { name: 'Jason [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Jason does for the client.]' },
    { name: 'Gareth [Surname]', title: '[JOB TITLE]', line: '[One sentence on what Gareth does for the client.]' },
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
