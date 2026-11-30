import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ComingSoon';
import { siteCopy } from '@/lib/brand';

const label = siteCopy['ex-hire-title'];

export const metadata: Metadata = { title: label, alternates: { canonical: '/equipment/ex-hire' }, robots: { index: false, follow: false } };

export default function Page() {
  return <ComingSoon title={label} />;
}
