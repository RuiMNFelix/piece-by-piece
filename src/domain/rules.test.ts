import { expect, test } from 'vitest';
import { findActivePainting, focusSecondsOn, isGoalReached, shouldAwardPiece } from './rules';
import type { Session, Category, Piece, Painting } from './types';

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

const reading: Category = { id: 1, name: 'Reading', goalInMinutes: 15, mode: 'single' }
const coding: Category = { id: 2, name: 'Coding', goalInMinutes: 15, mode: 'single' }

test('does not reach the goal at 14:59', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 499 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(false);
})

test('reaches the goal at 15:00', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 500 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})

test('is greater than the goal', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 600 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})

test('is greater than the goal in only one session', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 1200 }
    ];
    expect(isGoalReached(reading, sessions, '2026-01-05')).toBe(true);
})

const piece1: Piece = { categoryId: 1, day: '2026-01-05', paintingId: 1 }
const piece2: Piece = { categoryId: 1, day: '2026-01-06', paintingId: 1 }

test('should not award a piece if the goal is not reached', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 499 }
    ];
    const pieces: Piece[] = [];
    expect(shouldAwardPiece(reading, sessions, pieces, '2026-01-05')).toBe(false);
})

test('should award a piece if the goal is reached', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 500 }
    ];
    const pieces: Piece[] = [];
    expect(shouldAwardPiece(reading, sessions, pieces, '2026-01-05')).toBe(true);
})

test('should not award a piece if the goal is reached but a piece has already been awarded', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 500 }
    ];
    const pieces: Piece[] = [piece1];
    expect(shouldAwardPiece(reading, sessions, pieces, '2026-01-05')).toBe(false);
})

test('should award a piece if the goal is reached and with a piece from a different day', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 400 },
        { id: 2, categoryId: 1, day: '2026-01-05', focusInSeconds: 500 }
    ];
    const pieces: Piece[] = [piece2];
    expect(shouldAwardPiece(reading, sessions, pieces, '2026-01-05')).toBe(true);
})

test('two categories reached their goals on the same day and should award pieces for both', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 900 },
        { id: 2, categoryId: 2, day: '2026-01-05', focusInSeconds: 1200 }
    ];
    const pieces: Piece[] = [];
    expect(shouldAwardPiece(reading, sessions, pieces, '2026-01-05')).toBe(true);
    expect(shouldAwardPiece(coding, sessions, pieces, '2026-01-05')).toBe(true);
})

test('should award a piece if another category already has a piece on the same day', () => {
    const sessions: Session[] = [
        { id: 1, categoryId: 1, day: '2026-01-05', focusInSeconds: 900 },
        { id: 2, categoryId: 2, day: '2026-01-05', focusInSeconds: 900 }
    ];
    const pieces: Piece[] = [
        { categoryId: 1, day: '2026-01-05', paintingId: 1 }
    ];
    expect(shouldAwardPiece(coding, sessions, pieces, '2026-01-05')).toBe(true);
});

function makePieces(count: number, paintingId: number): Piece[] {
  return Array.from({ length: count }, (_, index) => ({
    categoryId: index + 1,
    day: '2026-01-05',
    paintingId,
  }))
}

test('should return the first painting when it has no pieces', () => {
    const paintings: Painting[] = [ { id: 1 }, { id: 2 } ];
    const pieces: Piece[] = makePieces(0, 1);
    expect(findActivePainting(paintings, pieces)).toEqual({ id: 1 });
})

test('should return the first painting when it has 11 pieces', () => {
    const paintings: Painting[] = [ { id: 1 }, { id: 2 } ];
    const pieces: Piece[] = makePieces(11, 1);
    expect(findActivePainting(paintings, pieces)).toEqual({ id: 1 });
})

test('should return the second painting when the first already has 12 pieces', () => {
    const paintings: Painting[] = [ { id: 1 }, { id: 2 } ];
    const pieces: Piece[] = makePieces(12, 1);
    expect(findActivePainting(paintings, pieces)).toEqual({ id: 2 });
})

test('should return the undefined painting when both have 12 pieces', () => {
    const paintings: Painting[] = [ { id: 1 }, { id: 2 } ];
    const pieces: Piece[] = [ ...makePieces(12, 1), ...makePieces(12, 2) ];
    expect(findActivePainting(paintings, pieces)).toBeUndefined();
})