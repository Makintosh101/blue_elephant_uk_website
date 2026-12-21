/* Page copy, supplied by Blue Elephant in December 2026 (the editorial handover "Blue Elephant | Website copy").
   Wording that repeats across the site and elsewhere (slogans, promises, button labels, contact details) is in
   brand/copy.json; projects are in projects.ts and venues in venues.ts.
   Three parts are written but held back until Blue Elephant confirms them: see `testimonials` and `careers.invitation`
   below, and the figures in brand/copy.json > capability. Set the flag (or the status) once each is confirmed.
   In running text, *asterisks* mark a title set in italics and {email} is replaced by a linked address. */

/** The body of one service or market page. */
export type Detail = {
  lede: string;
  deliver: string[];
  work: string[];
  /** The case study the page's worked example comes from: a slug in projects.ts. */
  caseStudy?: string;
  /** A further block below the standard copy. */
  more?: { title: string; items: { title: string; text: string }[] };
};

export const home = {
  /* Sits under the secondary slogan in the band below the hero: the hero is pinned to one screen and has no room for it. */
  intro: 'Blue Elephant works with agencies, technical directors, venues and event teams. Bring us an early idea or a finished design. We’ll work out how to build it, prepare the equipment and put the right people in place to run the show.',
  equipment: {
    title: 'Equipment for trade hire',
    text: 'Production companies and event agencies with their own crew can dry hire the equipment we use on our shows.',
  },
};

/** The short line on each service's card, on the home page and the services page. */
export const serviceCards: Record<string, string> = {
  Audio: 'Sound systems for speech, live music and performances.',
  Video: 'LED walls, projection, screen management and playback.',
  Lighting: 'Lighting for stages, cameras and architectural spaces.',
  Scenic: 'Set construction, staging and specialist finishes from our workshop.',
  Rigging: 'Truss and hoists for lighting, sound, screens and scenery.',
  Power: 'Temporary power distribution for the show and supporting facilities.',
  Broadcast: 'Live camera production, vision mixing, streaming and recording.',
  'Development & Innovation': 'Bespoke software and controls for show cues and interactive experiences.',
};

/** HELD: named testimonials. Publish only once each person has agreed to be quoted by name. */
export const testimonials = {
  confirmed: false,
  quotes: [
    { text: '“We were blown away with the service we received from Ollie and the team.”', who: 'Stacey James, Account Director, F&BM' },
    { text: '“The team onsite was absolutely terrific!”', who: 'Harriet Selfe, Experience Account Director, Audience' },
    { text: '“The client feedback has been off the scale positive.”', who: 'Douglas Holliday, Production Manager, Muster' },
  ],
};

export const servicesIntro = 'From the first drawing to the final cue, our engineers, workshop team and operators work with you on individual disciplines or the full technical production.';

