'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import PlayerCard from '@/components/game/PlayerCard';
import { Button } from '@/components/ui/button';
import { AlertCircle, Play } from 'lucide-react';

export default function GameRevealPage() {
    const router = useRouter();
    const { players, gamePhase, markCardAsSeen, setGamePhase } = useGameStore();

    useEffect(() => {
        if (players.length === 0) {
            router.replace('/');
        }
    }, [players, router]);

    const allSeen = players.every(p => p.hasSeenCard);

    const handleStartRound = () => {
        setGamePhase('playing');
        router.push('/game/play');
    };

    if (players.length === 0) return null;

    return (
        <div className="min-h-screen w-full bg-black text-white p-4 pb-24">
            <header className="mb-8 text-center pt-8">
                <h2 className="text-2xl font-bold text-zinc-200">Tu Identidad</h2>
                <p className="text-zinc-500 text-sm mt-1">
                    Pasa el teléfono para que cada uno vea su rol
                </p>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                {players.map((player) => (
                    <PlayerCard
                        key={player.id}
                        player={player}
                        onReveal={() => markCardAsSeen(player.id)}
                    />
                ))}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent flex justify-center z-50">
                <Button
                    size="lg"
                    disabled={!allSeen}
                    onClick={handleStartRound}
                    className="w-full max-w-md bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-14 shadow-lg shadow-emerald-900/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {allSeen ? (
                        <>
                            <Play className="w-5 h-5 mr-2" /> Comenzar Ronda
                        </>
                    ) : (
                        <>
                            <AlertCircle className="w-5 h-5 mr-2" /> Faltan mirar cartas
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
