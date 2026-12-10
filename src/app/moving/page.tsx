import type { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';
import { services } from '@/content/services';

const service = services.move;

export const metadata: Metadata = {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: service.path },
    openGraph: { type: 'website', locale: 'en_CA', siteName: 'QleanMe', title: service.metaTitle, description: service.metaDescription, url: service.path },
};

export default function MovingPage() {
    return <ServicePage service={service} />;
}
