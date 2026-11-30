import type { ReactNode } from 'react';
// Stand-in for next/link so components can be rendered to plain HTML without installing Next.js.
export default function Link({ href, children, ...rest }: { href: string; children?: ReactNode; [key: string]: unknown }) {
  return <a href={href} {...rest}>{children}</a>;
}
