import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = pageMetadata('Cookies Policy', 'The few cookies this website uses, and who sets them.', '/cookies');

export default function CookiesPage() {
    return <LegalPage title="Cookies" file="cookies-policy.md" />;
}
