import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = pageMetadata('Privacy Policy', 'What Cleaningus collects when you book a cleaning, why, and how to get it corrected or deleted.', '/privacy');

export default function PrivacyPage() {
    return <LegalPage title="Privacy" file="privacy-policy.md" />;
}
