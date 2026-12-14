import { CLEANING_OPTIONS, chosenAddons, type QuoteInput } from '@/lib/pricing';

export function cleaningLabel(id: QuoteInput['cleaning']): string {
    return CLEANING_OPTIONS.find((o) => o.id === id)?.label ?? id;
}

export function addonLabels(q: Pick<QuoteInput, 'cleaning' | 'addons'>): string[] {
    return chosenAddons(q).map((o) => o.label);
}

export function crewLabel(cleaners: QuoteInput['cleaners']): string {
    return cleaners === 2 ? 'Two cleaners' : 'One cleaner';
}

/** "Condo, 2 bed, 1 bath, 1 other room, about 700 sq ft" */
export function homeSummary(q: QuoteInput): string {
    const parts = [
        'Condo',
        `${q.bedrooms} bed`,
        `${q.bathrooms} bath`,
        q.otherRooms > 0 && `${q.otherRooms} other room${q.otherRooms > 1 ? 's' : ''}`,
        `about ${q.areaSqft >= 1800 ? '1,800+' : q.areaSqft.toLocaleString('en-CA')} sq ft`,
    ];
    return parts.filter(Boolean).join(', ');
}

export function formatServiceDate(isoDate: string): string {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-CA', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });
}
