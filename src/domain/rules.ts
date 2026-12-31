import type { Category, Piece, Session, Painting } from './types'

export const PIECES_PER_PAINTING = 12

export function focusSecondsOn(sessions: Session[], categoryId: number, day: string): number {
    let result = 0;
    for (const session of sessions) {
        if (session.categoryId === categoryId && session.day === day) {
            result += session.focusInSeconds;
        }
    }
    return result;
}

export function isGoalReached(category: Category, sessions: Session[], day: string): boolean {
    const focusInSeconds = focusSecondsOn(sessions, category.id, day);
    return focusInSeconds >= (category.goalInMinutes * 60);
}

export function shouldAwardPiece(category: Category, sessions: Session[], pieces: Piece[], day: string): boolean {
    if (!isGoalReached(category, sessions, day)) return false;
    if (pieces.some(piece => piece.categoryId === category.id && piece.day === day)) return false;
    return true;
}

export function findActivePainting(paintings: Painting[], pieces: Piece[]): Painting | undefined {
    return paintings.find(painting => 
        pieces.filter(piece => piece.paintingId === painting.id).length < PIECES_PER_PAINTING);
}