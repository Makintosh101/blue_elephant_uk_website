import Link from 'next/link';
import { actions, brand, primaryNav } from '@/lib/brand';
import { appLoginUrl, quotePath } from '@/lib/site';
import { ButtonLink } from './Button';
import { Logo } from './Logo';

function NavLinks() {
  return (
    <>
      {primaryNav.map((item) => (
        <Link key={item.href} href={item.href}>{item.label}</Link>
      ))}
      {appLoginUrl ? <a className="site-login" href={appLoginUrl}>{actions['client-login']}</a> : null}
    </>
  );
}

/* One header for every page: logo, main menu, the link to the App login and the quote button.
   On small screens the menu folds into a native <details> element, so it works without JavaScript. */
export function SiteHeader() {
  return (
    <header className="site-header be-surface-darkest">
      <div className="wrap">
        <Link className="site-home" href="/" aria-label={`${brand.name} home`}><Logo on="dark" /></Link>
        <nav className="site-nav" aria-label="Main"><NavLinks /></nav>
        <ButtonLink className="site-quote" href={quotePath}>{actions.quote}</ButtonLink>
        <details className="site-menu">
          <summary className="be-btn be-btn--ghost"><span className="burger" aria-hidden="true" /><span className="site-menu-label">{actions.menu}</span></summary>
          <nav className="site-menu-panel be-surface-darkest" aria-label="Main, small screens">
            <NavLinks />
            <ButtonLink href={quotePath}>{actions.quote}</ButtonLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
