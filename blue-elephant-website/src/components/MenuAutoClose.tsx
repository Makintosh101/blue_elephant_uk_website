'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/* Closes the fold-away menus when the visitor moves to another page. Renders nothing itself. */
export function MenuAutoClose() {
  const pathname = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>('details.site-menu, details.mobile-menu').forEach((menu) => { menu.open = false; });
  }, [pathname]);
  return null;
}
