import React from 'react';
import { Smartphone, Download, Search, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppCard } from '../components/AppCard';
import { CategoryFilter } from '../components/CategoryFilter';

export const AppsView: React.FC = () => {
  const { projects, searchQuery, setSearchQuery, selectedCategory, setCurrentTab } = useApp();

  const appProjects = projects.filter(p => p.type === 'app' || p.type === 'tool');

  const filteredApps = appProjects.filter(p => {
    // Category check
    if (selectedCategory !== 'All' && p.category !== selectedCategory) {
      return false;
    }
    // Search query check
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.techStack.some(t => t.toLowerCase().includes(q)) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  const totalAppDownloads = appProjects.reduce((acc, curr) => acc + curr.downloadCount, 0);

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto px-4">
      
      {/* Navigation Back Button */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => {
            setCurrentTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-bold text-xs border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-100 via-white to-cyan-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-cyan-950/30 border border-slate-200 dark:border-cyan-500/30 space-y-4 shadow-md dark:shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 mb-2">
              <Smartphone className="w-4 h-4" /> Official Android Hub
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Android Apps & APK Center</h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1 max-w-xl">
              Download clean, high-performance Android applications created by Devil Rashed. Features VPN security, code editors, and utility clean engines.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 text-center shrink-0 space-y-1 shadow-sm">
            <span className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400 font-mono">
              {totalAppDownloads.toLocaleString()}+
            </span>
            <span className="block text-[10px] uppercase font-bold text-slate-500 dark:text-zinc-400">Total Serves</span>
          </div>
        </div>

        {/* Inline Search Bar */}
        <div className="relative max-w-xl">
          <Search className="w-5 h-5 text-indigo-600 dark:text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search APKs by name, feature, or tag (e.g. VPN, Editor, Cleaner)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500/60 shadow-sm"
          />
        </div>
      </div>

      {/* Category Pills Filter */}
      <CategoryFilter />

      {/* App Cards Grid */}
      {filteredApps.length === 0 ? (
        <div className="py-16 text-center text-slate-600 dark:text-zinc-400 bg-white dark:bg-zinc-900/40 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-sm">
          <Smartphone className="w-12 h-12 text-slate-400 dark:text-zinc-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 dark:text-zinc-200">No Android Apps match your filter</h3>
          <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">Try clearing your search keyword or switching category tabs.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map(project => (
            <AppCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};
