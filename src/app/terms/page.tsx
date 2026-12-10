import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
    title: 'Terms and Conditions',
    description: 'Pricing, payment, cancellations, re-cleans and the rest of the fine print for QleanMe bookings.',
    alternates: { canonical: '/terms' },
};

export default function TermsPage() {
    return <LegalPage title="Terms" file="terms-and-conditions.md" />;
}