export const serviceDetails: Record<string, Detail> = {
  Audio: {
    lede: 'We plan, install and mix sound for everything from a panel discussion to a live band in an arena.',
    deliver: [
      'We start with the room, the seating plan and what’s happening on stage. For a panel discussion, that might mean discreet loudspeakers close to the audience. In an arena, we plan coverage for the floor and seating bowl separately.',
      'Our engineers work with d&b audiotechnik and L-Acoustics systems, Yamaha DM7 consoles and Sennheiser Spectera wireless systems. On larger shows, a dedicated engineer can check each presenter’s microphone backstage while the front-of-house engineer concentrates on the room.',
    ],
    work: ['We go through the running order with you to identify microphone changes, live music and recording feeds. At rehearsal we check levels and coverage, then run through the handovers with your stage team.'],
  },
  Video: {
    lede: 'We bring presentations, live cameras and playback together across the screens your audience and presenters use.',
    deliver: [
      'We work out what each person needs to see. An audience might need a detailed software demonstration alongside a live camera shot, while the presenter needs the next slide and a countdown.',
      'We choose LED walls, projection or displays around viewing distances and the detail in your content. For a widescreen show, our operators can use Disguise media servers for synchronised playback and a Barco E2 or Analog Way Aquilon to switch live sources and route separate feeds to presenters and crew.',
    ],
    work: ['We agree screen layouts and content dimensions with your creative team before production. We then test the actual slides, films and live sources together, including how we’ll switch to backup playback during the show.'],
  },
  Lighting: {
    lede: 'We light speakers, performers and spaces for the people in the room and the cameras covering the event.',
    deliver: [
      'The starting point is where the light needs to fall. On a tennis court, that can mean keeping light off nearby seating. In a scenic build, it might mean hiding a fixture behind a window to make it look naturally lit.',
      'Ayrton Rivale fixtures let us shape the light around a court or a stage. For a much smaller space, we can conceal Astera AX2 battens within the set. Our operators programme the lighting cues to follow the running order.',
    ],
    work: ['We review the design with your lighting designer and venue, including what’s already installed. On site we focus the rig and check it from audience and camera positions before rehearsing the changes.'],
  },
  Scenic: {
    lede: 'We turn creative concepts into sets, stages and exhibition spaces that fit the venue and work with the technology inside them.',
    deliver: [
      'We work through the construction details behind your design, from how a screen sits in a wall to how a technician can reach the equipment once the finish goes on.',
      'In our South Godstone workshop we build sets in birch ply and painted MDF, machine aluminium composite panels on our CNC equipment and apply theatrical finishes. We can carry the same detailing through to seating, meeting spaces and three-dimensional lettering.',
    ],
    work: ['We take your concept or drawings, talk through finishes and costs, and agree the construction drawings with you. We coordinate the build with the technical departments so cables, speakers and screens have a place before the set reaches site.'],
  },
  Rigging: {
    lede: 'We plan and install the overhead structures that carry lighting, sound, video and scenery.',
    deliver: [
      'We map the equipment against the venue’s rigging points, available height and sightlines. We also plan the order of the lifts, especially where the team needs to build scenery beneath a flown element.',
      'Our riggers work with truss, electric hoists and custom scenic assemblies. On one walk-through installation, eight hoists lifted a mirrored ceiling, giving the crew room to build the tunnel walls before lowering the ceiling into position.',
    ],
    work: ['We review the proposed layout with your production team and the venue, flagging any constraints while there’s time to adjust the design. On site we coordinate lifts with the departments working above and below the stage.'],
    caseStudy: 'profound-london',
  },
  Power: {
    lede: 'We plan and distribute temporary power for the show and the facilities around it.',
    deliver: [
      'We start with the available supply and a list of everything that needs power, where it sits and when it runs. The busiest moment can come when the kitchen, air conditioning and show systems are all running together.',
      'Our team plans mains distribution and cable routes, identifying where critical equipment needs backup power. On a brand activation, that can include lighting and video alongside bars, refrigeration, heating and a working barber’s shop.',
    ],
    work: ['We collect requirements from the venue and suppliers, then agree connection points and routes before the build. We check supplies with each department as equipment comes online.'],
    caseStudy: 'dior-sauvage',
  },
  Broadcast: {
    lede: 'We take live camera pictures, presentations and sound to the room, the online audience and the recording team.',
    deliver: [
      'A close-up that works on an arena screen can leave an online viewer wondering what’s happening elsewhere. We plan the camera positions and mixes around the different ways people will watch.',
      'Our crews combine operated cameras, remote-controlled cameras and wireless roaming cameras with live vision mixing. For a robotics championship, we used a Ross Video production system to mix four long-lens cameras positioned at the corners of the arena with two wireless cameras following the action on the floor.',
    ],
    work: ['We agree what each destination needs, including which feeds to record separately. We rehearse the handovers between live cameras, slides and demonstrations with your team and check the stream at the receiving end.'],
  },
  'Development & Innovation': {
    lede: 'We develop software and controls that let show systems respond to an operator, a live data feed or a visitor’s movements.',
    deliver: [
      'We look for repetitive tasks that take an operator’s attention away from the show. We weigh the cost and reliability of automating each one against keeping it manual. For interactive installations, we also work with developers to connect physical controls such as pressure pads to sound and video.',
      'At the Davis Cup we linked Hawk-Eye to a Barco E2 over a TCP network. An out call triggered a preset that put the animated replay on the arena screens for a few seconds, then restored the previous feed.',
    ],
    work: ['We map the sequence with your operators and technology partners, including how each cue ends. We test the connections together and agree how an operator can take control when the running order changes.'],
    caseStudy: 'davis-cup',
  },
};

export const marketsIntro = 'Agencies, venues and in-house teams bring us conferences, exhibitions, live sport, fashion shows, launches, concerts and interactive experiences, with audiences in the room and online.';

