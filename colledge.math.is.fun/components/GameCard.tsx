import React from 'react';
import { Game } from '../types.ts';

interface GameCardProps {
  game: Game;
  onOpen: (g: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onOpen }) => {
  return (
    <div
      onClick={() => onOpen(game)}
      className="group bg-white rounded-2xl p-4 border border-slate-200 card-hover cursor-pointer flex flex-col select-none"
    >
      <div className="aspect-[4/3] bg-slate-50 rounded-xl overflow-hidden mb-4 relative flex items-center justify-center">
        <div 
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-md transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${game.color}15` }}
        >
          {game.icon}
        </div>
        <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-colors duration-300"></div>
      </div>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded-lg">
            {game.category}
          </span>
        </div>
        <h3 className="font-bold text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
          {game.title}
        </h3>
        <p className="text-slate-500 text-[11px] mt-1 line-clamp-2 leading-relaxed font-medium">
          {game.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex gap-1">
          {game.tags?.slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] text-slate-400 font-bold uppercase">#{tag}</span>
          ))}
        </div>
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
          <i className="fas fa-play text-[10px]"></i>
        </div>
      </div>
    </div>
  );
};