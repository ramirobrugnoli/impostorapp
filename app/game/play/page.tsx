'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import PlayerList from '@/components/game/PlayerList';
import { Button } from '@/components/ui/button';
import { RotateCcw, Trophy } from 'lucide-react';

export default function GamePlayPage() {
    const router = useRouter();
    const {
        players,
        gamePhase,
        impostorWinner,
        currentWord,
        category,
        eliminatePlayer,
        resetGame
    } = useGameStore();

    useEffect(() => {
        if (players.length === 0) {
            router.replace('/');
        }
    }, [players, router]);

    const handleNewGame = () => {
        resetGame();
        router.replace('/');
    };

    if (players.length === 0) return null;

    if (gamePhase === 'finished') {
        return (
            <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
                <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full"></div>
                    <Trophy className="w-24 h-24 text-yellow-500 relative z-10 mx-auto" />
                </div>

                <h1 className="text-4xl md:text-5xl font-black mb-2 text-white">
                    {impostorWinner
                        ? <span className="text-red-500">¡GANÓ EL IMPOSTOR!</span>
                        : <span className="text-emerald-500">¡GANARON LOS JUGADORES!</span>
                    }
                </h1>

                <div className="bg-zinc-900/80 p-6 rounded-xl border border-zinc-800 backdrop-blur max-w-sm w-full mt-8">
                    <p className="text-zinc-400 text-sm uppercase tracking-wide mb-2">La palabra secreta era</p>
                    <div className="text-3xl font-bold text-white mb-1">{currentWord}</div>
                    <div className="text-zinc-500 text-sm">Categoría: {category?.name}</div>
                </div>

                <div className="mt-8 space-y-4 w-full max-w-xs">
                    <h3 className="text-zinc-500 text-sm uppercase">Roles</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                        {players.map(p => (
                            <div key={p.id} className={`px-3 py-1 rounded-full text-sm border ${p.role === 'impostor' ? 'border-red-900/50 bg-red-900/20 text-red-400' : 'border-emerald-900/50 bg-emerald-900/20 text-emerald-400'}`}>
                                <b>{p.name}</b>: {p.role === 'impostor' ? 'Impostor' : 'Normal'}
                            </div>
                        ))}
                    </div>
                </div>

                <Button
                    onClick={handleNewGame}
                    className="mt-12 w-full max-w-sm h-14 text-lg font-bold bg-white text-black hover:bg-zinc-200"
                >
                    <RotateCcw className="w-5 h-5 mr-2" /> Nueva Partida
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-black text-white p-4">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-zinc-100">En Curso</h2>
                    <p className="text-xs text-zinc-500">Categoría: {category?.name}</p>
                </div>
            </header>

            <div className="mb-6 bg-zinc-900/50 p-4 rounded-lg border border-zinc-800 text-center">
                <p className="text-zinc-400 text-sm mb-1">Tu objetivo</p>
                <p className="text-base font-medium">Debatan, voten y eliminen al impostor.</p>
            </div>

            <PlayerList players={players} onEliminate={eliminatePlayer} />
        </div>
    );
}
