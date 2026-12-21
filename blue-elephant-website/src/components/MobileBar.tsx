import Link from 'next/link';
import { actions, primaryNav } from '@/lib/brand';
import { appLoginUrl, quotePath } from '@/lib/site';
import { ButtonLink } from './Button';

/* Phones only: a bar fixed to the bottom of the screen, within thumb reach, with the menu and the quote button.
   On phones the top of the page carries just the logo. Hidden on larger screens by site.css. */
export function MobileBar() {
  return (
    <div className="mobile-bar be-surface-darkest">
      <details className="mobile-menu">
        <summary className="be-btn be-btn--ghost">{actions.menu}</summary>
        <nav className="mobile-menu-panel be-surface-darkest" aria-label="Main, phone">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          {appLoginUrl ? <a href={appLoginUrl}>{actions['client-login']}</a> : null}
        </nav>
      </details>
      <ButtonLink href={quotePath}>{actions.quote}</ButtonLink>
    </div>
  );
}