export const marketDetails: Record<string, Detail> = {
  'Corporate & Conference': {
    lede: 'We deliver the technical production for conferences, from the opening presentation to the last breakout session.',
    deliver: [
      'A presenter can move from slides to a live demonstration and then into a panel discussion in minutes. We plan the screen feeds, sound and stage changes around those transitions.',
      'On larger shows, we connect the main stage, exhibition and breakout rooms. At SQUARE Brussels Meeting Centre, Riedel Bolero wireless comms let crews on two floors coordinate announcements, background music and session timings.',
    ],
    work: ['We work from your agenda and creative design, then agree what each room needs. We rehearse the most demanding changes with presenters and give your show caller a clear contact in each area.'],
  },
  'Exhibition & Trade Show': {
    lede: 'We provide technical production for exhibition halls, individual stands and the live stages within them.',
    deliver: [
      'Exhibitors need space to talk while nearby stages draw an audience. We look at how sound travels through the hall, where visitors gather and what they can see from the aisles.',
      'We combine stand lighting, screens, scenic construction and local sound systems. For one exhibition we built five meeting rooms with plywood dividers, a podcast studio and a demonstration stage with an LED wall built into the set.',
    ],
    work: ['We review the floor plan with the organiser and stand teams, agree service positions and coordinate access. Before opening, we check the stage and stand systems together so we can hear where they overlap.'],
  },
  Sports: {
    lede: 'We work with rights holders, production teams and broadcasters to deliver live sport in arenas.',
    deliver: [
      'We plan around the playing surface, camera positions and seating layout. For UTS tennis at the Copper Box Arena, we added 64 Ayrton Rivale fixtures to the house rig, 32 down each side, to light the court and limit spill into the audience.',
      'We integrate sports lighting, arena sound, live camera feeds and replay systems. Our team can also install a visiting production’s rig and hand it over to their own operators.',
    ],
    work: ['We agree responsibilities with the venue, broadcast partner and touring team. We check coverage and rehearse the match presentation, including walk-ons, replays and the return to live play.'],
  },
  Fashion: {
    lede: 'We work with creative teams on catwalk shows, walk-through fashion experiences and pop-up or long-term gallery exhibitions.',
    deliver: [
      'The way you want people to see a collection shapes the production. We work with your creative director on how the lighting should look and with your camera director on the shots they need.',
      'Our crews deliver staging, scenery, lighting, sound and video. Where a lighting designer has specified the rig, we can install it and work under their direction. Our workshop can also build the set from your creative team’s drawings.',
    ],
    work: ['We review the design, budget and build time with your team. If the venue limits what’s possible, we’ll suggest ways to keep the details that distinguish the collection. On site we check the result from the audience and camera positions.'],
  },
  'Brand Activation & Product Launches': {
    lede: 'We help agencies and brands turn a product launch or a walk-through concept into a working installation.',
    deliver: [
      'Sometimes the most important part of the brief is what visitors shouldn’t see. We plan where equipment, cables and access panels will go before your set goes into production.',
      'For Dior Sauvage at Somerset House, we concealed loudspeakers behind walls and subwoofers above the ceiling. Soft lights shone through theatrical windows, while our power distribution served the show, the bars and even a working barber’s shop.',
    ],
    work: ['We start with the parts of the idea that make the launch distinctive. If the design stretches the budget, build time or available space, we’ll explain the options before you commit. We agree the details with your creative team and check the installation together on site.'],
    caseStudy: 'dior-sauvage',
  },
  'Live Music': {
    lede: 'We provide technical production for tours, one-off concerts, pop-up shows and live performances at corporate events.',
    deliver: [
      'Many of our team started out touring with bands. We work from the artist’s technical rider and stage plan to coordinate instrument microphones, wireless systems, monitoring, front-of-house sound, lighting and video.',
      'At the Copper Box Arena we can support a visiting crew or take on the full technical production. We bring the same care to performances at fashion shows, conferences and launches, where a band may have just a few minutes between presentations.',
    ],
    work: ['We agree inputs, stage positions and changeovers with the artist and production teams. At soundcheck we run through the opening and closing cues so everyone knows how the performance fits into the show.'],
  },
  'Walk Through Experiences': {
    lede: 'We build walk-through experiences where a visitor’s footsteps can change a soundscape or their movement can alter an image on a wall.',
    deliver: [
      'We use buttons, pressure pads and 3D tracking to trigger lighting, spatial sound and interactive content. Camera and voice capture let visitors see or hear themselves in the experience. We’ve also worked with actors to bring those interactions into a live scene.',
      'We combine 3D projection mapping, scenic construction and lighting. We can build projection surfaces inside a gallery, extend an image with a mirrored floor or use a 3D soundscape to guide visitors between rooms.',
    ],
    work: ['We walk the route with your creative team, considering what visitors will see, hear and influence at each point. We develop the applications with our software partners and draw up cable schematics for the installation crew. On site we test each interaction and the transitions between spaces.'],
  },
  'Virtual & Hybrid Events': {
    lede: 'We stream events for people who want to watch and connect remote speakers and delegates who need to take part.',
    deliver: [
      'We’ve helped presidents and other world leaders join government, defence and security meetings remotely. Some involve only a handful of people, each with a specific role in the discussion.',
      'For conferences and awards shows, our broadcast crew can add streaming to the camera package. We plan the live mix, interpretation and recordings around what each audience needs during the event and afterwards.',
    ],
    work: ['We agree who can join, who needs to speak and what security and language requirements apply. We check the platform and rehearse connections, cues and handovers with remote contributors before going live.'],
    more: {
      title: 'Ways to join and watch',
      items: [
        { title: 'Live streaming', text: 'We bring cameras, sound and presentations together in a live stream for your audience. Each session can have its own web address.' },
        { title: 'Virtual participation', text: 'We connect remote speakers and delegates through Microsoft Teams, Google Meet or Zoom. They can hear the host, see the slides and speak directly to people in the room.' },
        { title: 'Interpretation', text: 'We integrate simultaneous interpretation so viewers can select their preferred language. We can also show a British Sign Language (BSL) interpreter alongside the speaker.' },
        { title: 'Cloud archiving', text: 'We can store recordings in the cloud so your team can retrieve them later for reference.' },
        { title: 'Recording and on-demand viewing', text: 'We can record selected sessions and make them available online for your audience to watch after the event.' },
      ],
    },
  },
};

