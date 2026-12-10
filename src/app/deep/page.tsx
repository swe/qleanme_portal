import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import ServicePage from '@/components/ServicePage';
import { services } from '@/content/services';

const service = services.deep;

export const metadata: Metadata = pageMetadata(service.metaTitle, service.metaDescription, service.path);

export default function DeepPage() {
    return <ServicePage service={service} />;
}
