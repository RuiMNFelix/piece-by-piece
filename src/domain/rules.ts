import type { Session } from './types'

export function focusSecondsOn(sessions: Session[], categoryId: number, day: string): number {
    let result = 0;
    for (const session of sessions) {
        if (session.categoryId === categoryId && session.day === day) {
            result += session.focusInSeconds;
        }
    }
    return result;
}