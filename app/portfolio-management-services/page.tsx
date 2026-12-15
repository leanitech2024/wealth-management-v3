import ServicePageView from '@/components/service-page-view';
import { servicePagesData } from '@/constants/service-pages';
import { Metadata } from 'next';

const data = servicePagesData['portfolio-management-services'];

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

export default function PortfolioManagementServicesPage() {
  return <ServicePageView data={data} />;
}
