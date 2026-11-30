import { ButtonLink } from '@/components/Button';
import { actions, siteCopy } from '@/lib/brand';
import { quotePath } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="page-simple be-surface-paper be-grid">
      <div className="wrap">
        <h1 className="be-h1">{siteCopy['not-found-title']}</h1>
        <p className="be-lede">{siteCopy['not-found-body']}</p>
        <div className="actions">
          <ButtonLink href="/" size="lg" raise="ink">{siteCopy['home-link']}</ButtonLink>
          <ButtonLink href={quotePath} variant="outline" size="lg">{actions.quote}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
