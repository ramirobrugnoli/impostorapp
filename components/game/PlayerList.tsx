'use client';

import { Player } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skull, User, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';


// Simplified Confirm Dialog within component to avoid dependency hell
function ConfirmDelete({ onConfirm, onCancel, name }: { onConfirm: () => void, onCancel: () => void, name: string }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <Card className="w-full max-w-xs bg-zinc-900 border-zinc-700">
                <CardHeader>
                    <CardTitle className="text-white">¿Eliminar a {name}?</CardTitle>
                    <CardDescription>Esta acción no se puede deshacer.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={onCancel} className="text-zinc-400">Cancelar</Button>
                    <Button variant="destructive" onClick={onConfirm}>Eliminar</Button>
                </CardContent>
            </Card>
        </div>
    )
}

import EliminationReveal from '@/components/game/EliminationReveal';

interface PlayerListProps {
    players: Player[];
    onEliminate: (playerId: string) => void;
}

export default function PlayerList({ players, onEliminate }: PlayerListProps) {
    const [eliminatingPlayerId, setEliminatingPlayerId] = useState<string | null>(null);
    const [revealPlayer, setRevealPlayer] = useState<Player | null>(null);

    const activePlayers = players.filter(p => !p.isEliminated);
    const eliminatedPlayers = players.filter(p => p.isEliminated);

    const handleConfirmElimination = () => {
        if (!eliminatingPlayerId) return;

        const player = players.find(p => p.id === eliminatingPlayerId);
        if (player) {
            setRevealPlayer(player);
            // We do NOT call onEliminate yet. We wait for animation to complete.
        }
        setEliminatingPlayerId(null);
    };

    const handleAnimationComplete = () => {
        if (revealPlayer) {
            onEliminate(revealPlayer.id);
            setRevealPlayer(null);
        }
    };

    return (
        <div className="space-y-6 w-full max-w-md mx-auto">
            {revealPlayer && (
                <EliminationReveal
                    player={revealPlayer}
                    onComplete={handleAnimationComplete}
                />
            )}

            {eliminatingPlayerId && (
                <ConfirmDelete
                    name={players.find(p => p.id === eliminatingPlayerId)?.name || ''}
                    onConfirm={handleConfirmElimination}
                    onCancel={() => setEliminatingPlayerId(null)}
                />
            )}

            <div>
                <h3 className="text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">En Juego ({activePlayers.length})</h3>
                <div className="space-y-2">
                    {activePlayers.map((player) => (
                        <Card key={player.id} className="bg-zinc-800/50 border-zinc-700/50 overflow-hidden">
                            <CardContent className="p-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium text-zinc-200">{player.name}</span>
                                </div>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    className="h-8 bg-red-900/20 text-red-500 hover:bg-red-900/40 hover:text-red-400 border border-red-900/20"
                                    onClick={() => setEliminatingPlayerId(player.id)}
                                >
                                    Eliminar
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {eliminatedPlayers.length > 0 && (
                <div className="pt-4 border-t border-zinc-800">
                    <h3 className="text-sm font-medium text-zinc-500 mb-3 uppercase tracking-wider">Eliminados</h3>
                    <div className="space-y-2 opacity-50">
                        {eliminatedPlayers.map((player) => (
                            <div key={player.id} className="flex items-center justify-between p-2 rounded bg-zinc-900/50 text-zinc-500">
                                <span className="line-through">{player.name}</span>
                                <span className="text-xs px-2 py-1 rounded bg-black/20">
                                    {player.role === 'impostor' ? '🎭 IMPOSTOR' : 'JUGADOR'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
