import React from 'react';
import { Shield, Users, Download, Lock, Mail, Heart, Send, Facebook, Code2, ArrowUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONTACT_INFO } from '../data/initialData';

export const Footer: React.FC = () => {
  const { setCurrentTab, visitorCount, projects } = useApp();

  const totalDownloads = projects.reduce((acc, curr) => acc + curr.downloadCount, 0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-zinc-800/80 bg-slate-100 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400 text-xs pt-12 pb-8 overflow-hidden transition-colors">
      {/* Background Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-indigo-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200 dark:border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              </div>
              <span className="text-base font-bold text-slate-900 dark:text-zinc-100">Devil Rashed</span>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-xs">
              Developer • Website Creator • Android App Creator.
              Building high-performance web applications and secure Android APKs.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-zinc-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Vercel & Cloud Run Serverless Ready</span>
            </div>
          </div>

          {/* Realtime Stats Box */}
          <div className="space-y-3">
            <h4 className="text-slate-900 dark:text-zinc-200 font-semibold text-xs tracking-wider uppercase">Live Platform Stats</h4>
            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 space-y-2 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400">
                  <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                  <span>Unique Visitors:</span>
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-zinc-200">{visitorCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400">
                  <Download className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Total APK Serves:</span>
                </span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">{totalDownloads.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400">
                  <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Verified Projects:</span>
                </span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-300">{projects.length}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-slate-900 dark:text-zinc-200 font-semibold text-xs tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-slate-600 dark:text-zinc-400">
              <li>
                <button onClick={() => setCurrentTab('apps')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Android Apps (.apk)
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('websites')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Web Applications
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('downloads')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Download Center
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('gallery')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Screenshot Gallery
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('admin')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1">
                  <Lock className="w-3 h-3 text-indigo-600 dark:text-cyan-400" /> Admin Control
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Direct Connect */}
          <div className="space-y-3">
            <h4 className="text-slate-900 dark:text-zinc-200 font-semibold text-xs tracking-wider uppercase">Social & Legal</h4>
            <div className="flex flex-wrap gap-2">
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-zinc-800 transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-cyan-600 dark:hover:text-cyan-400 border border-slate-200 dark:border-zinc-800 transition-colors"
                title="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <button
                onClick={() => setCurrentTab('contact')}
                className="p-2 rounded-lg bg-white hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-zinc-800 transition-colors"
                title="Contact Email"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3 pt-2 text-slate-500 dark:text-zinc-400">
              <button onClick={() => setCurrentTab('privacy')} className="hover:underline">Privacy Policy</button>
              <span>•</span>
              <button onClick={() => setCurrentTab('terms')} className="hover:underline">Terms of Service</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 dark:text-zinc-400 text-xs">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Devil Rashed. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for Web & Android creators.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
