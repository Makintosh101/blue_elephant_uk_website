// Stand-in for next/image so components can be rendered to plain HTML without installing Next.js.
export default function Image({ src, alt, width, height, preload }: { src: string; alt: string; width: number; height: number; sizes?: string; preload?: boolean }) {
  return <img src={src} alt={alt} width={width} height={height} loading={preload ? undefined : 'lazy'} />;
}
