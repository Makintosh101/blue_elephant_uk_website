/* Font loading. The fonts are downloaded when the site is built and served from our own domain,
   so no visitor's browser contacts Google.

   The family NAMES live in brand/tokens.json (font.family.*). This file is the one other place a font is named,
   because a font has to be loaded before it can be used. To change a font: change it in tokens.json AND here. */
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';

export const plexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });
export const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const fontVariables = `${plexSans.variable} ${plexMono.variable}`;
