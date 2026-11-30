import type { ReactNode } from 'react';
/* Stand-in for next/link in the design sandbox: turns site addresses into the sandbox's views. */
const exact: Record<string, string> = {
  '/': 'home', '/services': 'services', '/markets': 'markets', '/work': 'work', '/venues': 'venues', '/equipment': 'equipment',
  '/equipment/kit-list': 'kit-list', '/equipment/ex-hire': 'equipment', '/about': 'about', '/contact': 'contact',
  '/careers': 'simple-page', '/privacy': 'simple-page', '/terms': 'simple-page', '/cookies': 'simple-page',
};
const prefix: [string, string][] = [['/services/', 'service'], ['/markets/', 'market'], ['/work/', 'project'], ['/venues/', 'venue'], ['/equipment/', 'item'], ['/about/', 'about']];
export const view = (href: string) => exact[href] ?? prefix.find(([p]) => href.startsWith(p))?.[1] ?? 'home';
export default function Link({ href, children, ...rest }: { href: string; children?: ReactNode; [key: string]: unknown }) {
  return <a href={`#${view(href)}`} {...rest}>{children}</a>;
}
