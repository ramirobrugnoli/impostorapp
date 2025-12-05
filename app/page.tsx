import GameConfig from "@/components/game/GameConfig";
import { Ghost } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black text-zinc-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center mb-8 space-y-4">
        <div className="p-4 rounded-full bg-purple-500/10 border border-purple-500/20 shadow-[0_0_30px_-5px_rgba(168,85,247,0.3)] animate-pulse">
          <Ghost className="w-12 h-12 text-purple-400" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-200 to-zinc-600 text-center">
          EL IMPOSTOR
        </h1>
        <p className="text-zinc-400 text-center max-w-md">
          Descubre quién miente. Protege tu secreto. Sobrevive a la votación.
        </p>
      </div>

      <GameConfig />

      <footer className="mt-12 text-zinc-600 text-sm">
        Juego de deducción social
      </footer>
    </div>
  );
}
