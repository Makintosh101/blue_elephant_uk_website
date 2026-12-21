/* Page sections: the building blocks every page template is assembled from.
   Each one is styled in src/styles/site.css using tokens only. Text comes in as props;
   shared wording is read from brand/copy.json through src/lib/brand.ts. */
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { copy, siteCopy } from '@/lib/brand';
import { PersonVideos } from './PersonVideos';

const two = (n: number) => String(n).padStart(2, '0');

/** Dimension line: the drafting mark that opens a page. A thin rule with a tick at each end and a mono label
    in a break in the middle. It takes the text colour of whatever it sits on. */
export function DimensionLine({ label }: { label: string }) {
  return (
    <div className="dimension">
      <span className="dimension-tick" aria-hidden="true" />
      <span className="dimension-rule" aria-hidden="true" />
      <span className="dimension-label be-label">{label}</span>
      <span className="dimension-rule" aria-hidden="true" />
      <span className="dimension-tick" aria-hidden="true" />
    </div>
  );
}

/** Opening band of a page. Dark grid; with `image` or `video` the media sits under the tint and grid.
    `intro` is for the home page only: the dimension line opens the showreel, and the title and children
    type or fade in on the first scroll (see src/lib/heroIntro.ts). */
export function PageHero({ label, title, lede, image, video, poster, children, size = 'page', intro = false }: {
  label: string; title: string; lede?: string; image?: string; video?: string; poster?: string; children?: ReactNode; size?: 'home' | 'page'; intro?: boolean;
}) {
  const media = (
    <>
      {video ? <video className="hero-bg" src={video} poster={poster} autoPlay muted loop playsInline aria-hidden="true" /> : null}
      {image && !video ? <img className="hero-bg" src={image} alt="" width={1800} height={900} /> : null}
      {image || video ? <div className="hero-tint be-grid" aria-hidden="true" /> : null}
    </>
  );
  const words = (
    <div className="wrap">
      {intro ? null : <DimensionLine label={label} />}
      <h1 className={size === 'home' ? 'be-display-xl' : 'be-display-l'} data-type={intro ? 34 : undefined}>{title}</h1>
      {lede ? <p className="be-lede">{lede}</p> : null}
      {children}
    </div>
  );
  const classes = `hero hero--${size} be-surface-darkest${image || video ? ' hero--media' : ' be-grid'}`;
  if (intro) {
    return (
      <section className={`${classes} hero--intro`}>
        <div className="hero-stage">
          {media}
          <div className="wrap hero-dim"><DimensionLine label={label} /></div>
          {words}
          <span className="hero-hint be-label" aria-hidden="true">{siteCopy['scroll-hint']}</span>
        </div>
      </section>
    );
  }
  return <section className={classes}>{media}{words}</section>;
}

