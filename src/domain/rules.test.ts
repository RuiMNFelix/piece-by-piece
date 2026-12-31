import { expect, test } from 'vitest';
import { focusSecondsOn, isGoalReached } from './rules';
import type { Session, Category } from './types';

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

test('does not reach the goal at 14:59', () => {
    const reading: Category = { id: 1, name: 'Reading', goalInMinutes: 15, mode: 'single' }
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 499 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(false);
})

test('reaches the goal at 15:00', () => {
    const reading: Category = { id: 1, name: 'Reading', goalInMinutes: 15, mode: 'single' }
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 500 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})

test('is greater than the goal', () => {
    const reading: Category = { id: 1, name: 'Reading', goalInMinutes: 15, mode: 'single' }
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 600 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})

test('is greater than the goal in only one session', () => {
    const reading: Category = { id: 1, name: 'Reading', goalInMinutes: 15, mode: 'single' }
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 900 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})