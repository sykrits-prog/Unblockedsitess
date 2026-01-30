import React from 'react';
import { GameCategory } from '../types.ts';

interface SidebarProps {
  activeCategory: GameCategory;
  onCategoryChange: (cat: GameCategory) => void;
}

const NAV_ITEMS: { id: GameCategory; icon: string; label: string }[] = [
  { id: "all", icon: "fa-grip-vertical", label: "Dashboard" },
  { id: "arcade", icon: "fa-fire", label: "Arcade" },
  { id: "strategy", icon: "fa-chess", label: "Strategy" },
  { id: "puzzle", icon: "fa-brain", label: "Puzzle" },
  { id: "sports", icon: "fa-volleyball-ball", label: "Sports" },
  { id: "other", icon: "fa-ellipsis-h", label: "Others" }
];

export const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col py-6 px-3 gap-1 hidden md:flex shrink-0">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onCategoryChange(item.id)}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${
            activeCategory === item.id 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
          }`}
        >
          <div className={`w-5 flex justify-center text-base`}>
            <i className={`fas ${item.icon}`}></i>
          </div>
          <span>{item.label}</span>
          {activeCategory === item.id && (
            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 shadow-sm"></div>
          )}
        </button>
      ))}
      
      <div className="mt-auto px-4 py-4">
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">Study Tip</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
            Take a 5-minute break every 25 minutes of module interaction to stay sharp.
          </p>
        </div>
      </div>
    </aside>
  );
};