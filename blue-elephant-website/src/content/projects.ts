import type { Card } from '@/components/sections';

export type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
  caption: string;
  credit?: string;
  // The project's card and page-header image ("Hero: Yes" in the Drive brief). Without one, the first photo is used.
  main?: boolean;
};

// A self-hosted web encode from `npm run projects:film`, served from the site's own media folder.
export type ProjectFilm = {
  src: string;
  poster: string;
  title: string;
  duration: string;
  captions?: string;
};

export type Project = {
  slug: string;
  title: string;
  pageTitle: string;
  summary: string;
  market: string;
  services: string[];
  client: string;
  venue: string;
  date: string;
  audience: string;
  brief: string;
  delivered: string;
  facts: [string, string][];
  highlights?: { title: string; text: string }[];
  equipment?: { name: string; quantity: string; role: string }[];
  photos?: ProjectPhoto[];
  galleryNote?: string;
  film?: ProjectFilm;
  feedback?: { text: string; who: string }[];
};

// Curated draft copy from the supplied project briefs, not a raw Markdown export.
// Internal evidence, private links, unresolved claims and permission records stay out.
export const previewProjects: Project[] = [
  {
    slug: 'profound-london',
    title: 'Profound London — Zero Click London 2026',
    pageTitle: 'Zero Click London at Magazine London | Conference Production by Blue Elephant',
    summary: 'Blue Elephant delivered technical production for Profound’s Zero Click London at Magazine London, with a 12 m LED stage wall and a mirrored LED entrance tunnel.',
    market: 'Corporate & Conference',
    services: ['Audio', 'Video', 'Lighting', 'Scenic', 'Rigging'],
    client: 'Yellow Fish Event Management Ltd',
    venue: 'Magazine London, London',
    date: '22 October 2026',
    audience: 'More than 1,000 attendees, as reported by Profound',
    brief: 'Profound’s Zero Click conference needed a main stage for talks and panels, an LED entrance tunnel and a way to cue speakers before they went on stage. The production had one load-in day, with rehearsals that afternoon.',
    delivered: 'Blue Elephant provided full technical production, installing 528 LED panels across the stage and entrance tunnel and combining live presentation control, lighting and wireless audio. Presenters could hear their monitor feed and speak through a headset using one beltpack, while backstage screens showed the countdown and what was coming next.',
    facts: [
      ['Main stage LED wall', '12 m × 5 m'],
      ['LED panels across stage and tunnel', '528 panels'],
      ['LED display surface (calculated)', '132 m²'],
      ['On-site programme', 'Two days'],
    ],
    highlights: [
      {
        title: 'A stage wall and a mirrored entrance tunnel',
        text: 'The main stage used 240 LED panels to form a 12 m × 5 m wall, with a 4608 × 1920 pixel raster at 10-bit. Two opposing 12 m × 3 m LED walls formed the entrance tunnel, with a flown mirrored Dibond ceiling. The 132 m² display area is calculated from the main wall and both tunnel walls.',
      },
      {
        title: 'Presentation control and backstage cues',
        text: 'An Analog Way Aquilon RS2 handled presentation processing. Three Disguise EX 3+ media servers ran as main, backup and director, controlling playback and background layers. The same system fed countdowns and upcoming cues to green rooms and stage entrances so speakers could follow the running order.',
      },
      {
        title: 'One beltpack for speech and monitoring',
        text: 'Presenters could speak through a headset microphone and receive their in-ear monitor feed through a single Sennheiser Spectera SEK 1G4 beltpack. Blue Elephant deployed 20 beltpack channels, alongside eight handheld microphones.',
      },
    ],
    equipment: [
      { name: 'Theatrixx Nomad 2.6 Indoor TPEP', quantity: '528 panels', role: 'Main presentation wall and both sides of the entrance tunnel.' },
      { name: 'Brompton Tessera SX40', quantity: '6 processors', role: 'Processed the LED feeds with processor redundancy.' },
      { name: 'Brompton Tessera XD', quantity: '18 units', role: 'Distributed LED data with redundant cable paths.' },
      { name: 'Analog Way Aquilon RS2', quantity: '1 system', role: 'Presentation sources and multi-screen output to the LED system.' },
      { name: 'Disguise EX 3+', quantity: '3 servers', role: 'Main playback, backup and director, with backstage multiviews and cues.' },
      { name: 'Martin MAC One', quantity: '64 fixtures', role: 'Moving-head fixtures in the conference lighting rig.' },
      { name: 'Ayrton Rivale', quantity: '24 fixtures', role: 'Moving-light rig serving the main stage.' },
      { name: 'CHAUVET Professional STRIKE V', quantity: '36 fixtures', role: 'Strobe and wash fixtures in the show lighting package.' },
      { name: 'Ayrton Argo', quantity: '12 fixtures', role: 'Stage lighting package.' },
      { name: 'Sennheiser Spectera SEK 1G4', quantity: '20 beltpack channels', role: 'Bidirectional headset microphone and in-ear monitoring.' },
      { name: 'Sennheiser Spectera SKM UHF', quantity: '8 handheld microphones', role: 'Handheld option alongside the presenter headsets.' },
    ],
    photos: [
      { src: '/media/projects/profound-london/01-hero.webp', width: 1800, height: 1200, caption: 'A speaker stands beneath the Zero Click London title and a red arc spanning the main LED wall.' },
      { src: '/media/projects/profound-london/02-room-and-lighting.webp', width: 1800, height: 1200, caption: 'Amber beams fan across the stage above two presenters, with the audience seen from the back of the hall.', main: true },
      { src: '/media/projects/profound-london/03-panel.webp', width: 1800, height: 1200, caption: 'Four panellists sit beneath the “From Insight to Action” session title on the main screen.' },
      { src: '/media/projects/profound-london/04-keynote.webp', width: 1800, height: 1200, caption: 'A speaker presents a timeline across the main LED wall, viewed from the audience.' },
      { src: '/media/projects/profound-london/05-presenter-headsets.webp', width: 1800, height: 1200, caption: 'Two presenters wear headset microphones in front of a blue Bank of Ireland slide.' },
      { src: '/media/projects/profound-london/06-presentation-detail.webp', width: 1800, height: 1200, caption: 'Two speakers present a strategy slide, with green headings visible above the audience.' },
    ],
  },
  {
    slug: 'cop28',
    title: 'COP28 — Dubai',
    pageTitle: 'COP28 Dubai | Hybrid Meetings and Streaming by Blue Elephant',
    summary: 'Blue Elephant delivered multilingual hybrid meetings and live streaming across all 60 COP28 negotiation spaces from a central operations centre in Dubai.',
    market: 'Corporate & Conference',
    services: ['Broadcast', 'Video', 'Audio'],
    client: 'Identity Global',
    venue: 'Dubai Exhibition Centre, Expo City Dubai',
    date: 'November–December 2023',
    audience: '83,884 in-person and 2,089 virtual delegates across the summit',
    brief: 'Building on our hybrid engineering work at COP26 in Glasgow, we provided the complete hybrid participation and streaming service for the COP28 Blue Zone negotiation spaces. Delegates needed to contribute remotely, hear the correct interpretation and follow the discussion as it moved between speakers and presentation material.',
    delivered: 'We built roll-in racks that combined established broadcast hardware with our own software and configurations, so a single room operator could manage the incoming audio, video and data, the remote call and the outgoing stream. A site-wide 10 Gbit/s backbone connected the rooms to our on-site Digital Operations Centre, where engineers controlled, updated and monitored the systems and the team operated and archived the meetings.',
    facts: [
      ['Negotiation spaces', '60'],
      ['Peak daily meeting volume', 'Up to 500 meetings'],
      ['Simultaneous stream capacity', 'Up to 400 streams'],
      ['Site-wide backbone', '10 Gbit/s'],
    ],
    highlights: [
      {
        title: 'Interpretation from the room or across the site',
        text: 'Each room could take contributions from remote delegates and interpretation from specialists working locally or remotely. We could assign remote interpreters across the site and route each language feed to its corresponding channel in the call and outgoing stream.',
      },
      {
        title: 'A dedicated picture for remote viewers',
        text: 'Our systems mixed the room’s video sources into a programme specifically for remote participants and viewers. This gave the team control over what a remote audience saw, independently of the pictures on the venue screens or the broadcast transmission. The same audio and video feeds linked overflow rooms and supplied central monitoring and recording.',
      },
      {
        title: 'From UK preparation to the Digital Operations Centre',
        text: 'At Elephant House, our engineers built and configured the racks before shipping them to Dubai. Once installed, the network carried audio and video across the site and gave central engineering access to each room system. Room operators could handle the local meeting while engineers monitored systems across multiple spaces.',
      },
    ],
    equipment: [
      { name: 'AJA BRIDGE LIVE', quantity: '20 units', role: 'Video encoding and decoding for the streaming system.' },
      { name: 'AJA BRIDGE NDI', quantity: '16 units', role: 'Linked room video feeds with the NDI video network.' },
      { name: 'Ross Video Carbonite Ultra', quantity: '19 units', role: 'Mixed video sources for remote viewing.' },
      { name: 'NETGEAR AV Line switches', quantity: 'More than 100 switches', role: 'Distributed audio and video across the site-wide production network.' },
      { name: 'Custom-built vMix servers', quantity: '82 servers', role: 'Computing platform for the room systems’ hybrid production workflows.' },
    ],
    galleryNote: 'The first three photographs show the summit setting; they do not imply that Blue Elephant supplied the staging or screens shown. The remaining photographs show the hybrid racks.',
    photos: [
      { src: '/media/projects/cop28/01-hero.webp', width: 1800, height: 1200, caption: 'Wide view of Al Waha Theatre at the Health Day opening session, with curved rows of seats beneath the overhead display.', credit: 'COP28 / Mahmoud Khaled', main: true },
      { src: '/media/projects/cop28/02-plenary-in-session.webp', width: 1800, height: 1200, caption: 'Delegates face the stage and relay screens during the closing plenary at Expo City Dubai.', credit: 'COP28 / Mahmoud Khaled' },
      { src: '/media/projects/cop28/03-speaker-and-presentation.webp', width: 1800, height: 1200, caption: 'A speaker at a lectern beside a screen showing her presentation and a live camera view.' },
      { src: '/media/projects/cop28/04-hybrid-rack-line.webp', width: 1800, height: 1013, caption: 'A line of flight-cased hybrid racks with one open rack in the foreground, showing how the system was packaged.' },
      { src: '/media/projects/cop28/05-rack-front.webp', width: 1800, height: 3199, caption: 'Front view of a single hybrid rack showing the equipment layout and patching within one flight case.' },
      { src: '/media/projects/cop28/06-racks-in-preparation.webp', width: 1800, height: 1013, caption: 'The hybrid racks lined up together, showing the scale and repeated layout of the build.' },
    ],
    film: {
      src: '/media/projects/cop28/film.mp4',
      poster: '/media/projects/cop28/film-poster.webp',
      title: 'COP28 aftermovie',
      duration: '1:02',
    },
  },
];

// Intake sheets use square-bracket prompts when a value has not been supplied.
export function hasProjectText(value?: string): value is string {
  return !!value?.trim() && !/^(?:\s*\[[^\]]*\][\s.,;:/·–—-]*)+$/.test(value);
}

export function projectPhotos(project: Project): ProjectPhoto[] {
  return (project.photos ?? []).filter(({ src, caption }) => hasProjectText(src) && hasProjectText(caption));
}

export function projectMainPhoto(project: Project): ProjectPhoto | undefined {
  const photos = projectPhotos(project);
  return photos.find(({ main }) => main) ?? photos[0];
}

export function projectCard(project: Project): Card {
  return {
    title: project.title,
    href: `/work/${project.slug}`,
    image: projectMainPhoto(project)?.src,
    label: project.market,
    meta: `${project.venue} / ${project.date}`,
  };
}
