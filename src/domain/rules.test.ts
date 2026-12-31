import { expect, test } from 'vitest';
import { focusSecondsOn } from './rules';
import type { Session } from './types';

test('no sessions', () => {
    const sessions: Session[] = [];
    expect(focusSecondsOn(sessions, 1, '2026-01-01')).toBe(0);
})

test('two sessions of the same category on the same day', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 600 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 }
    ];
    expect(focusSecondsOn(sessions, 1, '2026-01-05')).toBe(1000);
})

test('two sessions of the same category on different days', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 600 },
        { id: 2, categoryId: 1, day: '2026-01-06', focusInSeconds: 400 }
    ];
    expect(focusSecondsOn(sessions, 1, '2026-01-05')).toBe(600);
})

test('two sessions of different categories on the same day', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 600 },
        { id: 2, categoryId: 2, day: '2026-01-05', focusInSeconds: 400 }
    ];
    expect(focusSecondsOn(sessions, 1, '2026-01-05')).toBe(600);
})