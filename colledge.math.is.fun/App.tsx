import React, { useState, useMemo } from 'react';
import { games } from './data/games.ts';
import { Game, GameCategory } from './types.ts';
import { Navbar } from './components/Navbar.tsx';
import { Sidebar } from './components/Sidebar.tsx';
import { GameCard } from './components/GameCard.tsx';
import { GamePlayer } from './components/GamePlayer.tsx';

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<GameCategory>("all");
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  const filteredGames = useMemo(() => {
    const term = search.toLowerCase();
    return games.filter((g) => {
      const matchCat = category === "all" || g.category === category;
      const matchSearch = !term || 
        g.title.toLowerCase().includes(term) || 
        (g.tags || []).some(t => t.toLowerCase().includes(term));
      return matchCat && matchSearch;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar search={search} onSearchChange={setSearch} />
      
      <div className="flex pt-16 flex-1 h-[calc(100vh-64px)] overflow-hidden">
        <Sidebar activeCategory={category} onCategoryChange={setCategory} />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                {category === 'all' ? 'All Modules' : category.charAt(0).toUpperCase() + category.slice(1)}
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Explore your interactive math resources and tools.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filteredGames.map((game) => (
                <GameCard 
                  key={game.id} 
                  game={game} 
                  onOpen={setActiveGame} 
                />
              ))}

              {filteredGames.length === 0 && (
                <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-3xl mb-4">
                    🔍
                  </div>
                  <h3 className="text-lg font-semibold text-slate-700">No matches found</h3>
                  <p className="text-slate-500 text-sm max-w-xs mt-1">
                    Try adjusting your search terms or selecting a different category.
                  </p>
                  <button 
                    onClick={() => { setSearch(""); setCategory("all"); }}
                    className="mt-6 px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>

            <footer className="mt-20 py-8 border-t border-slate-200 text-center text-slate-400 text-xs font-medium uppercase tracking-widest">
              Colledge Math Hub &copy; 2025
            </footer>
          </div>
        </main>
      </div>

      {activeGame && (
        <GamePlayer game={activeGame} onClose={() => setActiveGame(null)} />
      )}
    </div>
  );
};

export default App;