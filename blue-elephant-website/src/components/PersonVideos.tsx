'use client';

import { useEffect } from 'react';
import { initPersonVideos } from '@/lib/personVideo';

/* Enables lazy staff portrait video playback on the page. */
export function PersonVideos() {
  useEffect(() => {
    const videos = initPersonVideos(document);
    return () => videos.destroy();
  }, []);

  return null;
}
