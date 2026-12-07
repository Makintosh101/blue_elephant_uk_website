/* Staff portraits with a short video behind the still.
   Hover plays while a mouse pointer is over the card; leaving resets it. Click, tap or keyboard toggles it.
   One clip plays at a time. Reduced motion disables hover playback, not an explicit activation. */
export function initPersonVideos(root: HTMLElement | Document = document) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const frame = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>('.person-photo[data-video]') : null);
  const requests = new WeakMap<HTMLElement, number>();
  let requestId = 0;
  let lastPointer = '';

  const setLabel = (el: HTMLElement, playing: boolean) => {
    const name = el.dataset.personName;
    const label = playing ? el.dataset.labelStop : el.dataset.labelPlay;
    if (name && label) el.setAttribute('aria-label', `${label} ${name}`);
  };

  const stop = (el: HTMLElement) => {
    requests.set(el, ++requestId);
    el.classList.remove('is-playing');
    el.setAttribute('aria-pressed', 'false');
    setLabel(el, false);
    const video = el.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const play = (el: HTMLElement) => {
    root.querySelectorAll<HTMLElement>('.person-photo[data-video][aria-pressed="true"]').forEach((other) => {
      if (other !== el) stop(other);
    });

    let video = el.querySelector('video');
    if (!video) {
      video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.src = el.dataset.video || '';
      video.setAttribute('aria-hidden', 'true');
      el.appendChild(video);
    }

    const thisRequest = ++requestId;
    requests.set(el, thisRequest);
    el.setAttribute('aria-pressed', 'true');
    setLabel(el, true);
    const showVideo = () => {
      if (requests.get(el) === thisRequest && !video?.paused) el.classList.add('is-playing');
    };
    video.currentTime = 0;
    video.addEventListener('playing', showVideo, { once: true });
    void video.play().then(showVideo).catch((error: unknown) => {
        if (requests.get(el) !== thisRequest) return;
        stop(el);
        console.error('Unable to play staff portrait video.', error);
      });
  };

  const over = (event: Event) => {
    const pointer = event as PointerEvent;
    const el = frame(event.target);
    if (el && pointer.pointerType === 'mouse' && !reduce.matches && !el.contains(pointer.relatedTarget as Node | null)) play(el);
  };
  const out = (event: Event) => {
    const pointer = event as PointerEvent;
    const el = frame(event.target);
    if (el && pointer.pointerType === 'mouse' && !el.contains(pointer.relatedTarget as Node | null)) stop(el);
  };
  const down = (event: Event) => { lastPointer = (event as PointerEvent).pointerType; };
  const click = (event: Event) => {
    const el = frame(event.target);
    if (!el) return;

    if ((event as MouseEvent).detail > 0 && lastPointer === 'mouse' && !reduce.matches) {
      lastPointer = '';
      if (!el.classList.contains('is-playing')) play(el);
      return;
    }
    lastPointer = '';
    if (el.classList.contains('is-playing')) stop(el);
    else play(el);
  };

  root.addEventListener('pointerover', over);
  root.addEventListener('pointerout', out);
  root.addEventListener('pointerdown', down);
  root.addEventListener('click', click);

  return {
    destroy() {
      root.removeEventListener('pointerover', over);
      root.removeEventListener('pointerout', out);
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('click', click);
      root.querySelectorAll<HTMLElement>('.person-photo[data-video][aria-pressed="true"]').forEach(stop);
    },
  };
}
