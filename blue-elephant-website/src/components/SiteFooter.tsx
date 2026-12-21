import Link from 'next/link';
import { actions, brand, copyrightLine, footerNav, primaryNav, siteCopy } from '@/lib/brand';
import { appLoginUrl, quotePath } from '@/lib/site';
import { ButtonLink } from './Button';
import { Logo } from './Logo';

/* Every page ends the same way: one closing line, the enquiry button, the logo with the main slogan, and the links. */
export function SiteFooter() {
  return (
    <footer className="site-footer be-surface-darkest">
      <div className="wrap">
        <div className="footer-cta">
          <p className="be-display-l">{siteCopy['footer-cta']}</p>
          <ButtonLink href={quotePath} size="lg" raise="white">{actions.talk}</ButtonLink>
        </div>
        <div className="footer-cols">
          <div className="footer-brand">
            <Logo on="dark" />
            <p className="be-label">{brand['slogan-lines'].map((line) => <span key={line}>{line}</span>)}</p>
          </div>
          <nav className="footer-links" aria-label={siteCopy['footer-nav-label']}>
            <span className="be-label">{siteCopy['footer-nav-label']}</span>
            {primaryNav.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
          <nav className="footer-links" aria-label={siteCopy['footer-company-label']}>
            <span className="be-label">{siteCopy['footer-company-label']}</span>
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
          <div className="footer-links">
            <span className="be-label">{siteCopy['footer-clients-label']}</span>
            {appLoginUrl ? <a href={appLoginUrl}>{actions['client-login']}</a> : null}
            <Link href={quotePath}>{actions.quote}</Link>
          </div>
        </div>
        <p className="footer-base be-data">{copyrightLine(new Date().getFullYear())}</p>
      </div>
    </footer>
  );
}
