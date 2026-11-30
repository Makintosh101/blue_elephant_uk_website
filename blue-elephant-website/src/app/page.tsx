import type { Metadata } from 'next';
import { HomeTemplate } from '@/templates/pages';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return <HomeTemplate />;
}
