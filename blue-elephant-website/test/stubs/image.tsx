// Stand-in for next/image so components can be rendered to plain HTML without installing Next.js.
export default function Image({ src, alt, width, height, sizes, preload }: { src: string; alt: string; width: number; height: number; sizes?: string; preload?: boolean }) {
  return <img src={src} alt={alt} width={width} height={height} sizes={sizes} loading={preload ? undefined : 'lazy'} />;
}
