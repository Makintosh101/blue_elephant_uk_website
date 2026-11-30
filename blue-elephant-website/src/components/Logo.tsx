import { brand } from '@/lib/brand';

/* The close-pair logo with the name. `on` says what it sits on:
   dark surfaces, photos and video take the white name; light surfaces take the Ink name.
   Never place it straight on Electric (see brand/guidelines/01-foundations.md). */
export function Logo({ on = 'dark', className = 'site-logo' }: { on?: 'dark' | 'light'; className?: string }) {
  const src = on === 'dark' ? '/brand/logo-white-name.png' : '/brand/logo-ink-name.png';
  // eslint-disable-next-line @next/next/no-img-element -- a small static logo; swap for an SVG when vector artwork arrives
  return <img className={className} src={src} alt={brand.name} width={1830} height={458} />;
}
