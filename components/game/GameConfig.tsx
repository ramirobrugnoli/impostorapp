'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { getCategories } from '@/lib/gameLogic';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Plus, Trash2, Play, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GameConfig() {
    const router = useRouter();
    const initGame = useGameStore((state) => state.initGame);
    const categories = getCategories();

    const [playerNames, setPlayerNames] = useState<string[]>(['', '', '']);
    const [selectedCategory, setSelectedCategory] = useState<string>(categories[0].id);
    const [error, setError] = useState<string>('');

    const addPlayer = () => {
        if (playerNames.length < 10) {
            setPlayerNames([...playerNames, '']);
        }
    };

    const removePlayer = (index: number) => {
        if (playerNames.length > 3) {
            const newNames = playerNames.filter((_, i) => i !== index);
            setPlayerNames(newNames);
        }
    };

    const handleNameChange = (index: number, value: string) => {
        const newNames = [...playerNames];
        newNames[index] = value;
        setPlayerNames(newNames);
    };

    const handleStartGame = () => {
        // Validation
        const filledNames = playerNames.map(n => n.trim()).filter(Boolean);

        if (filledNames.length < 3) {
            setError('Mínimo 3 jugadores requeridos');
            return;
        }

        if (filledNames.length !== playerNames.length) {
            setError('Completa todos los nombres');
            return;
        }

        const uniqueNames = new Set(filledNames);
        if (uniqueNames.size !== filledNames.length) {
            setError('No pueden haber nombres repetidos');
            return;
        }

        initGame(filledNames, selectedCategory);
        router.push('/game');
    };

    return (
        <Card className="w-full max-w-md mx-auto border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-xl">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-center text-primary flex items-center justify-center gap-2">
                    <Users className="w-6 h-6" /> Configuración
                </CardTitle>
                <CardDescription className="text-center text-zinc-400">
                    Agrega de 3 a 10 jugadores para comenzar
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">

                {/* Category Selection */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Categoría</label>
                    <Select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-white"
                    >
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.emoji} {cat.name}
                            </option>
                        ))}
                    </Select>
                </div>

                {/* Players List */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-zinc-300">Jugadores ({playerNames.length})</label>
                    {playerNames.map((name, index) => (
                        <div key={index} className="flex gap-2">
                            <Input
                                placeholder={`Jugador ${index + 1}`}
                                value={name}
                                onChange={(e) => handleNameChange(index, e.target.value)}
                                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                            />
                            {playerNames.length > 3 && (
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removePlayer(index)}
                                    className="text-zinc-400 hover:text-red-400 hover:bg-zinc-800"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            )}
                        </div>
                    ))}

                    {playerNames.length < 10 && (
                        <Button
                            variant="outline"
                            onClick={addPlayer}
                            className="w-full border-dashed border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/50"
                        >
                            <Plus className="w-4 h-4 mr-2" /> Agregar Jugador
                        </Button>
                    )}
                </div>

                {error && (
                    <div className="text-red-400 text-sm text-center bg-red-900/20 p-2 rounded">
                        {error}
                    </div>
                )}

                <Button
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-6 text-lg shadow-lg shadow-purple-900/20"
                    onClick={handleStartGame}
                >
                    <Play className="w-5 h-5 mr-2" /> Iniciar Juego
                </Button>
            </CardContent>
        </Card>
    );
}
