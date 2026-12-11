import type { Metadata } from 'next';
import Delivered from '@/components/sections/Delivered';

export const metadata: Metadata = {
  title: 'Delivered Projects',
  description: 'Explore YEIDA project highlights across Sectors 18, 20, 22D, 16, 17 and 25.',
  alternates: { canonical: 'https://www.skdindia.com/delivered-projects/' },
};

export default function DeliveredProjectsPage() {
  return <div className="pt-28"><Delivered /></div>;
}
