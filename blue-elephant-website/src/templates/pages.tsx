/* Page templates. Each page on the site is one of these, filled with content.
   In the design sandbox they are filled with src/content/sample.ts; in production (phase 3 and 4)
   they are filled from content files and the catalogue API. */
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ButtonLink } from '@/components/Button';
import { EquipmentSearch } from '@/components/EquipmentSearch';
import { CardGrid, Chips, Field, KitList, MetaStrip, PageHero, People, ProductGrid, Prose, Quotes, Section, SpecTable, Split, TileGrid, type Department, type Product } from '@/components/sections';
import { HeroIntro } from '@/components/HeroIntro';
import { SloganBand } from '@/components/SloganBand';
import { actions, bigNumber, brand, copy, legal, pageLabel, sheetLabel, siteCopy } from '@/lib/brand';
import { categoryPath, categorySections, equipmentPath, groupTrail, itemPath, type CatalogueCategory, type CatalogueIndex, type CatalogueItem } from '@/lib/catalogue';
import { quotePath } from '@/lib/site';
import * as sample from '@/content/sample';
import { hasProjectText, projectCard, projectMainPhoto, projectPhotos, relatedProjects, type Project, type ProjectPhoto } from '@/content/projects';
import { findVenue, publishedVenues, venueCard, venueMainPhoto, venueOtherCredits, venueProductionCount, venueProjects, venueSpaces, type Venue, type VenueCredit } from '@/content/venues';

const P = ({ children }: { children: ReactNode }) => <p className="be-body">{children}</p>;
const [capability, mentality] = brand['secondary-slogan-parts'];

// Missing details (blank or a [PLACEHOLDER]) are left out of a MetaStrip rather than shown empty.
const filled = (cells: [string, ReactNode][]) => cells.filter(([, value]) => typeof value !== 'string' || hasProjectText(value));

