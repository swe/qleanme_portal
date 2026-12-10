import { ADDON_OPTIONS, CLEANING_OPTIONS, PROPERTY_OPTIONS, type QuoteInput } from '@/lib/pricing';

export function cleaningLabel(id: QuoteInput['cleaning']): string {
    return CLEANING_OPTIONS.find((o) => o.id === id)?.label ?? id;
}

export function propertyLabel(id: QuoteInput['propertyType']): string {
    return PROPERTY_OPTIONS.find((o) => o.id === id)?.label ?? id;
}

export function addonLabels(ids: QuoteInput['addons']): string[] {
    return ids.map((id) => ADDON_OPTIONS.find((o) => o.id === id)?.label ?? id);
}

/** "2 bed, 1 bath, 1 other room, about 700 sq ft" */
export function homeSummary(q: QuoteInput): string {
    const parts = [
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
