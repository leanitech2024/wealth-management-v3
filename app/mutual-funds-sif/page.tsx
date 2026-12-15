import ServicePageView from '@/components/service-page-view';
import { servicePagesData } from '@/constants/service-pages';
import { Metadata } from 'next';

const data = servicePagesData['mutual-funds-sif'];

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

export default function MutualFundsSifPage() {
  return <ServicePageView data={data} />;
}
