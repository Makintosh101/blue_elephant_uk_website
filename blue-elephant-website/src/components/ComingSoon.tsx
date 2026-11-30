import { actions, siteCopy } from '@/lib/brand';
import { quotePath } from '@/lib/site';
import { ButtonLink } from './Button';

/* Placeholder for a section that is not built yet. Placeholder pages are kept out of search engines
   (each sets robots noindex) and out of the sitemap. Replace with the real page template in phase 3 or 4. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="page-simple be-surface-paper be-grid">
      <div className="wrap">
        <h1 className="be-h1">{title}</h1>
        <p className="be-h3">{siteCopy['coming-soon-title']}</p>
        <p className="be-lede">{siteCopy['coming-soon-body']}</p>
        <div className="actions">
          <ButtonLink href={quotePath} size="lg" raise="ink">{actions.quote}</ButtonLink>
          <ButtonLink href="/" variant="outline" size="lg">{siteCopy['home-link']}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
