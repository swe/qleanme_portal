import { describe, expect, it } from 'vitest';
import { fullAddress, normalizeUnit, parseUnit } from '@/lib/address';

describe('parseUnit', () => {
    it.each([
        ['304-1000 Beach Ave', '304', '1000 Beach Ave'],
        ['304 - 1000 Beach Ave', '304', '1000 Beach Ave'],
        ['#304 1000 Beach Ave', '304', '1000 Beach Ave'],
        ['Apt 304, 1000 Beach Ave', '304', '1000 Beach Ave'],
        ['suite 12b 1000 beach', '12B', '1000 beach'],
        ['Unit A 1000 Beach Ave', 'A', '1000 Beach Ave'],
        ['1000 Beach Ave #304', '304', '1000 Beach Ave'],
        ['1000 Beach Ave, Unit 304', '304', '1000 Beach Ave'],
        ['1000 Beach Ave apt 304', '304', '1000 Beach Ave'],
        ['PH2 1000 Beach Ave', 'PH2', '1000 Beach Ave'],
        ['PH2-1000 Beach Ave', 'PH2', '1000 Beach Ave'],
        ['304 1000 Beach Ave', '304', '1000 Beach Ave'],
    ])('%s', (input, unit, street) => {
        expect(parseUnit(input)).toEqual({ unit, street });
    });

    it.each(['7848 209 Street', '12203 211 St', '1000 Beach Ave', '4500 W 10th Ave', '1000 12th Ave', 'Beach Ave'])(
        'leaves %s alone',
        (input) => {
            expect(parseUnit(input)).toEqual({ unit: null, street: input });
        },
    );
});

describe('normalizeUnit', () => {
    it.each([
        ['304', '304'],
        ['#304', '304'],
        ['Apt 304', '304'],
        ['suite 12b', '12B'],
        [' ph2 ', 'PH2'],
    ])('%s', (input, unit) => {
        expect(normalizeUnit(input)).toBe(unit);
    });
});

describe('fullAddress', () => {
    it('puts the unit before the civic number', () => {
        expect(fullAddress('304', '1000 Beach Avenue, Vancouver, BC')).toBe('304-1000 Beach Avenue, Vancouver, BC');
    });
    it('spells the unit out when the address has no civic number', () => {
        expect(fullAddress('304', 'Beach Avenue, Vancouver')).toBe('Unit 304, Beach Avenue, Vancouver');
    });
    it('leaves the address alone without a unit', () => {
        expect(fullAddress('', '1000 Beach Avenue')).toBe('1000 Beach Avenue');
    });
});
