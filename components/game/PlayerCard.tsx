'use client';

import { useState } from 'react';
import { Player } from '@/types/game';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

interface PlayerCardProps {
    player: Player;
    onReveal: () => void;
}

export default function PlayerCard({ player, onReveal }: PlayerCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [showContent, setShowContent] = useState(false);

    // We toggle flip state. When flipped (showing back), we reveal content.
    const handleFlip = () => {
        if (!isFlipped) {
            setIsFlipped(true);
            setTimeout(() => setShowContent(true), 150); // delay content until halfway flipped
            if (!player.hasSeenCard) {
                onReveal();
            }
        } else {
            setIsFlipped(false);
            setShowContent(false);
        }
    };

    return (
        <div className="[perspective:1000px] w-full aspect-[3/4] max-w-[200px] mx-auto cursor-pointer" onClick={handleFlip}>
            <div
                className={cn(
                    "relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] shadow-xl rounded-xl",
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                )}
            >
                {/* Front of Card (Name) */}
                {!showContent && (
                    <div className="absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-br from-zinc-800 to-zinc-950 border-2 border-zinc-700 rounded-xl flex flex-col items-center justify-center p-4">
                        <div className="text-4xl mb-4">🕵️</div>
                        <h3 className="text-xl font-bold text-zinc-100 text-center break-words">{player.name}</h3>
                        {player.hasSeenCard && (
                            <div className="absolute top-2 right-2 text-green-500">
                                ✓
                            </div>
                        )}
                        <p className="absolute bottom-4 text-xs text-zinc-500 uppercase tracking-widest">Toca para revelar</p>
                    </div>
                )}

                {/* Back of Card (Role/Word) */}
                <div className={cn(
                    "absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-br border-2 rounded-xl flex flex-col items-center justify-center p-4 [transform:rotateY(180deg)]",
                    player.role === 'impostor' ? "from-red-900 to-red-950 border-red-800" : "from-emerald-900 to-emerald-950 border-emerald-800"
                )}
                >
                    {showContent && (
                        <>
                            <div className="text-5xl mb-6">
                                {player.role === 'impostor' ? '🎭' : '🤫'}
                            </div>

                            {player.role === 'impostor' ? (
                                <h2 className="text-2xl font-black text-red-100 uppercase tracking-widest animate-pulse">
                                    IMPOSTOR
                                </h2>
                            ) : (
                                <div className="text-center">
                                    <p className="text-zinc-400 text-sm mb-2 uppercase tracking-wide">La palabra es</p>
                                    <h2 className="text-3xl font-bold text-emerald-100 break-all leading-tight">
                                        {player.word}
                                    </h2>
                                </div>
                            )}

                            <Button
                                variant="ghost"
                                size="sm"
                                className="absolute bottom-4 text-white/50 hover:text-white hover:bg-white/10"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleFlip();
                                }}
                            >
                                <EyeOff className="w-4 h-4 mr-2" /> Ocultar
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
