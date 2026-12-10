import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import ServicePage from '@/components/ServicePage';
import { services } from '@/content/services';

const service = services.regular;

export const metadata: Metadata = pageMetadata(service.metaTitle, service.metaDescription, service.path);

export default function RegularPage() {
    return <ServicePage service={service} />;
}
