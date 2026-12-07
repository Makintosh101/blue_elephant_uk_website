import type { Card } from '@/components/sections';
import { hasProjectText, previewProjects, projectMainPhoto, type Project, type ProjectPhoto } from './projects';

// A named room or area at the venue, as recorded in the Drive venue and room register.
export type VenueSpace = { id: string; name: string };

// A job at the venue that has no case-study page of its own. It appears under the spaces it used.
export type VenueCredit = {
  title: string;
  date?: string;
  spaces?: string[];
  text?: string;
  credits?: string;
  photos?: ProjectPhoto[];
};

export type Venue = {
  slug: string;
  name: string;
  city: string;
  location?: string;
  // The venue's own designation for Blue Elephant. Use it only once the appointment and its scope are confirmed.
  relationship?: { title: string; text?: string; source?: { label: string; href: string } };
  intro?: string;
  about?: { title: string; text: string }[];
  spaces?: VenueSpace[];
  credits?: VenueCredit[];
};

// Curated from the Drive venue-room-register.md. Case studies link here through `venueSlug` and `spaces` in
// projects.ts, so a venue's production list is never maintained by hand. A venue or space with no job is not shown.
export const venues: Venue[] = [
  {
    slug: 'somerset-house',
    name: 'Somerset House',
    city: 'London',
    relationship: {
      title: 'Accredited supplier',
      text: 'Somerset House lists Blue Elephant under Event Production in its 2026 accredited suppliers directory.',
      source: { label: 'Somerset House accredited suppliers, 2026 (PDF)', href: 'https://media.somersethouse.org.uk/documents/Venue_Hire_Accredited_Suppliers_at_Somerset_House_2026.pdf#page=6' },
    },
    intro: 'Blue Elephant has delivered events and exhibitions across Somerset House, from Listen Up! in the Portico Rooms to the London Design Biennale, where we were the main AV contractor across the exhibition spaces.',
    spaces: [
      { id: 'portico-rooms', name: 'Portico Rooms' },
      { id: 'river-terrace', name: 'River Terrace' },
      { id: 'fountain-court', name: 'Edmond J. Safra Fountain Court' },
      { id: 'embankment-galleries', name: 'Embankment Galleries' },
    ],
    credits: [
      { title: 'Listen Up!', spaces: ['portico-rooms'] },
      {
        title: 'Dior Sauvage',
        spaces: ['fountain-court'],
        photos: [
          { src: '/media/venues/somerset-house/01-dior-sauvage-pavilion-day.webp', width: 1800, height: 1200, caption: 'The black Dior Sauvage pavilion in the Edmond J. Safra Fountain Court, seen from above in daylight.', main: true },
          { src: '/media/venues/somerset-house/02-dior-sauvage-pavilion-dusk.webp', width: 1800, height: 858, caption: 'The Dior Sauvage pavilion entrance at dusk, with a lit walkway leading up to the doors.' },
        ],
      },
      {
        title: 'London Design Biennale',
        spaces: ['fountain-court'],
        text: 'Main AV contractor across the Biennale’s exhibition spaces.',
        photos: [
          { src: '/media/venues/somerset-house/03-forest-for-change.webp', width: 1600, height: 1080, caption: 'Forest for Change, a London Design Biennale installation, fills the Edmond J. Safra Fountain Court with trees.' },
          { src: '/media/venues/somerset-house/04-malta-pavilion-2023.webp', width: 1280, height: 846, caption: 'Rows of red and purple fabric panels on timber frames in the courtyard for the Malta pavilion, London Design Biennale 2023.' },
        ],
      },
      {
        title: 'London Design Biennale 2025, Hong Kong pavilion — Human-Centred Design: Visuospace',
        spaces: ['embankment-galleries'],
        text: 'Blue Elephant delivered the scenic, projection and audio build. For the Hong Kong pavilion, we built a room within the Embankment Galleries to give the projected images clean, continuous surfaces. A high-gloss mirrored floor reflected the mapped walls around visitors, while a 6.1 soundscape surrounded them with audio.',
        credits: 'Presented by Hong Kong. Curator and project manager: Hee Sun (Sunny) Choi. Designers: Hee Sun (Sunny) Choi and Ka Ho (Kyle) Yu.',
        photos: [
          { src: '/media/venues/somerset-house/05-hong-kong-pavilion-cityscape.webp', width: 1800, height: 1200, caption: 'Two visitors stand between walls of projected red cityscape, reflected across the mirrored floor.' },
          { src: '/media/venues/somerset-house/06-hong-kong-pavilion-particles.webp', width: 1800, height: 1012, caption: 'A visitor in silhouette between walls of projected orange and blue particles.' },
          { src: '/media/venues/somerset-house/07-hong-kong-pavilion-visitors.webp', width: 1536, height: 2048, caption: 'Two visitors reach towards each other in the red light of the projections.' },
          { src: '/media/venues/somerset-house/08-hong-kong-pavilion-spiral.webp', width: 1536, height: 2048, caption: 'A visitor stands in front of a wall projected with a red spiral.' },
        ],
      },
    ],
  },
  {
    slug: 'copper-box-arena',
    name: 'Copper Box Arena',
    city: 'London',
    location: 'Queen Elizabeth Olympic Park, Stratford, London',
    relationship: { title: 'House AV company and recommended supplier' },
    intro: 'Blue Elephant is the house AV company and a recommended supplier at Copper Box Arena in Stratford, on Queen Elizabeth Olympic Park.',
    about: [{
      title: 'The house system',
      text: 'Every venue hire includes a permanent audio, video and lighting system. Eighty high-output sports fixtures around the perimeter are designed to deliver an even 1,500 lux across the arena floor. A d&b audiotechnik PA covers the seating bowl, and a centrally flown, four-sided LED display gives spectators on all sides a view of the screen.',
    }],
    spaces: [{ id: 'main-arena', name: 'Main arena' }],
    credits: [{ title: 'Davis Cup — Great Britain v Ecuador', date: '19–20 September 2026' }],
  },
  {
    slug: 'magazine-london',
    name: 'Magazine London',
    city: 'London',
    spaces: [{ id: 'space-2', name: 'Space 2' }],
  },
  { slug: 'olympia-london', name: 'Olympia London', city: 'London', spaces: [{ id: 'grand-hall', name: 'Grand Hall' }] },
  { slug: 'excel-london', name: 'ExCeL London', city: 'London' },
  { slug: 'dubai-exhibition-centre', name: 'Dubai Exhibition Centre', city: 'Dubai', location: 'Expo City Dubai, United Arab Emirates' },
];

