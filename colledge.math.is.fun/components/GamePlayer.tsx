import React from 'react';
import { Game } from '../types.ts';

interface GamePlayerProps {
  game: Game | null;
  onClose: () => void;
}

export const GamePlayer: React.FC<GamePlayerProps> = ({ game, onClose }) => {
  if (!game) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/95 flex flex-col p-4 md:p-8 animate-in fade-in zoom-in duration-200">
      <div className="max-w-7xl mx-auto w-full h-full flex flex-col">
        <header className="flex items-center justify-between mb-4 bg-white/5 p-4 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-red-500 transition-all shadow-lg"
            >
              <i className="fas fa-times"></i>
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Now Interactive</span>
              <h2 className="text-white font-bold text-lg">{game.title}</h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button 
              onClick={() => {
                const el = document.getElementById('game-frame');
                if (el?.requestFullscreen) el.requestFullscreen();
              }}
              className="bg-white/10 text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-white/20 transition-all border border-white/5"
            >
              <i className="fas fa-expand mr-2"></i> FULLSCREEN
            </button>
          </div>
        </header>

        <main className="flex-1 bg-black rounded-3xl overflow-hidden shadow-2xl relative border border-white/10">
          <iframe
            id="game-frame"
            src={game.url}
            title={game.title}
            className="w-full h-full"
            allow="fullscreen; gamepad; clipboard-read; clipboard-write; autoplay"
          />
        </main>
      </div>
    </div>
  );
};