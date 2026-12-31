import type { Category, Session } from './types'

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