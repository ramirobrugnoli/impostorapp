'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/types/game';
import { Skull, ShieldCheck } from 'lucide-react';

interface EliminationRevealProps {
    player: Player;
    onComplete: () => void;
}

export default function EliminationReveal({ player, onComplete }: EliminationRevealProps) {
    const [stage, setStage] = useState<'suspense' | 'reveal'>('suspense');

    useEffect(() => {
        // Stage 1: Suspense (3 seconds)
        const timer1 = setTimeout(() => {
            setStage('reveal');
        }, 2000);

        // Stage 2: Complete (Total 6 seconds)
        const timer2 = setTimeout(() => {
            onComplete();
        }, 4000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [onComplete]);

    const isImpostor = player.role === 'impostor';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            <AnimatePresence mode="wait">

                {/* SUSPENSE STAGE */}
                {stage === 'suspense' && (
                    <motion.div
                        key="suspense"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 2, filter: "blur(10px)" }}
                        className="text-center p-8"
                    >
                        <motion.h2
                            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                            className="text-3xl md:text-5xl font-black text-white mb-8 tracking-widest uppercase"
                        >
                            Eliminando a
                        </motion.h2>

                        <div className="flex justify-center gap-2">
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ repeat: Infinity, delay: i * 0.2, duration: 0.6 }}
                                    className="w-4 h-4 rounded-full bg-indigo-500"
                                />
                            ))}
                        </div>

                        <p className="mt-12 text-zinc-500 text-lg">
                            Analizando identidad de <span className="text-white font-bold">{player.name}</span>
                        </p>
                    </motion.div>
                )}

                {/* REVEAL STAGE */}
                {stage === 'reveal' && (
                    <motion.div
                        key="reveal"
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                        className="text-center p-6 w-full max-w-md"
                    >
                        <motion.div
                            animate={isImpostor
                                ? { y: [0, -10, 0], boxShadow: ["0px 0px 0px red", "0px 0px 50px red", "0px 0px 0px red"] }
                                : { scale: [1, 1.1, 1] }
                            }
                            transition={{ duration: 2, repeat: Infinity }}
                            className={`mx-auto w-32 h-32 rounded-full flex items-center justify-center mb-6 border-4 ${isImpostor ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-emerald-500/10 border-emerald-500 text-emerald-500'}`}
                        >
                            {isImpostor ? <Skull className="w-16 h-16" /> : <ShieldCheck className="w-16 h-16" />}
                        </motion.div>

                        <h1 className={`text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter ${isImpostor ? 'text-red-500' : 'text-emerald-500'}`}>
                            {isImpostor ? 'EL IMPOSTOR' : 'INOCENTE'}
                        </h1>

                        <p className="text-xl text-zinc-300">
                            {isImpostor
                                ? <span className="text-red-400">¡Lo atraparon!</span>
                                : <span className="text-zinc-400">Mataron a un inocente</span>
                            }
                        </p>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
}
