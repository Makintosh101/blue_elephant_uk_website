/* SAMPLE CONTENT for the design sandbox. Replace with real content files in phase 3.
   Anything in [SQUARE BRACKETS] is a placeholder for content Blue Elephant still has to supply.
   No client names, figures or testimonials are invented here. */
import { brand } from '@/lib/brand';
import type { Card, KitGroup, Product, Tile } from '@/components/sections';

export const slug = (text: string) => text.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const serviceText: Record<string, string> = {
  Audio: 'Speech you can hear in every seat, and music with weight.',
  Video: 'LED walls, projection, cameras and switching.',
  Lighting: 'Stage, architectural and broadcast lighting.',
  Scenic: 'Sets, stages and branded environments, designed and built.',
  Rigging: 'Safe points, truss and motors, planned and certified.',
  Power: 'Distribution and backup sized for the show.',
  Broadcast: 'Streaming and hybrid events with a broadcast look.',
};
export type TileList = Tile[];
export const services: Tile[] = brand.disciplines.map((label) => ({ label, href: `/services/${slug(label)}`, text: serviceText[label] }));
export const markets: Tile[] = brand.sectors.map((label) => ({ label, href: `/markets/${slug(label)}` }));

export const media = {
  loop: '/media/be-hero-loop.mp4', poster: '/media/be-hero-poster.jpg',
  party: '/media/event-after-party.jpg', hall: '/media/event-blue-hall.jpg', gala: '/media/event-gala-dinner.jpg', screens: '/media/event-three-screens.jpg',
};

export const projects: Card[] = [
  { title: '[Project name]', href: '/work/example', image: media.hall, label: 'Corporate & Conference', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.gala, label: 'Brand Activation & Product Launches', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.screens, label: 'Corporate & Conference', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.party, label: 'Live Music', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.poster, label: 'Exhibition & Trade Show', meta: '[VENUE] / [MONTH YEAR]' },
  { title: '[Project name]', href: '/work/example', image: media.hall, label: 'Sports', meta: '[VENUE] / [MONTH YEAR]' },
];

export const venues: Card[] = [
  { title: '[Venue name]', href: '/venues/example', image: media.gala, label: '[CITY]', meta: '[N] ROOMS / UP TO [N] GUESTS' },
  { title: '[Venue name]', href: '/venues/example', image: media.screens, label: '[CITY]', meta: '[N] ROOMS / UP TO [N] GUESTS' },
  { title: '[Venue name]', href: '/venues/example', image: media.hall, label: '[CITY]', meta: '[N] ROOMS / UP TO [N] GUESTS' },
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

export const team = [
  { name: '[Name]', role: '[ROLE]' }, { name: '[Name]', role: '[ROLE]' }, { name: '[Name]', role: '[ROLE]' }, { name: '[Name]', role: '[ROLE]' },
];

export const guides: Card[] = [
  { title: '[Guide title]', href: '/guides/example', image: media.screens, label: '[TOPIC]', meta: '[MONTH YEAR]' },
  { title: '[Guide title]', href: '/guides/example', image: media.hall, label: '[TOPIC]', meta: '[MONTH YEAR]' },
  { title: '[Guide title]', href: '/guides/example', image: media.gala, label: '[TOPIC]', meta: '[MONTH YEAR]' },
];
