import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import ServicePage from '@/components/ServicePage';
import { services } from '@/content/services';

const service = services.move;

export const metadata: Metadata = pageMetadata(service.metaTitle, service.metaDescription, service.path);

export default function MovingPage() {
    return <ServicePage service={service} />;
}
