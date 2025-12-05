export type PlayerRole = 'impostor' | 'normal';
export type GamePhase = 'config' | 'reveal' | 'playing' | 'finished';

export interface Player {
    id: string;
    name: string;
    role: PlayerRole;
    word: string | null;
    isEliminated: boolean;
    hasSeenCard: boolean;
}

export interface Category {
    id: string;
    name: string;
    words: string[];
    emoji?: string;
}

export interface GameConfig {
    playerCount: number;
    playerNames: string[];
    selectedCategory: string;
}

export interface GameState {
    players: Player[];
    currentWord: string;
    category: Category | null;
    gamePhase: GamePhase;
    impostorWinner: boolean | null; // true if impostor won, false if players won

    // Actions
    initGame: (playerNames: string[], categoryId: string) => void;
    markCardAsSeen: (playerId: string) => void;
    eliminatePlayer: (playerId: string) => void;
    resetGame: () => void;
    revealAll: () => void;
}
