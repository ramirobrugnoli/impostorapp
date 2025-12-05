import wordsData from '@/data/words.json';
import { Player, Category } from '@/types/game';

// Helper to get random item from array
function getRandomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

export function getCategories(): Category[] {
    return wordsData.categories;
}

export function getRandomWord(categoryId: string): { word: string; category: Category } {
    const category = wordsData.categories.find(c => c.id === categoryId);
    if (!category) {
        throw new Error(`Category ${categoryId} not found`);
    }

    const word = getRandomItem(category.words);
    return { word, category };
}

export function assignRoles(playerNames: string[], word: string): Player[] {
    const impostorIndex = Math.floor(Math.random() * playerNames.length);

    return playerNames.map((name, index) => {
        const isImpostor = index === impostorIndex;
        return {
            id: crypto.randomUUID(),
            name,
            role: isImpostor ? 'impostor' : 'normal',
            word: isImpostor ? null : word, // Impostor doesn't see the word
            isEliminated: false,
            hasSeenCard: false
        };
    });
}
