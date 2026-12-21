import { bigNumber, brand, capability as figures, promiseDetails, promises, sheetLabel, siteCopy, stats } from '@/lib/brand';

const [capability, mentality] = brand['secondary-slogan-parts'];

function Promises({ row = false }: { row?: boolean }) {
  return (
    <ol className={`band-list${row ? ' band-list--row' : ''}`}>
      {promises.map((promise, i) => (
        <li key={promise} className="band-promise">
          <span className="be-data-l">{String(i + 1).padStart(2, '0')}</span>
          <span className="band-promise-text">
            <span className="be-h3">{promise}</span>
            {promiseDetails[i] ? <span>{promiseDetails[i]}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* The secondary slogan as a band: capability proved with figures, mentality proved with promises.
   Figures appear only once they are cleared for publication (brand/copy.json > capability); until then
   the band is the slogan and the three promises on their own. `intro` is a page's own paragraph under the slogan. */
export function SloganBand({ intro }: { intro?: string }) {
  if (stats.length === 0) {
    return (
      <section className="band be-surface-darkest" aria-label={brand['secondary-slogan']}>
        <div className="wrap">
          <div className="band-grid">
            <div className="band-col be-surface-darkest">
              <span className="be-label">{sheetLabel(2, siteCopy['promises-title'])}</span>
              <h2 className="be-h1">{capability} <span className="be-outline-text">{mentality}</span></h2>
              {intro ? <p className="be-lede">{intro}</p> : null}
              <Promises row />
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="band be-surface-darkest" aria-label={brand['secondary-slogan']}>
      <div className="wrap">
        {intro ? <p className="be-lede band-intro">{intro}</p> : null}
        <div className="band-grid swipe">
          <div className="band-col be-surface-darkest">
            <span className="be-label">{sheetLabel(2, figures.title)}</span>
            <h2 className="be-h1">{capability}</h2>
            <ul className="band-list">
              {stats.map((stat) => (
                <li key={stat.id}>
                  <span className="be-stat">{bigNumber(stat.value)} <span className="be-label">{stat.unit}</span></span>
                  {stat.label ? <span>{stat.label}</span> : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="band-col be-surface-darkest">
            <span className="be-label">{sheetLabel(2, siteCopy['promises-title'])}</span>
            <h2 className="be-h1 be-outline-text">{mentality}</h2>
            <Promises />
          </div>
        </div>
      </div>
    </section>
  );
}
