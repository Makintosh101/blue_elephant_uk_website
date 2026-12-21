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
  // Further markets the project also belongs under, after its main one.
  alsoMarkets?: string[];
  services: string[];
  client: string;
  venue: string;
  // Links the project to its venue page in venues.ts, and to the spaces it used there.
  venueSlug?: string;
  spaces?: string[];
  date: string;
  audience: string;
  brief?: string;
  delivered?: string;
  // A written account of the job. Where there is one it stands in place of the brief and delivered paragraphs.
  article?: { byline?: string; intro: string[]; sections: { title: string; text: string[] }[] };
  facts: [string, string][];
  highlights?: { title: string; text: string }[];
  equipment?: { name: string; quantity: string; role: string }[];
  // Qualifies the equipment figures, e.g. quoted allocations rather than delivered quantities.
  equipmentNote?: string;
  photos?: ProjectPhoto[];
  galleryNote?: string;
  film?: ProjectFilm;
  feedback?: { text: string; who: string }[];
};

// Curated draft copy from the supplied project briefs, not a raw Markdown export.
// Internal evidence, private links, unresolved claims and permission records stay out.
// The first three are the featured selections for launch, in the order the home page and the work page show them.
export const previewProjects: Project[] = [
  {
    slug: 'profound-london',
    title: 'Profound | Zero Click London',
    pageTitle: 'Zero Click London at Magazine London | Conference Production by Blue Elephant',
    summary: 'With rehearsals starting on load-in day, our crew installed 528 LED panels across a mirrored entrance tunnel and a widescreen conference stage at Magazine London.',
    market: 'Corporate & Conference',
    alsoMarkets: ['Walk Through Experiences'],
    services: ['Audio', 'Video', 'Lighting', 'Scenic', 'Rigging'],
    client: 'Yellow Fish Event Management Ltd',
    venue: 'Magazine London, London',
    venueSlug: 'magazine-london',
    spaces: ['space-2'],
    date: '22 October 2026',
    audience: 'More than 1,000 attendees, as reported by Profound',
    article: {
      byline: 'Written by Will Kemp, Managing Director, Blue Elephant',
      intro: [
        'Yellow Fish commissioned Blue Elephant to deliver technical production for Profound’s conference for more than 1,000 guests. Iain Stewart of UKSS led technical management. The first rehearsal was scheduled for the afternoon of load-in day.',
      ],
      sections: [
        {
          title: 'The brief',
          text: [
            'Guests would arrive through a mirrored LED tunnel before taking their seats for a day of talks and panels. In the main room, presenters needed a widescreen backdrop for charts, slides and video. Backstage, the next speaker needed to know exactly when to walk on.',
          ],
        },
        {
          title: 'Building the tunnel from the ceiling down',
          text: [
            'We built the mirrored ceiling in our workshop from 3 m sheets of mirrored Dibond. At Magazine London, our riggers raised it on eight electric hoists. That gave the crew space to build two opposing LED walls, each 12 m long and 3 m high, before lowering the ceiling into its final position.',
            'The mirror carried the graphics overhead. At each end, our scenic team matched the finish to the venue walls so the tunnel looked like part of the building.',
          ],
        },
        {
          title: 'One screen for the audience, a different view backstage',
          text: [
            'The tunnel took 288 panels. Another 240 formed the 12 × 5 m stage backdrop, running at 4,608 × 1,920 pixels in 10-bit colour. Across both spaces, six Brompton Tessera SX40 processors and 18 XD distribution units provided backup processing and signal paths.',
            'We chose Theatrixx xVision Nomad 2.6 mm panels for the detail in the slides and the way they look on camera. A liquid shader fills the gaps between the LEDs while leaving the lenses exposed. In our experience, that helps reduce moiré, the ripple pattern cameras can pick up when filming an LED wall.',
            'An Analog Way Aquilon RS2 handled presentation switching. We configured three Disguise EX 3+ media servers as director, main and backup. Alongside the stage content, our operators built separate views for the green rooms and stage entrances showing what was coming next and how much time remained on the current cue.',
          ],
        },
        {
          title: 'One beltpack per presenter',
          text: [
            'On 20 Sennheiser Spectera channels, each presenter’s beltpack sent audio from a DPA 6066 headset to our engineers and received an in-ear monitor feed in return. That meant one pack could do both jobs. We also provided eight handheld microphones.',
            'Our lighting team used 64 Martin MAC Ones, 24 Ayrton Rivales, 36 CHAUVET Professional STRIKE Vs and 12 Ayrton Argos. Amber beams spread above the presenters as the conference graphics played behind them.',
          ],
        },
        {
          title: 'Two days on site',
          text: [
            'Four articulated truckloads and 84 crew shifts covered the two days. We had all 132 m² of LED in place for the first afternoon’s rehearsal, ran the conference the following day and loaded out that evening.',
          ],
        },
      ],
    },
    facts: [
      ['Main stage LED wall', '12 m × 5 m'],
      ['LED panels across stage and tunnel', '528 panels'],
      ['LED display surface (calculated)', '132 m²'],
      ['On-site programme', 'Two days'],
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
    slug: 'davis-cup',
    title: 'Davis Cup | Copper Box Arena',
    pageTitle: 'Davis Cup at Copper Box Arena | Blue Elephant',
    summary: 'We supplemented the court lighting and linked Hawk-Eye to the arena screens so spectators could see an animated replay after each out call.',
    market: 'Sports',
    services: ['Audio', 'Lighting', 'Video', 'Development & Innovation'],
    client: 'Time To Elev 8',
    venue: 'Copper Box Arena, London',
    venueSlug: 'copper-box-arena',
    spaces: ['main-arena'],
    // Left blank until the edition is confirmed.
    date: '',
    audience: '',
    article: {
      intro: [
        'Time To Elev 8 brought us in to deliver arena audio, lighting and video alongside its production team and the broadcast partner. Two details made a particular difference to the match presentation. One was the light on the dark court surface. The other was how quickly spectators could see the replay after an out call.',
      ],
      sections: [
        {
          title: 'Lighting the court',
          text: [
            'As the arena’s house AV partner, we’d installed 80 sports lights around the perimeter of the arena floor. The permanent rig was designed to deliver an even 1,500 lux across the floor. The Davis Cup needed a higher level on the court itself.',
            'We supplemented the house rig and checked the light at positions across the playing surface. Our final readings gave a court average above 2,000 lux, with an approximate measurement tolerance of ±10%.',
          ],
        },
        {
          title: 'From line call to replay',
          text: [
            'Hawk-Eye generated an animated replay each time it called a ball out. Our video team needed to put that feed on the arena screens for a few seconds, then return to the previous picture.',
            'We linked Hawk-Eye to our Barco E2 screen management system over a TCP network. Each out call triggered a preset on the E2. The replay appeared on the screens and the previous feed returned automatically, without an operator having to cue both changes by hand.',
          ],
        },
      ],
    },
    facts: [],
  },
  {
    slug: 'dior-sauvage',
    title: 'Dior Sauvage | Somerset House',
    pageTitle: 'Dior Sauvage at Somerset House | Blue Elephant',
    summary: 'At Somerset House we hid loudspeakers behind walls, lit theatrical windows and powered everything from a 15 m² LED wall to a working barber’s shop.',
    market: 'Brand Activation & Product Launches',
    alsoMarkets: ['Walk Through Experiences', 'Exhibition & Trade Show'],
    services: ['Audio', 'Video', 'Lighting', 'Rigging', 'Power'],
    client: 'My Beautiful City (MBC)',
    venue: 'Somerset House, London',
    // Linked to the venue only: the spaces used are not assigned until they are confirmed.
    venueSlug: 'somerset-house',
    date: 'September 2025',
    audience: '',
    article: {
      intro: [
        'My Beautiful City (MBC) appointed Blue Elephant as technical production partner for a week-long Dior Sauvage project. Across the walk-through experience, our team delivered audio, video, lighting, rigging and temporary power. Much of that work was deliberately hidden from view.',
      ],
      sections: [
        {
          title: 'Finding space for sound and light',
          text: [
            'We distributed 18 d&b audiotechnik E5 loudspeakers around the spaces, using corners and positions behind walls to keep them out of sight. Four B8 subwoofers went above the ceiling.',
            'Soft lights behind theatrical windows gave the impression of light coming through from outside. Elsewhere we tucked fixtures above ceilings, inside walls and beneath counters. The rig included 40 one-metre and eight half-metre Astera AX2 battens, all with 60° lenses, alongside 16 onAir Panel 2 IP and 12 onAir Panel 1 IP fixtures.',
          ],
        },
        {
          title: 'From close-up detail to the exterior',
          text: [
            'Inside, we built a seamless, floor-mounted 5 × 3 m LED wall for 10-bit HDR content. The fine pitch of the Theatrixx xVision Nomad 2.6 mm panels suited close viewing. We also value their liquid shader, which sits between the LEDs and leaves the lenses exposed. In our experience it helps minimise moiré on camera.',
            'Outside, we lit the structure and used three 40,000-lumen projectors to project the Dior logo.',
          ],
        },
        {
          title: 'Power for a working barber’s shop',
          text: [
            'The lighting and screens were only part of the power requirement. We also provided mains distribution for catering, bars, refrigeration, heating and air conditioning, right through to the working barber’s shop within the experience.',
          ],
        },
      ],
    },
    facts: [],
    photos: [
      { src: '/media/venues/somerset-house/01-dior-sauvage-pavilion-day.webp', width: 1800, height: 1200, caption: 'The black Dior Sauvage pavilion in the Edmond J. Safra Fountain Court, seen from above in daylight.', main: true },
      { src: '/media/venues/somerset-house/02-dior-sauvage-pavilion-dusk.webp', width: 1800, height: 858, caption: 'The Dior Sauvage pavilion entrance at dusk, with a lit walkway leading up to the doors.' },
    ],
  },
  {
    slug: 'cop28',
    title: 'COP28 — Dubai',
    pageTitle: 'COP28 Dubai | Hybrid Meetings and Streaming by Blue Elephant',
    summary: 'Blue Elephant delivered multilingual hybrid meetings and live streaming across all 60 COP28 negotiation spaces from a central operations centre in Dubai.',
    market: 'Corporate & Conference',
    services: ['Broadcast', 'Video', 'Audio', 'Development & Innovation'],
    client: 'Identity Global',
    venue: 'Dubai Exhibition Centre, Expo City Dubai',
    venueSlug: 'dubai-exhibition-centre',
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
  {
    slug: 'zuffa-boxing-london',
    title: 'Zuffa Boxing 12',
    pageTitle: 'Zuffa Boxing 12 at Copper Box Arena | Blue Elephant',
    summary: 'Blue Elephant extended the flown rig at Copper Box Arena for Zuffa Boxing, adding lighting and angled LED displays before handing over to the show operators.',
    market: 'Sports',
    services: ['Lighting', 'Video', 'Rigging'],
    client: '',
    venue: 'Copper Box Arena, London',
    venueSlug: 'copper-box-arena',
    spaces: ['main-arena'],
    date: '7 November 2026',
    audience: '',
    brief: 'Zuffa’s production team brought its lighting and video designs to Copper Box Arena. Our role was to implement those designs around the permanent flown equipment and prepare the rig for their operators.',
    delivered: 'We installed additional LED video wall at 45° beneath the central four-sided display and supplemented the house lighting rig. We worked alongside Zuffa’s lighting, audio and video operators, then handed the installed rig to Zuffa’s production partner for the show.',
    facts: [
      ['Additional moving-head fixtures', '150'],
      ['Angle of the additional LED wall', '45°'],
    ],
    highlights: [
      {
        title: 'Additional lighting and angled LED',
        text: 'Blue Elephant added 150 moving-head fixtures to the house lighting rig. The wider lighting package included Ayrton Rivale, Martin MAC Viper XIP, CHAUVET onAir Panel, Robe LEDPointe, Robe iFORTE LTX WB, CHAUVET Nexus 4×4, Astera AX5, Robe Spiider and CHAUVET STRIKE V fixtures.',
      },
    ],
  },
  {
    slug: 'xerocon',
    title: 'Xerocon London 2026',
    pageTitle: 'Xerocon London 2026 at Olympia London | Blue Elephant',
    summary: 'Blue Elephant delivered technical production for INVNT at Xerocon London, covering the main plenary, breakout stages and Expo at Olympia London.',
    market: 'Corporate & Conference',
    services: ['Audio', 'Video', 'Lighting', 'Scenic', 'Rigging', 'Power', 'Broadcast'],
    client: 'INVNT UK Ltd',
    venue: 'Olympia London, London',
    venueSlug: 'olympia-london',
    spaces: ['grand-hall'],
    date: 'July 2026',
    audience: '',
    brief: 'INVNT brought us in to deliver the technical production for Xerocon. The event design called for a plenary that could divide into breakout stages, alongside two Spotlight Stages and a Partner Stage in the Grand Hall.',
    delivered: 'We ran screen management across the plenary and breakout configurations on five Barco E2 processors and recorded 20 channels of 4K video on three of our eight-channel Blackmagic Design HyperDeck racks. Our audio team used Sennheiser Spectera across the event, giving the band both a microphone input and an in-ear monitor feed through a single beltpack per performer.',
    facts: [
      ['Crew calls', '410'],
      ['d&b audiotechnik cabinets', '96'],
      ['Riedel Bolero positions', '100'],
      ['4K recording channels used', '20'],
    ],
    highlights: [
      {
        title: 'Playback and screen control',
        text: 'The plenary playback package called for seven Disguise EX 2C media servers. An eighth server was allocated to previsualisation so the team could check the screen content with the agency before arriving on site. Five Barco E2 processors handled screen management across the main plenary and its breakout configurations, with two for the plenary, two for the breakout package and one for Breakout 4.',
      },
      {
        title: 'Crew',
        text: 'The two main crew schedules list 410 crew calls across pre-production and the plenary and breakout work. Those included 24 Disguise programming calls and 23 Barco programming calls, covering both preparation and on-site work.',
      },
    ],
    equipment: [
      { name: 'Ayrton Rivale', quantity: '36 fixtures', role: 'Ceiling lighting used 12 twin kits (24 fixtures) to pick out the white-clad sections, and the mirror ball had 6 twin kits (12 fixtures).' },
      { name: 'CHAUVET Professional STRIKE V', quantity: '60 fixtures', role: 'Hybrid strobe and wash fixtures in the plenary.' },
      { name: 'Martin MAC Aura XIP', quantity: '60 fixtures', role: 'Plenary lighting.' },
      { name: 'Robe iFORTE LTX', quantity: '6 fixtures', role: 'Followspots, operated from 3 GroundControl base stations.' },
      { name: 'Sennheiser Spectera', quantity: 'Event-wide', role: 'Wireless microphones and in-ear monitoring across the plenary, breakouts, band and Expo stages.' },
      { name: 'd&b audiotechnik PA', quantity: '96 cabinets', role: 'Plenary: 40 Y8 array cabinets, 18 E8 fills and 18 VG subwoofers. Grand Hall: 16 T10 cabinets and 4 B4 subwoofers.' },
      { name: 'Riedel Bolero', quantity: '100 wireless positions', role: 'Production communications, with 12 antennas specified across the site.' },
      { name: 'Panasonic AK-HC3900', quantity: '4 camera channels', role: 'Broadcast cameras with Canon CJ45 lenses, feeding a Ross Video UHD portable production unit.' },
      { name: 'Panasonic AW-UE160', quantity: '1 PTZ camera', role: 'Fed the same Ross Video production unit.' },
      { name: 'Blackmagic Design 8K HyperDeck record system', quantity: '3 racks', role: '24 channels of 4K recording capacity, of which 20 were used on this project.' },
      { name: 'Disguise EX 2C', quantity: '8 servers', role: 'Seven for plenary playback and one for previsualisation.' },
      { name: 'Barco E2', quantity: '5 processors', role: 'Screen management: two for the plenary, two for the breakout package and one for Breakout 4.' },
      { name: 'Plenary truss', quantity: '203 m', role: 'Main truss in three runs of 66 m, 66 m and 71 m, with 45 venue top points.' },
      { name: '32 A three-phase power distribution', quantity: '8 units', role: 'Grand Hall exhibition power, each unit with twelve 16 A outlets.' },
    ],
    equipmentNote: 'Most quantities are the equipment allocated to the production. The Sennheiser Spectera system, the five Barco E2 processors and the 20 recording channels are as delivered.',
    photos: [
      { src: '/media/event-xerocon.webp', width: 1800, height: 1013, caption: 'A full audience faces the long plenary stage and LED wall, beneath flown lighting, loudspeakers and fabric drapes in the glass-roofed hall.', main: true },
    ],
  },
  {
    slug: 'first-tech-challenge-uk',
    title: 'FIRST Tech Challenge UK Championship',
    pageTitle: 'FIRST Tech Challenge UK Championship at Copper Box Arena | Blue Elephant',
    summary: 'Blue Elephant combined a six-camera production system, two LED walls and floor-level sound for the FIRST Tech Challenge UK Championship at Copper Box Arena.',
    market: 'Corporate & Conference',
    services: ['Audio', 'Video', 'Scenic', 'Broadcast'],
    client: '',
    venue: 'Copper Box Arena, London',
    venueSlug: 'copper-box-arena',
    spaces: ['main-arena'],
    date: '2024–25 and 2025–26 seasons',
    audience: '',
    brief: 'Teams needed space to build, test and prepare their robots before competing. The two-day event divided the arena floor between the competition fields and the team preparation area.',
    delivered: 'We installed a 4 m-high central set with two integrated 5 m × 3 m LED walls, wrapped in a single continuous canvas print. The championship also used the house four-sided display, with additional sound coverage focused on the stage and arena floor.',
    facts: [
      ['Camera channels', '6'],
      ['LED walls in the set', '2 × 5 m × 3 m'],
      ['Central set height', '4 m'],
      ['Championship seasons', '2'],
    ],
    highlights: [
      {
        title: 'Following the robots from the corners and the floor',
        text: 'Our six-channel Ross Video portable production unit (PPU) took feeds from six Blackmagic Design cameras. Four long-lens cameras covered the competition from the arena corners. Two wireless cameras roamed the floor for close-ups of the robots in action.',
      },
    ],
    equipment: [
      { name: 'LED walls', quantity: '2, each 5 m × 3 m', role: 'Built into the 4 m-high printed set.' },
      { name: 'Additional d&b audiotechnik loudspeakers', quantity: '16 in 2026', role: 'Extended coverage from the house system into the stage and floor areas.' },
      { name: 'Sennheiser Spectera', quantity: 'Around 20 ways', role: 'Wireless microphones and in-ear monitoring. Presenters could send headset audio and receive their monitor feed through one beltpack.' },
      { name: 'Ross Video PPU with Blackmagic Design cameras', quantity: '6 channels', role: 'Four long-lens positions and two wireless roaming cameras.' },
      { name: 'Riedel Bolero', quantity: '20 ways', role: 'Connected technical departments and the client team on intercom.' },
    ],
    equipmentNote: 'The championship returned for two seasons. The loudspeaker count is for 2026.',
  },
  {
    slug: 'monday-com',
    title: 'monday.com Global Sales Kick Off',
    pageTitle: 'monday.com Global Sales Kick Off at ExCeL London | Blue Elephant',
    summary: 'Blue Elephant delivered technical production for ACA Live at monday.com’s London sales kick-off, from main-stage LED playback to the broadcast link to New York.',
    market: 'Corporate & Conference',
    services: ['Audio', 'Video', 'Lighting', 'Scenic', 'Rigging', 'Power', 'Broadcast'],
    client: 'ACA Live Ltd',
    venue: 'ExCeL London, London',
    venueSlug: 'excel-london',
    date: 'January 2026',
    audience: '',
    brief: 'ACA Live brought us in to deliver the technical production for a three-day programme at ExCeL London. The event design called for a 30-metre LED backdrop, a central Hub and five breakout rooms, with a six-camera plenary and a video link to New York.',
    delivered: 'Our video team brought presentation slides and Disguise playback together on a Barco E2 for the main LED wall. The broadcast package paired a Ross Video production unit with separate recordings of each camera feed and an AJA BRIDGE LIVE for the New York link.',
    facts: [
      ['Plenary LED wall', '30 m × 4 m'],
      ['LED panels allocated', '565'],
      ['Show days', '3'],
      ['Plenary crew calls', '148'],
    ],
    highlights: [
      {
        title: 'Playback and screen control',
        text: 'The plenary playback package called for three Disguise VX4 media servers for the main stage. A Barco E2 managed the presentation and playback sources for the 30-metre LED wall, while three redundant Brompton SX40 kits and 12 Tessera XD distribution units carried the picture to its 480 panels. Breakout 02 had its own Barco screen management and two Brompton S8 processors for its 8.5-metre wall.',
      },
      {
        title: 'Plenary crew',
        text: 'The main plenary schedule allocated 22 crew positions on each of the three show days, including a media server programmer, a Barco programmer, a vision mixer and five camera operators. Across the build, rehearsals, shows and load-out, the plenary schedule lists 148 crew calls.',
      },
    ],
    equipment: [
      { name: 'Theatrixx Nomad 2.6 mm LED', quantity: '565 panels', role: '480 for the 30 m × 4 m plenary wall and 85 for the 8.5 m × 2.5 m breakout wall, a combined display area of 141.25 m².' },
      { name: 'Disguise VX4', quantity: '3 servers', role: 'Main-stage playback in the plenary.' },
      { name: 'Barco E2', quantity: '1 system', role: 'Presentation and playback sources for the 30-metre plenary wall.' },
      { name: 'Brompton Tessera SX40', quantity: '3 redundant kits', role: 'Processing for the plenary LED wall.' },
      { name: 'Brompton Tessera XD', quantity: '12 units', role: 'Data distribution to the plenary wall’s 480 panels.' },
      { name: 'Brompton Tessera S8', quantity: '2 processors', role: 'Processing for the 8.5-metre wall in Breakout 02.' },
      { name: 'Ayrton Rivale', quantity: '36 fixtures', role: '28 in the plenary and 8 in the Hub.' },
      { name: 'Martin MAC One', quantity: '60 fixtures', role: '32 in the plenary and 28 in the Hub.' },
      { name: 'Martin MAC Aura XIP', quantity: '18 fixtures', role: '12 in the plenary and 6 in the breakout.' },
      { name: 'CHAUVET Professional STRIKE V', quantity: '32 fixtures', role: 'Plenary lighting.' },
      { name: 'Astera AX2 PixelBar', quantity: '40 fixtures', role: 'Plenary lighting.' },
      { name: 'CHAUVET WELL Panel', quantity: '44 fixtures', role: 'Hub lighting.' },
      { name: 'Panasonic AK-HC3900', quantity: '4 camera channels', role: 'Plenary cameras.' },
      { name: 'Panasonic AW-UE160', quantity: '3 PTZ cameras', role: 'Two in the plenary and one in Breakout 02.' },
      { name: 'Ross Video PPU', quantity: '1 unit', role: 'Portable production unit for the plenary cameras.' },
      { name: 'Blackmagic Design HyperDeck', quantity: '8 recorders', role: 'Six isolated camera feeds and two transmission feeds.' },
      { name: 'AJA BRIDGE LIVE', quantity: '1 unit', role: 'Video link to New York.' },
      { name: 'd&b audiotechnik plenary PA', quantity: '56 cabinets', role: 'Main and delay hangs of 24 Y8 and 8 Y12, with 6 Y7P and 8 E8 fills and 8 VG and 2 SL subwoofers.' },
      { name: 'Sennheiser EW-DX', quantity: '10 channels', role: 'Wireless microphones for the Hub and four smaller breakouts.' },
      { name: 'Riedel Bolero', quantity: '30 wireless positions', role: 'Crew communications: 25 in the plenary and 5 in the breakout.' },
      { name: 'Main stage and LED riser', quantity: '26 m × 3 m stage', role: 'A separate 30 m × 1 m LED riser, with a custom LED outline to the stage fascia.' },
    ],
    equipmentNote: 'Quantities are the equipment allocated to the production.',
    photos: [
      { src: '/media/event-monday.webp', width: 1800, height: 1019, caption: 'Two camera positions face rows of empty seats and the LED wall, lit with monday.com’s outline shapes, before the audience arrives.', main: true },
    ],
  },
  {
    slug: 'uts-london',
    title: 'UTS London Grand Final',
    pageTitle: 'UTS London Grand Final at Copper Box Arena | Blue Elephant',
    summary: 'We lit the UTS tennis court with 64 additional Ayrton Rivales and carried the voices of mic’d-up players through the arena’s live sound mix.',
    market: 'Sports',
    services: ['Audio', 'Video', 'Lighting'],
    client: '',
    venue: 'Copper Box Arena, London',
    venueSlug: 'copper-box-arena',
    spaces: ['main-arena'],
    date: '6–8 December 2024',
    audience: '',
    brief: 'UTS wanted a dramatic setting for its fast-paced tennis format, with spectators close to the action. The lighting had to draw attention to the court while accommodating the touring lighting designer’s and broadcast partner’s requirements.',
    delivered: 'Blue Elephant provided full technical production, working with Sky and the touring lighting designer. We added 32 Ayrton Rivales down each side of the arena and shaped their beams to keep as much light as possible on the court, letting the surrounding bowl fall darker.',
    facts: [
      ['Additional Ayrton Rivales', '64'],
      ['Fixtures down each side', '32'],
      ['Radio microphone channels', '12'],
    ],
    equipment: [
      { name: 'Ayrton Rivale', quantity: '64 fixtures', role: 'Court lighting, 32 per side, supplementing the permanent sports lights.' },
      { name: 'Sennheiser Digital 6000', quantity: '12 radio microphone channels', role: 'Supported live sound, including player microphones during selected parts of play.' },
      { name: 'Yamaha DM7 Compact (DM7C)', quantity: '1 console', role: 'Mixed show audio.' },
    ],
    photos: [
      { src: '/media/projects/uts-london/01-arena-wide.webp', width: 1800, height: 1350, caption: 'Players rally on the blue UTS court, lit from the rig above, in front of a full seating bowl.', main: true },
      { src: '/media/projects/uts-london/02-control-position.webp', width: 1800, height: 1350, caption: 'Operators at the control position overlook the court, with their consoles and a programme monitor in front of them.' },
    ],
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
    text: hasProjectText(project.summary) ? project.summary : undefined,
    meta: [project.venue, project.date].filter(hasProjectText).join(' / '),
  };
}

/** Every project as a card, in list order: the featured selections first. */
export const projectCards = (): Card[] => previewProjects.map(projectCard);

// The work behind a service or market page: only projects that carry that tag.
export const projectsForService = (service: string): Project[] => previewProjects.filter(({ services }) => services.includes(service));
export const projectsForMarket = (market: string): Project[] =>
  previewProjects.filter((project) => project.market === market || project.alsoMarkets?.includes(market));

// Other productions at the same venue come first, then those in the same market, then the rest in list order.
export function relatedProjects(project: Project, limit = 3): Project[] {
  const rank = (item: Project) => (project.venueSlug && item.venueSlug === project.venueSlug ? 0 : item.market === project.market ? 1 : 2);
  return previewProjects
    .filter((item) => item.slug !== project.slug)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}