function PhotoGallery({ photos }: { photos: ProjectPhoto[] }) {
  return (
    <div className="project-gallery">
      {photos.map((photo) => (
        <figure key={photo.src}>
          <a className="project-photo be-raise" href={photo.src}>
            <img src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} loading="lazy" />
          </a>
          <figcaption className="be-body">
            {photo.caption}
            {hasProjectText(photo.credit) && <span className="project-credit be-small">{photo.credit}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function HomeTemplate() {
  return (
    <>
      <HeroIntro />
      <PageHero intro size="home" label={sheetLabel(1, siteCopy['hero-label'])} title={brand.slogan} video={sample.media.loop} poster={sample.media.poster}>
        <p className="hero-sub be-h2" data-type={22}><span>{capability}</span><span>{mentality}</span></p>
        <p className="be-lede" data-reveal>{brand['supporting-line']}</p>
        <div className="actions" data-reveal>
          <ButtonLink href={quotePath} size="lg" raise="white">{actions.quote}</ButtonLink>
          <ButtonLink href="/work" variant="ghost" size="lg">{actions['see-work']}</ButtonLink>
        </div>
      </PageHero>
      <SloganBand />
      <Section label={sheetLabel(3, 'Services')} title="What we do" link={{ href: '/services', label: 'All services' }}>
        <TileGrid tiles={sample.services} swipe />
      </Section>
      <Section tone="paper" label={sheetLabel(4, 'Work')} title="Recent productions" link={{ href: '/work', label: actions['all-work'] }}>
        <CardGrid cards={sample.projects.slice(0, 3)} swipe />
      </Section>
      <Section label={sheetLabel(5, 'Markets')} title="Who we work with" link={{ href: '/markets', label: 'All markets' }}>
        <TileGrid tiles={sample.markets} swipe />
      </Section>
      <Section tone="paper" label={sheetLabel(6, 'Equipment hire')} title="Hire the kit we use" link={{ href: '/equipment', label: 'Browse equipment' }}>
        <ProductGrid products={sample.products.slice(0, 3)} swipe />
        <p className="be-small">{legal['kit-list']}</p>
      </Section>
      <Section label={sheetLabel(7, 'Clients')} title="What our clients say">
        <Quotes quotes={sample.quotes} swipe />
      </Section>
    </>
  );
}

export function IndexTemplate({ label, title, lede, tiles }: { label: string; title: string; lede: string; tiles: sample.TileList }) {
  return (
    <>
      <PageHero label={label} title={title} lede={lede} />
      <Section><TileGrid tiles={tiles} /></Section>
      <Section tone="paper" title="Recent productions" link={{ href: '/work', label: actions['all-work'] }}>
        <CardGrid cards={sample.projects.slice(0, 3)} />
      </Section>
    </>
  );
}

/** One service or one market: what it is, how we do it, the work that proves it. */
export function DetailTemplate({ kind, name, image }: { kind: 'Service' | 'Market'; name: string; image: string }) {
  return (
    <>
      <PageHero label={`${kind} / ${name}`} title={name} lede={`[One sentence on what Blue Elephant delivers for ${name.toLowerCase()}, in plain words.]`} image={image}>
        <div className="actions"><ButtonLink href={quotePath} size="lg" raise="white">{actions.quote}</ButtonLink></div>
      </PageHero>
      <Section>
        <Split title="[What we deliver]" image={sample.media.screens}>
          <P>[Two or three sentences on the approach: how the team plans it, what a client can expect, and what makes the result reliable.]</P>
          <P>[A second short paragraph with specifics: typical systems, crew roles, scale of events covered.]</P>
        </Split>
        <Split title="[How we work with you]" image={sample.media.gala} flip>
          <P>[Two or three sentences on the process from brief to show day, tied to the three promises.]</P>
        </Split>
      </Section>
      <Section tone="paper" title="Related productions" link={{ href: '/work', label: actions['all-work'] }}>
        <CardGrid cards={sample.projects.slice(0, 3)} />
      </Section>
      <Section title={kind === 'Service' ? 'Kit we use' : 'Services we bring'}>
        {kind === 'Service' ? <ProductGrid products={sample.products.slice(0, 3)} /> : <TileGrid tiles={sample.services} />}
      </Section>
    </>
  );
}

export function WorkTemplate() {
  return (
    <>
      <PageHero label={sheetLabel(1, 'Work')} title="Our work" lede="[One sentence introducing the range of productions.]" />
      <Section>
        <Chips items={['All', ...brand.sectors]} current="All" />
        <CardGrid cards={sample.projects} />
      </Section>
    </>
  );
}

export function ProjectTemplate({ project }: { project?: Project } = {}) {
  if (project) return <CaseStudyTemplate project={project} />;
  return (
    <>
      <PageHero label="Work / Corporate & Conference" title="[Project name]" lede="[One line about the result.]" image={sample.media.cop28} />
      <Section>
        <MetaStrip cells={[['Client', '[CLIENT]'], ['Venue', '[VENUE]'], ['Date', '[MONTH YEAR]'], ['Audience', '[N]']]} />
        <div className="cols">
          <div><h2 className="be-h2">The brief</h2><P>[What the client needed, in one or two sentences.]</P></div>
          <div><h2 className="be-h2">What we delivered</h2><P>[The system, the crew and the result, in one or two sentences.]</P><Chips items={['Video', 'Lighting', 'Audio']} /></div>
        </div>
      </Section>
      <Section tone="paper" title="Event photos">
        <P>[Add approved event photos here. Supply a caption and useful alt text for each image, plus the photographer credit.]</P>
        <Split title="[Photo detail]" image={sample.media.screens} alt="[Describe what this photo shows.]">
          <P>[A caption-length note on what this photo shows and why it mattered.]</P>
        </Split>
      </Section>
      <Section tone="paper" title="More productions" link={{ href: '/work', label: actions['all-work'] }}>
        <CardGrid cards={sample.projects.slice(1, 4)} />
      </Section>
    </>
  );
}

function CaseStudyTemplate({ project }: { project: Project }) {
  const photos = projectPhotos(project);
  const highlights = (project.highlights ?? []).filter(({ title, text }) => hasProjectText(title) && hasProjectText(text));
  const equipment = (project.equipment ?? []).filter(({ name, quantity, role }) =>
    hasProjectText(name) && hasProjectText(quantity) && hasProjectText(role));
  const quotes = (project.feedback ?? []).filter(({ text, who }) => hasProjectText(text) && hasProjectText(who));
  const film = project.film && hasProjectText(project.film.src) && hasProjectText(project.film.poster) && hasProjectText(project.film.title)
    ? project.film : undefined;
  const related = relatedProjects(project).map(projectCard);
  const venue = findVenue(project.venueSlug);
  const spaces = (venue?.spaces ?? []).filter(({ id }) => project.spaces?.includes(id)).map(({ name }) => name);
  return (
    <>
      <PageHero label={`Work / ${project.market}`} title={project.title} lede={project.summary} image={projectMainPhoto(project)?.src} />
      <Section>
        <MetaStrip cells={filled([
          ['Client / agency', project.client],
          ['Venue', venue ? <Link className="be-link" href={`/venues/${venue.slug}`}>{project.venue}</Link> : project.venue],
          [spaces.length === 1 ? 'Space' : 'Spaces', spaces.join(', ')],
          ['Date', project.date],
          ['Audience', project.audience],
        ])} />
        <div className="cols">
          <div><h2 className="be-h2">The brief</h2><P>{project.brief}</P></div>
          <div><h2 className="be-h2">What we delivered</h2><P>{project.delivered}</P></div>
        </div>
        {project.services.length > 0 && <nav aria-label="Project services">
          <ul className="project-services">
            {project.services.map((service) => (
              <li key={service}><Link className="be-link" href={`/services/${sample.slug(service)}`}>{service}</Link></li>
            ))}
          </ul>
        </nav>}
        {project.facts.length > 0 && <MetaStrip cells={project.facts} />}
      </Section>
      {film && <Section tone="darkest" title="Event film">
        <figure className="project-film">
          {/* Plays only on request: preload none, so the poster is the only download until then. */}
          <video className="project-film-player be-raise be-raise--md" controls preload="none" playsInline
            poster={film.poster} width={1920} height={1080} aria-label={film.title}>
            <source src={film.src} type="video/mp4" />
            {hasProjectText(film.captions) && <track kind="captions" src={film.captions} srcLang="en" label="English" default />}
          </video>
          <figcaption className="be-body">
            {film.title}
            {hasProjectText(film.duration) && <span className="be-data">{film.duration}</span>}
          </figcaption>
        </figure>
      </Section>}
      {photos.length > 0 && <Section tone="paper" title="Event photos">
        {hasProjectText(project.galleryNote) && <P>{project.galleryNote}</P>}
        <PhotoGallery photos={photos} />
      </Section>}
      {(highlights.length > 0 || equipment.length > 0) && <Section title="Equipment and technical highlights">
        {highlights.length > 0 && <div className="cols">
          {highlights.map((highlight) => (
            <div key={highlight.title}><h3 className="be-h3">{highlight.title}</h3><P>{highlight.text}</P></div>
          ))}
        </div>}
        {equipment.length > 0 && <div className="table-scroll" tabIndex={0} role="region" aria-label="Project equipment">
          <table className="spec project-equipment">
            <caption className="be-h3">Equipment used</caption>
            <thead><tr><th scope="col">Equipment</th><th scope="col">Quantity</th><th scope="col">Role on the project</th></tr></thead>
            <tbody>
              {equipment.map((item) => (
                <tr key={item.name}><th scope="row">{item.name}</th><td className="be-data">{item.quantity}</td><td>{item.role}</td></tr>
              ))}
            </tbody>
          </table>
        </div>}
        {equipment.length > 0 && hasProjectText(project.equipmentNote) && <p className="be-small">{project.equipmentNote}</p>}
      </Section>}
      {quotes.length > 0 && <Section title="Client and team feedback"><Quotes quotes={quotes} /></Section>}
      <Section tone="paper" title={related.length ? 'More productions' : undefined} link={{ href: '/work', label: actions['all-work'] }}>
        {related.length > 0 && <CardGrid cards={related} />}
        <div className="actions"><ButtonLink href={quotePath}>{actions.quote}</ButtonLink></div>
      </Section>
    </>
  );
}

export function VenuesTemplate() {
  const partners = publishedVenues.filter(({ relationship }) => relationship);
  const others = publishedVenues.filter(({ relationship }) => !relationship);
  return (
    <>
      <PageHero label={sheetLabel(1, 'Venues')} title="Venue services and partners" lede="[One sentence on what Blue Elephant offers venues as an in-house or preferred technical partner.]" />
      <Section>
        <Split title="Our venue service offering" image={sample.media.gala}>
          <P>[Two or three sentences on the service: on-site team, installed systems, support for the venue's own clients.]</P>
          <div className="actions"><ButtonLink href={quotePath} raise="ink">{actions.quote}</ButtonLink></div>
        </Split>
      </Section>
      {partners.length > 0 && <Section tone="paper" title="Venue partners"><CardGrid cards={partners.map(venueCard)} /></Section>}
      {others.length > 0 && <Section tone={partners.length ? 'page' : 'paper'} title="More venues we’ve worked in"><CardGrid cards={others.map(venueCard)} /></Section>}
    </>
  );
}

// The jobs in one space. Case studies link to their own page; credits carry their own notes and photos.
function VenueJobs({ title, projects = [], credits = [] }: { title?: string; projects?: Project[]; credits?: VenueCredit[] }) {
  const Heading = title ? 'h4' : 'h3';
  return (
    <div className="venue-space">
      {title && <h3 className="be-h2">{title}</h3>}
      <ul className="venue-jobs">
        {projects.map((project) => (
          <li key={project.slug}>
            <Heading className="be-h3"><Link className="be-link" href={`/work/${project.slug}`}>{project.title}</Link></Heading>
            {hasProjectText(project.date) && <span className="be-data">{project.date}</span>}
          </li>
        ))}
        {credits.map((credit) => {
          const photos = (credit.photos ?? []).filter(({ src, caption }) => hasProjectText(src) && hasProjectText(caption));
          return (
            <li key={credit.title}>
              <Heading className="be-h3">{credit.title}</Heading>
              {hasProjectText(credit.date) && <span className="be-data">{credit.date}</span>}
              {hasProjectText(credit.text) && <P>{credit.text}</P>}
              {hasProjectText(credit.credits) && <p className="be-small">{credit.credits}</p>}
              {photos.length > 0 && <PhotoGallery photos={photos} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function VenuePage({ venue }: { venue: Venue }) {
  const spaces = venueSpaces(venue);
  const others = venueOtherCredits(venue);
  const projects = venueProjects(venue);
  const moreVenues = publishedVenues.filter(({ slug }) => slug !== venue.slug).slice(0, 3).map(venueCard);
  const { relationship } = venue;
  const about = (venue.about ?? []).filter(({ title, text }) => hasProjectText(title) && hasProjectText(text));
  const hasJobs = spaces.length + others.length > 0;
  const projectsTone = hasJobs ? 'page' : 'paper';
  const lastTone = (projects.length ? projectsTone : hasJobs ? 'paper' : 'page') === 'paper' ? 'page' : 'paper';
  return (
    <>
      <PageHero label={`Venues / ${venue.city}`} title={venue.name} lede={venue.intro} image={venueMainPhoto(venue)?.src} />
      <Section>
        <MetaStrip cells={filled([
          ['Location', venue.location ?? venue.city],
          ['Our role', relationship?.title ?? ''],
          [spaces.length === 1 ? 'Space worked in' : 'Spaces worked in', spaces.length ? String(spaces.length) : ''],
          ['Productions', String(venueProductionCount(venue))],
        ])} />
        {((relationship && hasProjectText(relationship.text)) || about.length > 0) && <div className="cols">
          {relationship && hasProjectText(relationship.text) && <div>
            <h2 className="be-h2">{relationship.title}</h2>
            <P>{relationship.text}</P>
            {relationship.source && <p className="be-small"><a className="be-link" href={relationship.source.href}>{relationship.source.label}</a></p>}
          </div>}
          {about.map(({ title, text }) => <div key={title}><h2 className="be-h2">{title}</h2><P>{text}</P></div>)}
        </div>}
      </Section>
      {hasJobs && <Section tone="paper" title={spaces.length ? 'Spaces we have worked in' : 'Work at this venue'}>
        {spaces.map(({ space, projects: spaceProjects, credits }) => (
          <VenueJobs key={space.id} title={space.name} projects={spaceProjects} credits={credits} />
        ))}
        {others.length > 0 && <VenueJobs title={spaces.length ? 'Also at this venue' : undefined} credits={others} />}
      </Section>}
      {projects.length > 0 && <Section tone={projectsTone} title="Productions at this venue"><CardGrid cards={projects.map(projectCard)} /></Section>}
      <Section tone={lastTone} title={moreVenues.length ? 'More venues' : undefined} link={{ href: '/venues', label: 'All venues' }}>
        {moreVenues.length > 0 && <CardGrid cards={moreVenues} />}
        <div className="actions"><ButtonLink href={quotePath}>{actions.quote}</ButtonLink></div>
      </Section>
    </>
  );
}

export function VenueTemplate({ venue }: { venue?: Venue } = {}) {
  if (venue) return <VenuePage venue={venue} />;
  return (
    <>
      <PageHero label="Venues / [City]" title="[Venue name]" lede="[One sentence on the venue and Blue Elephant's role there.]" image={sample.media.gala} />
      <Section>
        <MetaStrip cells={[['Rooms', '[N]'], ['Largest room', '[N] guests'], ['Access', '[LOADING DETAILS]'], ['Power', '[SUPPLY]']]} />
        <div className="cols">
          <div><h2 className="be-h2">Working in this venue</h2><P>[What an event organiser should know: rigging points, access times, installed kit.]</P></div>
          <div><h2 className="be-h2">Rooms</h2><SpecTable rows={[['[Room name]', '[N] guests'], ['[Room name]', '[N] guests'], ['[Room name]', '[N] guests']]} /></div>
        </div>
      </Section>
      <Section tone="paper" title="Productions at this venue"><CardGrid cards={sample.projects.slice(0, 3)} /></Section>
    </>
  );
}

const equipmentLabel = pageLabel(equipmentPath);
const itemCount = (count: number) => `${bigNumber(count)} ${count === 1 ? 'item' : 'items'}`;

/* A catalogue item as an equipment card. `label` names where the item sits; it is left off under a heading that already says so. */
function itemCard(index: CatalogueIndex, item: CatalogueItem, labelled = true): Product {
  const [picture] = item.images;
  const place = [index.categories.get(item.category), ...groupTrail(index, item.group).slice(-1)].flatMap((entry) => entry?.name ?? []);
  return {
    label: labelled ? place.join(' / ') : '',
    name: item.name,
    href: itemPath(item),
    image: picture ? { src: picture.url, width: picture.width, height: picture.height } : undefined,
    specs: item.specs.map(({ label, value }) => [label, value]),
  };
}

/** The catalogue's front page: search, then one tile per category. */
export function EquipmentTemplate({ index }: { index: CatalogueIndex }) {
  const tiles = index.catalogue.categories.map((category) => ({
    label: category.name, href: categoryPath(category.slug), text: itemCount(index.itemsByCategory.get(category.slug)?.length ?? 0),
  }));
  return (
    <>
      <PageHero label={sheetLabel(1, equipmentLabel)} title={equipmentLabel} lede="[One sentence on the range: the same kit Blue Elephant uses on its own productions.]" />
      <Section tone="paper"><EquipmentSearch label={actions.search} /></Section>
      <Section title="Categories" link={{ href: `${equipmentPath}/ex-hire`, label: siteCopy['ex-hire-title'] }}>
        <TileGrid tiles={tiles} />
        <p className="be-small">{legal['kit-list']}</p>
      </Section>
    </>
  );
}

/** One category: every item in it, under the catalogue's own groups. Groups organise the page; they are never part of an address. */
export function CategoryTemplate({ index, category }: { index: CatalogueIndex; category: CatalogueCategory }) {
  const { ungrouped, sections } = categorySections(index, category.slug);
  const cards = (items: CatalogueItem[]) => items.map((item) => itemCard(index, item, false));
  return (
    <>
      <PageHero label={`${equipmentLabel} / ${category.name}`} title={category.name} />
      <Section tone="paper">
        {sections.length > 1 && (
          <nav aria-label={`${category.name} groups`}>
            <ul className="chips">
              {sections.map(({ group }) => <li key={group.slug}><a className="chip be-data" href={`#${group.slug}`}>{group.name}</a></li>)}
            </ul>
          </nav>
        )}
        <div className="catalogue">
          {ungrouped.length > 0 && <ProductGrid products={cards(ungrouped)} heading="h2" />}
          {sections.map(({ group, items, nested, count }) => (
            <section key={group.slug} className="catalogue-group" id={group.slug} aria-labelledby={`${group.slug}-title`}>
              <header className="catalogue-head">
                <h2 className="be-h2" id={`${group.slug}-title`}>{group.name}</h2>
                <span className="be-data">{itemCount(count)}</span>
              </header>
              {items.length > 0 && <ProductGrid products={cards(items)} />}
              {nested.map((entry) => (
                <div key={entry.group.slug} className="catalogue-sub" id={entry.group.slug}>
                  <div className="catalogue-sub-head">
                    {entry.within.length > 0 && <span className="be-label">{entry.within.map(({ name }) => name).join(' / ')}</span>}
                    <h3 className="be-h3">{entry.group.name}</h3>
                  </div>
                  <ProductGrid products={cards(entry.items)} heading="h4" />
                </div>
              ))}
            </section>
          ))}
        </div>
        <p className="be-small">{legal['kit-list']}</p>
      </Section>
    </>
  );
}

/** One item. Only what the catalogue holds is shown: no picture, description or specification means no such block. */
export function ItemTemplate({ index, item }: { index: CatalogueIndex; item: CatalogueItem }) {
  const category = index.categories.get(item.category);
  const trail = groupTrail(index, item.group);
  const [picture, ...morePictures] = item.images;
  const paragraphs = (item.description ?? '').split(/\n\s*\n/).map((text) => text.trim()).filter(Boolean);
  const related = item.related.flatMap((slug) => index.items.get(slug) ?? []);
  return (
    <>
      <PageHero label={[equipmentLabel, category?.name].filter(Boolean).join(' / ')} title={item.name} />
      <Section>
        <div className="cols">
          {picture && (
            <div>
              <div className="item-img be-surface-paper be-grid be-raise be-raise--lg">
                <Image src={picture.url} alt={picture.alt} width={picture.width} height={picture.height} sizes="(max-width: 760px) 100vw, 50vw" preload />
              </div>
              {morePictures.length > 0 && (
                <ul className="item-thumbs">
                  {morePictures.map((image, position) => (
                    <li key={image.url}>
                      <a className="be-surface-paper be-grid" href={image.url} aria-label={`${item.name}, picture ${position + 2}`}>
                        <Image src={image.url} alt="" width={image.width} height={image.height} sizes="(max-width: 760px) 33vw, 160px" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="crumbs be-label">
                <li><Link className="be-link" href={equipmentPath}>{equipmentLabel}</Link></li>
                {category && <li><Link className="be-link" href={categoryPath(category.slug)}>{category.name}</Link></li>}
                {trail.map((group, position) => (
                  <li key={group.slug}>
                    {/* The outermost group and the item's own group always have a section on the category page. */}
                    {position === 0 || position === trail.length - 1
                      ? <Link className="be-link" href={`${categoryPath(item.category)}#${group.slug}`}>{group.name}</Link>
                      : group.name}
                  </li>
                ))}
              </ol>
            </nav>
            {paragraphs.map((text, position) => <p key={position} className="be-body item-text">{text}</p>)}
            <div className="actions">
              <ButtonLink href="/equipment/kit-list" size="lg" raise="ink">{actions['add-to-kit']}</ButtonLink>
              <ButtonLink href={quotePath} variant="outline" size="lg">{actions.quote}</ButtonLink>
            </div>
            <p className="be-small">{legal['kit-list']}</p>
            {item.specs.length > 0 && <SpecTable rows={item.specs.map(({ label, value }) => [label, value])} />}
          </div>
        </div>
      </Section>
      {related.length > 0 && <Section tone="paper" title="Often hired with"><ProductGrid products={related.map((entry) => itemCard(index, entry))} /></Section>}
    </>
  );
}

function QuoteForm() {
  return (
    <form className="form">
      <Field id="name" label="Your name" /><Field id="company" label="Company" />
      <Field id="email" label="Email" type="email" /><Field id="phone" label="Phone" type="tel" />
      <Field id="event" label="Event name" /><Field id="venue" label="Venue" />
      <Field id="dates" label="Dates" placeholder="5 November 2026" /><Field id="guests" label="Audience size" />
      <Field id="notes" label="Tell us about the event" type="textarea" wide />
      <div className="field--wide"><button className="be-btn be-btn--primary be-btn--lg be-raise be-raise--ink" type="submit">{actions.quote}</button></div>
    </form>
  );
}

export function KitListTemplate() {
  return (
    <>
      <PageHero label="Equipment hire / Kit list" title="Your kit list" lede={legal['kit-list']} />
      <Section tone="paper">
        <div className="cols">
          <div><KitList groups={sample.kit} /><ButtonLink href="/equipment" variant="outline">Add more equipment</ButtonLink></div>
          <div><h2 className="be-h2">Send it for a quote</h2><QuoteForm /><p className="be-small">{legal.availability}</p></div>
        </div>
      </Section>
    </>
  );
}

export function AboutTemplate({ departments }: { departments: Department[] }) {
  return (
    <>
      <PageHero label={sheetLabel(1, 'About')} title="About Blue Elephant" lede={brand['supporting-line']} image={sample.media.party} />
      <Section>
        <Split title="[Who we are]" image={sample.media.hall}>
          <P>[Two or three sentences on the company: when it started, what it does, the scale it works at.]</P>
          <P>[A second paragraph on how the team works, tied to the three promises.]</P>
        </Split>
      </Section>
      <SloganBand />
      <Section tone="paper" title="Team"><People departments={departments} /></Section>
      <Section title="What's important to us">
        <div className="cols">
          <div><h3 className="be-h3">Sustainability</h3><P>[The commitment, with something measurable.]</P></div>
          <div><h3 className="be-h3">Social commitments</h3><P>[The commitment, with something measurable.]</P></div>
        </div>
      </Section>
    </>
  );
}

export function TeamTemplate({ departments }: { departments: Department[] }) {
  return (
    <>
      <PageHero label="About / Team" title="Our team" lede="[One sentence on the team: its size, experience and how it works.]" image={sample.media.party} />
      <Section tone="paper" title="Team"><People departments={departments} /></Section>
      <Section>
        <Split title="[Working at Blue Elephant]" image={sample.media.hall}>
          <P>[Two or three sentences on the crew, the culture and the standards the team holds itself to.]</P>
          <div className="actions"><ButtonLink href="/careers" variant="outline">{pageLabel('/careers')}</ButtonLink></div>
        </Split>
      </Section>
    </>
  );
}

export function ValuesTemplate() {
  return (
    <>
      <PageHero label="About / Values" title="What's important to us" lede="[One sentence on the commitments Blue Elephant makes beyond the show.]" image={sample.media.gala} />
      <Section>
        <Split title="Sustainability" image={sample.media.screens}>
          <P>[The commitment, with something measurable: energy, transport, reuse of kit and materials.]</P>
          <P>[What has already been done, and what is next, with dates.]</P>
        </Split>
        <Split title="Social commitments" image={sample.media.party} flip>
          <P>[The commitment, with something measurable: training, local hiring, community work.]</P>
        </Split>
      </Section>
      <SloganBand />
    </>
  );
}

export function GuidesTemplate() {
  return (
    <>
      <PageHero label={sheetLabel(1, 'Guides')} title="Guides" lede="[One sentence on what the guides cover: planning events, choosing kit, working with venues.]" />
      <Section><CardGrid cards={sample.guides} /></Section>
    </>
  );
}

export function GuideTemplate() {
  return (
    <>
      <PageHero label="Guides / [Topic]" title="[Guide title]" lede="[One line on what this guide helps the reader do.]" image={sample.media.screens} />
      <Section>
        <Prose>
          <P>[The opening paragraph: who this guide is for and what it answers.]</P>
          <h2 className="be-h3">[Section heading]</h2>
          <P>[Article wording supplied by Blue Elephant. Running text is kept to a comfortable reading width.]</P>
          <h2 className="be-h3">[Section heading]</h2>
          <P>[More wording, with practical detail an event organiser can act on.]</P>
        </Prose>
      </Section>
      <Section tone="paper" title="More guides" link={{ href: '/guides', label: 'All guides' }}>
        <CardGrid cards={sample.guides} />
      </Section>
    </>
  );
}

export function ContactTemplate() {
  return (
    <>
      <PageHero label={sheetLabel(1, 'Contact')} title={siteCopy['footer-cta']} lede="[One sentence on how quickly the team replies.]" />
      <Section tone="paper">
        <div className="cols">
          <div><QuoteForm /></div>
          <div>
            <h2 className="be-h2">Find us</h2>
            <SpecTable rows={[['Address', '[ADDRESS]'], ['Phone', '[PHONE]'], ['Email', '[EMAIL]'], ['Hours', '[HOURS]']]} />
            <P>Already a client? Use {actions['client-login']} at the top of the page to reach your portal.</P>
          </div>
        </div>
      </Section>
    </>
  );
}

export function SimpleTemplate({ title }: { title: string }) {
  return (
    <>
      <PageHero label="Blue Elephant" title={title} />
      <Section>
        <Prose>
          <h2 className="be-h3">[Section heading]</h2>
          <P>[Legal or policy wording supplied by Blue Elephant. This template is used for Privacy, Terms, Cookie policy and Careers.]</P>
          <h2 className="be-h3">[Section heading]</h2>
          <P>[More wording. Running text is kept to a comfortable reading width.]</P>
        </Prose>
      </Section>
    </>
  );
}
