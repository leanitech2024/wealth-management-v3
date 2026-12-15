import ServicePageView from '@/components/service-page-view';
import { servicePagesData } from '@/constants/service-pages';
import { Metadata } from 'next';

const data = servicePagesData['aif'];

export const metadata: Metadata = {
  title: data.seo.title,
  description: data.seo.description,
  keywords: data.seo.keywords,
  openGraph: {
    title: data.seo.title,
    description: data.seo.description,
    type: 'website',
  },
};

export default function AifPage() {
  return <ServicePageView data={data} />;
}
