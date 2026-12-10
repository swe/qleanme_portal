import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
    title: 'Cookies Policy',
    description: 'The few cookies used on qlean.me, and who sets them.',
    alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
    return <LegalPage title="Cookies" file="cookies-policy.md" />;
}
