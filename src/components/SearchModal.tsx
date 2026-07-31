import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Download, ExternalLink, Sparkles, Smartphone, Globe, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    searchQuery,
    setSearchQuery,
    projects,
    openDownloadModal,
    openLightbox,
    setCurrentTab
  } = useApp();

  const inputRef = useRef<HTMLInputElement | null>(null);

  // Keyboard shortcut listener (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      } else if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const filtered = projects.filter(p => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.techStack.some(t => t.toLowerCase().includes(q)) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white dark:bg-zinc-950/95 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Header Input */}
          <div className="relative flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-zinc-800/80 bg-slate-50 dark:bg-zinc-900/50">
            <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search apps, websites, tags, or APKs... (e.g. VPN, React, Security)"
              className="w-full bg-transparent text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm sm:text-base focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 text-slate-400 dark:text-zinc-400 hover:text-slate-700 dark:hover:text-zinc-200 mr-2"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsSearchModalOpen(false)}
              className="px-2 py-1 text-xs font-mono bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 rounded-md border border-slate-300 dark:border-zinc-700"
            >
              ESC
            </button>
          </div>

          {/* Quick Category Chips */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-200 dark:border-zinc-800/50 bg-slate-100/50 dark:bg-zinc-900/30 overflow-x-auto text-xs text-slate-600 dark:text-zinc-400 scrollbar-none">
            <span className="shrink-0 text-slate-500 dark:text-zinc-500 font-medium">Quick Tags:</span>
            {['APK', 'VPN', 'Security', 'React', 'Flutter', 'Next.js', 'Tools'].map(tag => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-600/30 hover:text-indigo-600 dark:hover:text-indigo-300 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700/50 transition-colors shrink-0 shadow-sm"
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Search Results List */}
          <div className="overflow-y-auto p-4 space-y-3 flex-1 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-zinc-700">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-slate-500 dark:text-zinc-400">
                <Shield className="w-10 h-10 text-slate-400 dark:text-zinc-600 mx-auto mb-2 animate-bounce" />
                <p className="text-sm font-medium text-slate-800 dark:text-zinc-300">No matching projects found</p>
                <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">Try searching for "VPN", "Code Editor", "CyberVault", or "React"</p>
              </div>
            ) : (
              filtered.map(project => (
                <div
                  key={project.id}
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900/60 hover:bg-slate-100 dark:hover:bg-zinc-900 border border-slate-200 dark:border-zinc-800/80 hover:border-indigo-500/50 transition-all duration-200 gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <img
                      src={project.icon || project.previewImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-zinc-700/60 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                          {project.title}
                        </h4>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          project.type === 'app' 
                            ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20'
                            : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20'
                        }`}>
                          {project.type === 'app' ? 'APK' : 'Web'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-1 mt-0.5">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-500 dark:text-zinc-500">
                        <span className="text-slate-700 dark:text-zinc-300 font-mono">{project.version}</span>
                        <span>•</span>
                        <span>{project.size}</span>
                        <span>•</span>
                        <span className="text-amber-500 dark:text-amber-400 font-medium">★ {project.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200 dark:border-zinc-800/60">
                    {project.type === 'app' || project.type === 'tool' ? (
                      <button
                        onClick={() => {
                          setIsSearchModalOpen(false);
                          openDownloadModal(project);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                    ) : (
                      <a
                        href={project.liveDemoUrl || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsSearchModalOpen(false)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                    <button
                      onClick={() => {
                        setIsSearchModalOpen(false);
                        openLightbox(project, 0);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 text-xs transition-colors"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Info */}
          <div className="px-4 py-2.5 bg-slate-100 dark:bg-zinc-900/80 border-t border-slate-200 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-500">
            <span>Showing {filtered.length} of {projects.length} creations</span>
            <button
              onClick={() => {
                setIsSearchModalOpen(false);
                setCurrentTab('apps');
              }}
              className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Explore All Catalog
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
