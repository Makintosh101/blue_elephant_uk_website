'use client';

import { useEffect } from 'react';
import { initHeroIntro } from '@/lib/heroIntro';

/* Starts the home page intro (clean video, then the top bar and typed text on scroll). Renders nothing itself. */
export function HeroIntro() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero--intro');
    if (!hero) return;
    const intro = initHeroIntro(hero);
    return () => intro.destroy();
  }, []);
  return null;
}