export const work = {
  lede: 'See how our crews built a mirrored LED entrance at Magazine London, brought live tennis replays to the Copper Box Arena and hid the technology behind a Dior experience at Somerset House.',
};

export const venues = {
  lede: 'As an in-house or preferred technical production partner, we help venues and visiting agencies plan events around the people, equipment and spaces already on site.',
  offering: [
    'We work alongside your venue team and existing suppliers to prepare layouts, recommend equipment and explain who will operate it. At the Copper Box Arena, our permanent sports lighting, d&b audiotechnik sound system and four-sided LED display are included with every hire. We talk each organiser through what the house systems can do and where additional equipment or crew would make a difference.',
  ],
};

export const equipment = {
  lede: 'Our trade hire range includes the audio, video and lighting equipment we use on our own productions.',
  trade: {
    title: 'Trade-only dry hire',
    text: 'Equipment-only hire is available exclusively to production companies and event agencies arranging their own crew. Send your equipment list and hire dates to {email} to check availability.',
  },
  events: {
    title: 'Planning your own event?',
    text: 'Talk to our production team at {email}. We’ll help you plan the technical systems, prepare and install the equipment and run the show.',
  },
};

export const about = {
  who: {
    title: 'Who we are',
    text: [
      'William Kemp and Chris Burnage founded Blue Elephant in 2013. Both graduated from The BRIT School’s technical theatre course, and Chris spent several years at PRG before the pair set up the company. Today, our team in South Godstone works with agencies, creative teams, technical directors and venues to deliver everything from a conference in a single room to an international summit.',
      'Choosing the equipment is only part of the job. We plan how the systems connect, build and test the racks, label the cables and check how everything will travel and reach its position on site. If we spot a problem with the design or a way to save you money, we’ll talk it through with you while there’s still time to act.',
    ],
  },
  name: {
    title: 'Where did the name Blue Elephant come from?',
    text: [
      'We chose Blue Elephant because we wanted a name that stood out and made people curious. We wanted the company to feel like a great independent five-star hotel. It has the people, facilities and expertise to handle a complicated request, and someone remembers the small detail you mentioned the first time you spoke.',
    ],
    /* Followed on the page by the secondary slogan, read from brand/copy.json. */
    closing: 'That’s what we mean by',
  },
  history: {
    title: 'How we grew',
    text: [
      'In our early years we shared warehouse space with other production companies. In 2016 we took on our first dedicated warehouse in Gatwick. Unit 6 gave us 3,000 sq ft of our own. Our early work centred on audio and video. As clients asked us to take on more of the show, we invested in our lighting team and equipment.',
      'In 2021 we moved into a 15,000 sq ft warehouse in South Godstone. We used the quieter months of the pandemic to renovate the building and set up our scenic workshop. That year we also built a bespoke hybrid meeting system for COP26 in Glasgow and installed projectors for the V&A’s exhibition *Alice: Curiouser and Curiouser*.',
      'We’ve continued to invest in people and equipment, from CNC machining and theatrical finishes in the workshop to rigging and network engineering on site. As audio, video and control systems increasingly share networks, our engineers plan those connections together, from the stage to the control desks and backstage racks.',
      'Our original ambition was to become the UK’s best technical production partner. Today that ambition extends across Europe, the Middle East, Africa and the US. We still want every client to feel they can pick up the phone, talk through a difficult decision and get an honest answer.',
    ],
  },
  sustainability: 'All the event carpet we supply is REWIND, which the manufacturer designs to be 100% recyclable.',
  social: 'In 2026 we held two staff workshops. Our team’s feedback shaped the five behaviours in the Blue Elephant Standard for 2027.',
};

