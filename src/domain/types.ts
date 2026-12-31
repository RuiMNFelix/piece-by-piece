export type { Mode, Category, Session, Piece, Painting };

type Mode = 'pomodoro' | 'single'; 
interface Category {
    id: number;
    name: string;
    goalInMinutes: number;
    mode: Mode;
}

interface Session {
    id: number;
    categoryId: number;
    day: string; // Format: YYYY-MM-DD
    focusInSeconds: number;
}

interface Piece {
    categoryId: number;
    day: string; // Format: YYYY-MM-DD
    paintingId: number;
}

interface Painting {
    id: number;
}