import { bigNumber, brand, promises, sheetLabel, stats } from '@/lib/brand';

const [capability, mentality] = brand['secondary-slogan-parts'];
const plain = (text: string) => text.replace(/\.$/, '');

/* The secondary slogan as a two-column band: capability proved with figures, mentality proved with promises. */
export function SloganBand() {
  return (
    <section className="band be-surface-darkest" aria-label={brand['secondary-slogan']}>
      <div className="wrap">
        <div className="band-grid swipe">
          <div className="band-col be-surface-darkest">
            <span className="be-label">{sheetLabel(2, plain(capability))}</span>
            <h2 className="be-h1">{capability}</h2>
            <ul className="band-list">
              {stats.map((stat) => (
                <li key={stat.id}>
                  <span className="be-stat">{bigNumber(stat.value)} <span className="be-label">{stat.unit}</span></span>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="band-col be-surface-darkest">
            <span className="be-label">{sheetLabel(2, plain(mentality))}</span>
            <h2 className="be-h1 be-outline-text">{mentality}</h2>
            <ol className="band-list">
              {promises.map((promise, i) => (
                <li key={promise} className="band-promise">
                  <span className="be-data-l">{String(i + 1).padStart(2, '0')}</span>
                  <span className="be-h3">{promise}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
