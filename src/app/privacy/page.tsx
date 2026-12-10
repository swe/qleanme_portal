import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'What QleanMe collects when you book a cleaning, why, and how to get it corrected or deleted.',
    alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
    return <LegalPage title="Privacy" file="privacy-policy.md" />;
}
