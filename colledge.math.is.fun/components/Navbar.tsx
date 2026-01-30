import React from 'react';

interface NavbarProps {
  search: string;
  onSearchChange: (val: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ search, onSearchChange }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center px-6">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 text-white w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
          <i className="fas fa-graduation-cap text-lg"></i>
        </div>
        <span className="font-extrabold text-xl text-slate-900 tracking-tight">
          MATH<span className="text-indigo-600">HUB</span>
        </span>
      </div>

      <div className="flex-1 max-w-2xl mx-auto px-8">
        <div className="relative group">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search study modules..."
            className="w-full bg-slate-100 py-2.5 pl-11 pr-4 rounded-xl border-none outline-none text-sm font-medium focus:bg-white focus:ring-2 focus:ring-indigo-500/10 transition-all border border-transparent focus:border-slate-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 text-slate-500">
        <button className="hover:text-indigo-600 transition-colors">
          <i className="fas fa-book text-lg"></i>
        </button>
        <button className="hover:text-indigo-600 transition-colors">
          <i className="fas fa-user-circle text-xl"></i>
        </button>
      </div>
    </nav>
  );
};