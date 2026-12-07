/* Home page intro. On landing the visitor sees the showreel under the grid, with the logo, menu button and
   dimension line over it. On the first scroll the full top bar appears and the headline types onto the page; back at the very top the page returns to the clean video.

   Plain browser code with no framework, so the live site (through HeroIntro.tsx) and the design sandbox run the same file.
   The words are always in the page for search engines and screen readers; only their visibility is animated.
   Visitors who ask their device for reduced motion get the same clean landing, but the text appears at once
   instead of typing. With no JavaScript the normal page shows, with everything visible.

   Phones have their own concept and do not run the intro: the showreel sits in the top half of the screen with the
   headline and quote button visible at once (styled in site.css). This file only marks the page as the home page
   (html[data-home]) so the phone layout can float the logo over the video. */

export type HeroIntro = { destroy(): void };

export function initHeroIntro(hero: HTMLElement): HeroIntro {
  const root = document.documentElement;
  root.dataset.home = '1';
  const phone = window.matchMedia('(max-width: 760px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const typed = Array.from(hero.querySelectorAll<HTMLElement>('[data-type]'));
  const reveals = Array.from(hero.querySelectorAll<HTMLElement>('[data-reveal]'));
  const header = document.querySelector<HTMLElement>('.site-header');
  const chars: { el: HTMLElement; ms: number }[] = [];

  // Split each typed element into words and letters once. A hidden copy keeps the full text readable to screen readers.
  typed.forEach((el) => {
    const ms = Number(el.dataset.type) || 30;
    if (!el.dataset.split) {
      const full = Array.from(el.childNodes).map((n) => n.textContent ?? '').join(' ').replace(/\s+/g, ' ').trim();
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const texts: Text[] = [];
      while (walker.nextNode()) texts.push(walker.currentNode as Text);
      texts.forEach((node) => {
        const frag = document.createDocumentFragment();
        (node.nodeValue ?? '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const word = document.createElement('span');
          word.className = 'type-word';
          word.setAttribute('aria-hidden', 'true');
          Array.from(part).forEach((letter) => {
            const ch = document.createElement('span');
            ch.className = 'type-ch';
            ch.textContent = letter;
            word.appendChild(ch);
          });
          frag.appendChild(word);
        });
        node.parentNode?.replaceChild(frag, node);
      });
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = full;
      el.insertBefore(sr, el.firstChild);
      el.dataset.split = '1';
    }
    el.querySelectorAll<HTMLElement>('.type-ch').forEach((ch) => chars.push({ el: ch, ms }));
  });

  let played = false;
  let timer = 0;
  const hideAll = () => { chars.forEach((c) => c.el.classList.add('is-hidden')); reveals.forEach((r) => r.classList.remove('is-in')); };
  const showAll = () => { chars.forEach((c) => c.el.classList.remove('is-hidden', 'is-caret')); reveals.forEach((r) => r.classList.add('is-in')); };

  function play() {
    if (played) return;
    played = true;
    if (reduce) { showAll(); return; }
    let i = 0;
    const step = () => {
      if (i > 0) chars[i - 1].el.classList.remove('is-caret');
      if (i >= chars.length) { reveals.forEach((r, k) => window.setTimeout(() => r.classList.add('is-in'), k * 140)); return; }
      chars[i].el.classList.remove('is-hidden');
      chars[i].el.classList.add('is-caret');
      timer = window.setTimeout(step, chars[i].ms);
      i += 1;
    };
    step();
  }

  const closeMenu = () => header?.querySelectorAll('details').forEach((d) => { d.open = false; });
  const activate = () => { if (root.dataset.intro !== 'active') closeMenu(); root.dataset.intro = 'active'; play(); };
  const onScroll = () => { if (window.scrollY > 8) activate(); else { if (root.dataset.intro === 'active') closeMenu(); root.dataset.intro = 'clean'; } };

  // Phones do not run the intro. The check is live, so a window resized across the phone width switches concept at once.
  const sync = () => {
    if (phone.matches) { delete root.dataset.intro; showAll(); return; }
    if (!played) hideAll();
    onScroll();
  };
  const onScrollDesktop = () => { if (!phone.matches) onScroll(); };
  sync();
  window.addEventListener('scroll', onScrollDesktop, { passive: true });
  phone.addEventListener('change', sync);

  return {
    destroy() {
      window.removeEventListener('scroll', onScrollDesktop);
      phone.removeEventListener('change', sync);
      window.clearTimeout(timer);
      delete root.dataset.intro;
      delete root.dataset.home;
      showAll();
    },
  };
}
