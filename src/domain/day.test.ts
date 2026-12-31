import { expect, test } from 'vitest';
import { toLocalDay } from './day';

test('toLocalDay should convert Date to YYYY-MM-DD format', () => {
    const date = new Date(2026, 11, 31);
    const result = toLocalDay(date);
    expect(result).toBe('2026-12-31');
});

test('changes the day at local midnight', () => {
    const date1 = new Date(2026, 0, 5, 23, 59);
    const date2 = new Date(2026, 0, 6, 0, 0);
    expect(toLocalDay(date1)).toBe('2026-01-05');
    expect(toLocalDay(date2)).toBe('2026-01-06');
});