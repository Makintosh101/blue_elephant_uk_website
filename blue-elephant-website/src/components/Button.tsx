import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'strong' | 'outline' | 'ghost';
type Raise = 'none' | 'brand' | 'ink' | 'white';

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: 'md' | 'lg';
  /** Hard offset shadow. Only for the main action in a section. */
  raise?: Raise;
  className?: string;
};

const classes = ({ variant = 'primary', size = 'md', raise = 'none', className = '' }: Omit<Props, 'href' | 'children'>) =>
  ['be-btn', `be-btn--${variant}`, size === 'lg' ? 'be-btn--lg' : '', raise === 'none' ? '' : 'be-raise', raise === 'ink' || raise === 'white' ? `be-raise--${raise}` : '', className]
    .filter(Boolean)
    .join(' ');

/** A link that looks like a button. Internal addresses use the router; anything else is a plain link. */
export function ButtonLink({ href, children, ...style }: Props) {
  const internal = href.startsWith('/');
  return internal ? (
    <Link className={classes(style)} href={href}>{children}</Link>
  ) : (
    <a className={classes(style)} href={href}>{children}</a>
  );
}