/** A page section with a label, heading and optional link on the right. */
export function Section({ label, title, link, tone = 'page', id, children }: {
  label?: string; title?: string; link?: { href: string; label: string }; tone?: 'page' | 'paper' | 'dark' | 'darkest' | 'brand'; id?: string; children: ReactNode;
}) {
  const grid = tone === 'paper' || tone === 'brand' ? ' be-grid' : '';
  return (
    <section className={`section be-surface-${tone}${grid}`} id={id}>
      <div className="wrap">
        {title ? (
          <div className="section-head">
            <div>
              {label ? <span className="be-label">{label}</span> : null}
              <h2 className="be-h1">{title}</h2>
            </div>
            {link ? <Link className="be-link" href={link.href}>{link.label}</Link> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export type Tile = { label: string; href: string; text?: string };

/** Numbered index tiles: services, markets, categories. `swipe` (here and on the other grids) turns the grid into a
    sideways swipe row on phones; use it on the home page, where each section is a taster, not on index pages. */
export function TileGrid({ tiles, swipe = false }: { tiles: Tile[]; swipe?: boolean }) {
  return (
    <ul className={`tiles${swipe ? ' swipe' : ''}`}>
      {tiles.map((tile, i) => (
        <li key={tile.href + tile.label}>
          <Link className="tile" href={tile.href}>
            <span className="be-data">{two(i + 1)}</span>
            <span className="be-h3">{tile.label}</span>
            {tile.text ? <span className="tile-text">{tile.text}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export type Card = { title: string; href: string; image?: string; label: string; meta?: string; text?: string };

/** Photo cards: projects and venues. */
export function CardGrid({ cards, swipe = false }: { cards: Card[]; swipe?: boolean }) {
  return (
    <ul className={`cards${swipe ? ' swipe' : ''}`}>
      {cards.map((card) => (
        <li key={card.href + card.title}>
          <Link className="card be-raise" href={card.href}>
            {card.image
              ? <img src={card.image} alt="" width={1800} height={900} loading="lazy" />
              : <span className="card-plate be-surface-darkest be-grid" aria-hidden="true" />}
            <span className="card-body">
              <span className="be-label">{card.label}</span>
              <span className="be-h3">{card.title}</span>
              {card.text ? <span className="card-text">{card.text}</span> : null}
              {card.meta ? <span className="be-data">{card.meta}</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A ruled strip of facts in mono: client, venue, date, audience. */
export function MetaStrip({ cells }: { cells: [string, ReactNode][] }) {
  return (
    <dl className="meta">
      {cells.map(([k, v]) => (
        <div key={k}>
          <dt className="be-label">{k}</dt>
          <dd className="be-data-l">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Words beside a photo. The photo carries the hard offset shadow. */
export function Split({ title, children, image, flip = false, alt = '' }: { title: string; children: ReactNode; image: string; flip?: boolean; alt?: string }) {
  return (
    <div className={`split${flip ? ' split--flip' : ''}`}>
      <div className="split-text">
        <h2 className="be-h2">{title}</h2>
        {children}
      </div>
      <img className="split-img be-raise be-raise--lg" src={image} alt={alt} width={1800} height={900} loading="lazy" />
    </div>
  );
}

/** Running text at a readable width. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose">{children}</div>;
}

export function Chips({ items, current }: { items: string[]; current?: string }) {
  return (
    <ul className="chips" aria-label="Filter">
      {items.map((item) => (
        <li key={item}><button type="button" className="chip be-data" aria-pressed={item === current}>{item}</button></li>
      ))}
    </ul>
  );
}

export function Quotes({ quotes, swipe = false }: { quotes: { text: string; who: string }[]; swipe?: boolean }) {
  return (
    <ul className={`quotes${swipe ? ' swipe' : ''}`}>
      {quotes.map((q, i) => (
        <li key={i}>
          <figure className="quote be-card">
            <blockquote className="be-h3">{q.text}</blockquote>
            <figcaption className="be-data">{q.who}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export type Picture = { src: string; width: number; height: number };
export type Product = { ref?: string; label: string; name: string; image?: Picture; href: string; specs: [string, string][]; isNew?: boolean };

/** Equipment card. No prices: the website shows specifications only. A card without a picture keeps the grid plate.
    `heading` is the level of the card titles: one below the heading the grid sits under.
    The card carries no kit list button until the kit list works (docs/roadmap.md > Phase 4). */
export function ProductGrid({ products, swipe = false, heading: Heading = 'h3' }: { products: Product[]; swipe?: boolean; heading?: 'h2' | 'h3' | 'h4' }) {
  return (
    <ul className={`products${swipe ? ' swipe' : ''}`}>
      {products.map((p) => (
        <li key={p.ref ?? p.href}>
          <article className="product be-card">
            <Link className="product-img be-surface-paper be-grid" href={p.href} aria-label={p.name}>
              {p.image ? <Image src={p.image.src} alt="" width={p.image.width} height={p.image.height} sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 33vw" /> : null}
              {p.ref ? <span className="be-tag product-ref">{p.ref}</span> : null}
              {p.isNew ? <span className="be-tag be-tag--new product-new">{copy.labels.new}</span> : null}
            </Link>
            <div className="product-body">
              {p.label ? <span className="be-label">{p.label}</span> : null}
              <Heading className="be-h4 product-name"><Link href={p.href}>{p.name}</Link></Heading>
              {p.specs.length > 0 && (
                <div className="product-foot">
                  <dl className="product-specs">
                    {p.specs.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd className="be-data">{v}</dd></div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function SpecTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <div className="table-scroll">
      <table className="spec">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}><th scope="row">{k}</th><td className="be-data">{v}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type KitGroup = { name: string; rows: { item: string; qty: number; note?: string }[] };

export function KitList({ groups }: { groups: KitGroup[] }) {
  return (
    <div className="kit">
      {groups.map((group) => (
        <section key={group.name} className="kit-group be-card">
          <h3 className="kit-head be-h4">{group.name}<span className="be-data">{group.rows.length} items</span></h3>
          <ul>
            {group.rows.map((row) => (
              <li key={row.item}>
                <span className="kit-item">{row.item}{row.note ? <span className="kit-note">{row.note}</span> : null}</span>
                <span className="kit-qty be-data">× {row.qty}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function Field({ id, label, type = 'text', wide = false, placeholder }: { id: string; label: string; type?: string; wide?: boolean; placeholder?: string }) {
  return (
    <div className={`field${wide ? ' field--wide' : ''}`}>
      <label className="be-label" htmlFor={id}>{label}</label>
      {type === 'textarea'
        ? <textarea className="be-field" id={id} name={id} rows={5} placeholder={placeholder} />
        : <input className="be-field" id={id} name={id} type={type} placeholder={placeholder} />}
    </div>
  );
}

export type Person = { id?: string; name: string; title?: string; line?: string; photo?: Picture; video?: string };
/** A department and its people. A group with no name has no heading: people who have no department yet. */
export type Department = { name?: string; people: Person[] };

const initials = (name: string) => name.includes('[') ? '' : name.split(/\s+/).filter((w) => /^\p{L}/u.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// The portrait frame is upright (`photo.portrait-ratio`, 4:5) and at most this many pixels wide.
const frameRatio = 4 / 5;
const frameWidth = 340;

/* Portraits kept in this site are plain images. One sent by the App's API is at another address, so it goes through
   next/image, which fetches it on the server and serves it from this site's own address.
   A photo fills the frame and is cropped from the centre. One that is wider than the frame loses its sides, so it has
   to be fetched wider than the frame for its height to fill it: a 16:9 photo needs more than twice the frame's width. */
function Portrait({ photo, alt }: { photo: Picture; alt: string }) {
  if (photo.src.startsWith('/')) return <img src={photo.src} alt={alt} width={photo.width} height={photo.height} loading="lazy" />;
  const widen = Math.max(1, photo.width / photo.height / frameRatio);
  const sizes = `(max-width: 760px) ${Math.ceil(78 * widen)}vw, ${Math.ceil(frameWidth * widen)}px`;
  return <Image src={photo.src} alt={alt} width={photo.width} height={photo.height} sizes={sizes} />;
}

/** The team, grouped by department. Each person: portrait, name, and where supplied a job title and one line on what
    they do for the client. Portraits are cut-outs with the grid behind the person, in a frame with the offset shadow
    (`photo.*`); without one the card shows the person's initials.
    A short video plays over the still on hover or tap when supplied (src/lib/personVideo.ts). */
export function People({ departments }: { departments: Department[] }) {
  return (
    <div className="team">
      {departments.map((department, index) => {
        // Without a department heading the names sit one level up, directly under the section's heading.
        const Name = department.name ? 'h4' : 'h3';
        return (
        <section key={department.name ?? index} className={`team-group${department.name ? '' : ' team-group--open'}`} aria-labelledby={department.name ? `team-${index}` : undefined}>
          {department.name ? (
            <header className="team-head">
              <h3 className="be-h3" id={`team-${index}`}>{department.name}</h3>
              <span className="be-data">{two(department.people.length)}</span>
            </header>
          ) : null}
          <ul className="people swipe">
            {department.people.map((person, position) => (
              <li key={person.id ?? `${person.name}-${position}`} className="person">
                {person.photo && person.video ? (
                  <button
                    type="button"
                    className="person-photo"
                    data-video={person.video}
                    data-person-name={person.name}
                    data-label-play={siteCopy['person-play']}
                    data-label-stop={siteCopy['person-stop']}
                    aria-pressed="false"
                    aria-label={`${siteCopy['person-play']} ${person.name}`}
                  >
                    <Portrait photo={person.photo} alt="" />
                    <span className="person-cue" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="person-photo">
                    {person.photo
                      ? <Portrait photo={person.photo} alt={[person.name, person.title].filter(Boolean).join(', ')} />
                      : <span className="be-h2" aria-hidden="true">{initials(person.name)}</span>}
                  </div>
                )}
                <Name className="be-h4">{person.name}</Name>
                {person.title ? <span className="be-data person-title">{person.title}</span> : null}
                {person.line ? <p className="be-small person-line">{person.line}</p> : null}
              </li>
            ))}
          </ul>
        </section>
        );
      })}
      <PersonVideos />
    </div>
  );
}
