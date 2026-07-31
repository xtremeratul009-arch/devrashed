import React from 'react';
import { AlertCircle, Home, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotFoundView: React.FC = () => {
  const { setCurrentTab } = useApp();

  return (
    <div className="py-20 text-center max-w-md mx-auto px-4 space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-rose-600/20 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto animate-bounce">
        <AlertCircle className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-white font-mono">404</h1>
        <h2 className="text-lg font-bold text-zinc-200">Package or Page Not Found</h2>
        <p className="text-xs text-zinc-400">
          The requested page or software download node does not exist or has been relocated.
        </p>
      </div>

      <div className="flex justify-center gap-3 pt-2">
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg transition-colors"
        >
          <Home className="w-4 h-4" /> Return to Home
        </button>

        <button
          onClick={() => setCurrentTab('apps')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-bold text-xs border border-zinc-800 transition-colors"
        >
          <Smartphone className="w-4 h-4 text-cyan-400" /> Browse Apps
        </button>
      </div>
    </div>
  );
};
