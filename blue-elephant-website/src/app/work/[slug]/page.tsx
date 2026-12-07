import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectTemplate } from '@/templates/pages';
import { previewProjects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams(): { slug: string }[] {
  return [{ slug: 'example' }, ...previewProjects.map(({ slug }) => ({ slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = previewProjects.find((item) => item.slug === slug);
  if (!project && slug !== 'example') notFound();
  return {
    title: project ? { absolute: project.pageTitle } : 'Project example',
    description: project?.summary,
    alternates: { canonical: `/work/${slug}` },
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (slug === 'example') return <ProjectTemplate />;
  const project = previewProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectTemplate project={project} />;
}