export function venueProjects(venue: Venue): Project[] {
  return previewProjects.filter((project) => project.venueSlug === venue.slug);
}

export function venueCredits(venue: Venue): VenueCredit[] {
  return (venue.credits ?? []).filter(({ title }) => hasProjectText(title));
}

export function venueProductionCount(venue: Venue): number {
  return venueProjects(venue).length + venueCredits(venue).length;
}

// Spaces in register order, each with its jobs. Spaces without a named job are left out.
export function venueSpaces(venue: Venue) {
  const projects = venueProjects(venue);
  const credits = venueCredits(venue);
  return (venue.spaces ?? [])
    .map((space) => ({
      space,
      projects: projects.filter((project) => project.spaces?.includes(space.id)),
      credits: credits.filter((credit) => credit.spaces?.includes(space.id)),
    }))
    .filter((entry) => entry.projects.length + entry.credits.length > 0);
}

// Credits not tied to a listed space, shown as other work at the venue.
export function venueOtherCredits(venue: Venue): VenueCredit[] {
  const known = new Set((venue.spaces ?? []).map(({ id }) => id));
  return venueCredits(venue).filter((credit) => !credit.spaces?.some((id) => known.has(id)));
}

export function venueMainPhoto(venue: Venue): ProjectPhoto | undefined {
  const creditPhotos = venueCredits(venue).flatMap(({ photos }) => photos ?? [])
    .filter(({ src, caption }) => hasProjectText(src) && hasProjectText(caption));
  return creditPhotos.find(({ main }) => main)
    ?? venueProjects(venue).map(projectMainPhoto).find(Boolean)
    ?? creditPhotos[0];
}

// Only venues with at least one job get a page. Confirmed venue partners come first, then the most productions.
export const publishedVenues: Venue[] = venues
  .filter((venue) => venueProductionCount(venue) > 0)
  .sort((a, b) => Number(!!b.relationship) - Number(!!a.relationship) || venueProductionCount(b) - venueProductionCount(a));

export function findVenue(slug?: string): Venue | undefined {
  return publishedVenues.find((venue) => venue.slug === slug);
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

export function venueCard(venue: Venue): Card {
  const spaces = venueSpaces(venue).length;
  return {
    title: venue.name,
    href: `/venues/${venue.slug}`,
    image: venueMainPhoto(venue)?.src,
    label: venue.relationship?.title ?? venue.city,
    meta: [venue.relationship ? venue.city : '', plural(venueProductionCount(venue), 'production'), spaces ? plural(spaces, 'space') : '']
      .filter(Boolean).join(' / '),
  };
}
