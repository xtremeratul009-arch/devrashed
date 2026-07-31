import React from 'react';
import { Category } from '../types';
import { useApp } from '../context/AppContext';
import { Layers, Globe, Smartphone, Wrench, Shield, Code2 } from 'lucide-react';

export const CategoryFilter: React.FC = () => {
  const { selectedCategory, setSelectedCategory, projects } = useApp();

  const categories: Array<{ id: Category; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'All', label: 'All Projects', icon: Layers },
    { id: 'Websites', label: 'Websites', icon: Globe },
    { id: 'Android Apps', label: 'Android Apps', icon: Smartphone },
    { id: 'Tools', label: 'Tools', icon: Wrench },
    { id: 'Utilities', label: 'Utilities', icon: Shield },
    { id: 'Open Source', label: 'Open Source', icon: Code2 }
  ];

  const getCategoryCount = (cat: Category) => {
    if (cat === 'All') return projects.length;
    return projects.filter(p => p.category === cat).length;
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none select-none">
      {categories.map(cat => {
        const Icon = cat.icon;
        const isSelected = selectedCategory === cat.id;
        const count = getCategoryCount(cat.id);

        return (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 shrink-0 border ${
              isSelected
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white border-indigo-500 shadow-md shadow-indigo-600/25 font-semibold'
                : 'bg-white dark:bg-zinc-900/80 hover:bg-slate-100 dark:hover:bg-zinc-800/80 text-slate-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 border-slate-200 dark:border-zinc-800/80 shadow-sm'
            }`}
          >
            <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-200' : 'text-slate-500 dark:text-zinc-400'}`} />
            <span>{cat.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                isSelected
                  ? 'bg-indigo-900/80 text-cyan-200'
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
