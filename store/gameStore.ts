import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, GamePhase } from '@/types/game';
import { assignRoles, getRandomWord, getCategories } from '@/lib/gameLogic';

interface GameStore extends GameState {
    setGamePhase: (phase: GamePhase) => void;
}

export const useGameStore = create<GameStore>()(
    persist(
        (set, get) => ({
            players: [],
            currentWord: '',
            category: null,
            gamePhase: 'config',
            impostorWinner: null,

            initGame: (playerNames: string[], categoryId: string) => {
                const { word, category } = getRandomWord(categoryId);
                const players = assignRoles(playerNames, word);

                set({
                    players,
                    currentWord: word,
                    category,
                    gamePhase: 'reveal',
                    impostorWinner: null
                });
            },

            markCardAsSeen: (playerId: string) => {
                set((state) => ({
                    players: state.players.map((p) =>
                        p.id === playerId ? { ...p, hasSeenCard: true } : p
                    )
                }));
            },

            eliminatePlayer: (playerId: string) => {
                set((state) => {
                    const newPlayers = state.players.map((p) =>
                        p.id === playerId ? { ...p, isEliminated: true } : p
                    );

                    const eliminatedPlayer = state.players.find(p => p.id === playerId);

                    // Check win conditions
                    let impostorWinner = null;
                    let gamePhase = state.gamePhase;

                    if (eliminatedPlayer?.role === 'impostor') {
                        // Impostor eliminated -> Players win
                        impostorWinner = false;
                        gamePhase = 'finished';
                    } else {
                        // Check if impostor is one of the last 2 survivors
                        const activePlayers = newPlayers.filter(p => !p.isEliminated);
                        if (activePlayers.length <= 2) {
                            const impostor = activePlayers.find(p => p.role === 'impostor');
                            if (impostor) {
                                // Impostor survived -> Impostor wins
                                impostorWinner = true;
                                gamePhase = 'finished';
                            }
                        }
                    }

                    return {
                        players: newPlayers,
                        impostorWinner,
                        gamePhase
                    };
                });
            },

            setGamePhase: (phase: GamePhase) => set({ gamePhase: phase }),

            revealAll: () => {
                // Optionally used to skip card reveal in debug
                set((state) => ({
                    players: state.players.map(p => ({ ...p, hasSeenCard: true }))
                }))
            },

            resetGame: () => {
                set({
                    players: [],
                    currentWord: '',
                    category: null,
                    gamePhase: 'config',
                    impostorWinner: null
                });
            }
        }),
        {
            name: 'impostor-storage',
        }
    )
);
