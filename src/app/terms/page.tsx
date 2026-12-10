import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = pageMetadata('Terms and Conditions', 'Pricing, payment, cancellations, re-cleans and the rest of the fine print for Cleaningus bookings.', '/terms');

export default function TermsPage() {
    return <LegalPage title="Terms" file="terms-and-conditions.md" />;
}