export const team = {
  lede: 'Our project managers, engineers, technicians, operators and workshop specialists bring experience from touring, theatre, exhibitions, conferences and live sport.',
  working: {
    title: 'Working at Blue Elephant',
    text: [
      'Long days and tight turnarounds are easier when you know the people beside you will speak up, ask for help and offer it in return. We value the friendships that grow out of working that way. Taking pride in a job includes leaving a clear handover for the crew taking over at midnight.',
    ],
  },
};

export const values = {
  lede: 'Two decisions we can make on every job are what materials we use and how we support the people doing the work.',
  sustainability: [
    'Event carpet can cover a whole exhibition hall for just a few days. It’s a material we specify ourselves, so changing what we buy is one practical step we can take across our work.',
    'As of December 2026, every event carpet we supply is from the REWIND range, which the manufacturer designs to be 100% recyclable. At Somerset House, we used its Frost Grey carpet to finish the conference stage in the Portico Rooms.',
  ],
  social: [
    'In 2026 we held two staff workshops to ask what people valued about working here and where they needed more support. Their feedback helped shape the Blue Elephant Standard for 2027. It covers five everyday behaviours – taking ownership, taking pride in our work, working together, thinking ahead and continuing to improve. In practice, that means sharing information early, helping a colleague learn a new skill and leaving equipment ready for the next crew.',
  ],
};

export const contactPage = {
  lede: 'Tell us what you want to achieve and share any dates, venue details or drawings you have. We’ll get back to you to talk through the options.',
  labels: {
    events: 'Events',
    hire: 'Trade-only dry hire for production companies and event agencies with their own crew',
    phone: 'Telephone',
    address: 'Address',
  },
};

export const careers = {
  sections: [
    {
      title: 'Working at Blue Elephant',
      text: ['A show starts long before the audience arrives. Our project managers work through the brief with the agency and venue. In South Godstone, our workshop team builds the scenery while technicians prepare and test the equipment. On site, our engineers and operators bring it all together.'],
    },
    {
      title: 'What we value',
      text: ['Take responsibility for your work, whether you’re preparing your first rack or leading a department. If something goes wrong, tell the people it affects and help put it right. If you’ve found a better way to do something, show the next person.'],
    },
    {
      title: 'What you can expect from us',
      text: ['We want everyone to know what’s expected of them and who to ask for help. That means explaining the job clearly, recognising good work and making time for people to share knowledge, give feedback and learn from one another.'],
    },
  ],
  /** HELD: the invitation to get in touch. Publish once it has somewhere to send people: a careers inbox or an application link. */
  invitation: {
    confirmed: false,
    title: 'Getting in touch',
    text: ['Tell us what you enjoy working on, where you’re based and what you’d like to learn next. We’d be interested to hear about a piece of work you’re proud of and the part you played in it.'],
  },
};
