/**
 * Pulls an apartment, suite or unit number out of a typed address, so we can
 * look up the building alone and keep the unit in its own field.
 *
 * Handles "304-1000 Beach", "#304 1000 Beach", "Apt 304, 1000 Beach",
 * "Suite 304 1000 Beach", "1000 Beach Ave #304", "1000 Beach Ave, Unit 304",
 * "PH2 1000 Beach" and "304 1000 Beach". Numbered streets such as
 * "7848 209 Street" are left alone.
 */

export interface ParsedAddress {
    unit: string | null;
    /** The address without the unit, ready to search for. */
    street: string;
}

const UNIT_WORD = String.raw`(?:#|apt\.?|apartment|unit|suite|ste\.?)`;
const UNIT_ID = String.raw`([a-z]{0,2}\d{1,5}[a-z]?|[a-z])`;
const CIVIC_AND_STREET = String.raw`(\d+[a-z]?\s+\D.*)`;
const STREET_TYPE = /^(st|street|ave?|avenue|rd|road|dr|drive|way|pl|place|cres|crescent|blvd|boulevard|lane|ln|ct|court|hwy|highway)\b/i;

export function parseUnit(input: string): ParsedAddress {
    const text = input.trim().replace(/\s+/g, ' ');

    const prefixed = text.match(new RegExp(String.raw`^${UNIT_WORD}\s*${UNIT_ID}[\s,-]+${CIVIC_AND_STREET}$`, 'i'));
    if (prefixed) return { unit: prefixed[1].toUpperCase(), street: prefixed[2] };

    const penthouse = text.match(new RegExp(String.raw`^(ph\s?\d{0,3})[\s,-]+${CIVIC_AND_STREET}$`, 'i'));
    if (penthouse) return { unit: penthouse[1].replace(/\s/g, '').toUpperCase(), street: penthouse[2] };

    const dashed = text.match(new RegExp(String.raw`^${UNIT_ID}\s*-\s*${CIVIC_AND_STREET}$`, 'i'));
    if (dashed) return { unit: dashed[1].toUpperCase(), street: dashed[2] };

    const trailing = text.match(new RegExp(String.raw`^(.+?)[\s,]+${UNIT_WORD}\s*${UNIT_ID}$`, 'i'));
    if (trailing && /^\d/.test(trailing[1])) return { unit: trailing[2].toUpperCase(), street: trailing[1] };

    const twoNumbers = text.match(/^(\d{1,5}[a-z]?) (\d+[a-z]?) (\D.*)$/i);
    if (twoNumbers && !STREET_TYPE.test(twoNumbers[3])) {
        return { unit: twoNumbers[1].toUpperCase(), street: `${twoNumbers[2]} ${twoNumbers[3]}` };
    }

    return { unit: null, street: text };
}

/** "Apt 304", "#304", " ph2 " -> "304", "304", "PH2". */
export function normalizeUnit(input: string): string {
    return input
        .trim()
        .replace(new RegExp(String.raw`^${UNIT_WORD}\s*`, 'i'), '')
        .replace(/\s+/g, ' ')
        .toUpperCase();
}

/** The forward sortation area ("V6B") of the last Canadian postal code in the text, or null if there isn't one. */
export function postalArea(text: string): string | null {
    const matches = [...text.toUpperCase().matchAll(/\b([A-Z]\d[A-Z])\s?\d[A-Z]\d\b/g)];
    return matches.at(-1)?.[1] ?? null;
}

/**
 * True only when we can tell the address is outside the area we clean: its postal
 * code isn't one of `prefixes`, or a suggestion put it in another city. An address
 * with neither is given the benefit of the doubt.
 */
export function isOutsideArea(address: string, prefixes: readonly string[], city?: string | null): boolean {
    const area = postalArea(address);
    if (area) return !prefixes.includes(area);
    return Boolean(city) && city!.trim().toLowerCase() !== 'vancouver';
}

/** "304", "1000 Beach Avenue, Vancouver" -> "304-1000 Beach Avenue, Vancouver", as Canada Post writes it. */
export function fullAddress(unit: string, address: string): string {
    if (!unit) return address;
    return /^\d/.test(address) ? `${unit}-${address}` : `Unit ${unit}, ${address}`;
}
