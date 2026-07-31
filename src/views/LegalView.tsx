import React from 'react';
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PrivacyPolicyView: React.FC = () => {
  const { setCurrentTab } = useApp();

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto px-4">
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

      <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-6 shadow-2xl">
        <div className="border-b border-zinc-800 pb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-2">
            <ShieldCheck className="w-4 h-4" /> Official Policy
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Privacy Policy</h1>
          <p className="text-xs text-zinc-400 mt-1">Last updated: June 2026</p>
        </div>

        <div className="space-y-4 text-xs text-zinc-300 leading-relaxed">
          <p>
            At <strong>Devil Rashed</strong>, privacy is a fundamental core principle. We do not collect, monetize, or sell personal telemetry data from users downloading our Android application packages (.apk) or visiting our web applications.
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">1. Local Storage & Zero Cookies</h3>
          <p>
            All user settings, including dark/light theme preferences, bookmarked favorite projects, and admin state, are strictly persisted inside your browser’s local storage (`localStorage`). No tracking cookies or advertising pixels are injected.
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">2. Package Safety & SHA256 Hashes</h3>
          <p>
            Every software package compiled and distributed by Devil Rashed undergoes static malware analysis. SHA256 integrity hash tags are provided openly to allow independent binary verification prior to installation.
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">3. Direct Contact</h3>
          <p>
            For questions regarding software safety or source code verification, reach out directly at <span className="text-cyan-400 font-mono">devilrashed.dev@gmail.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsView: React.FC = () => {
  const { setCurrentTab } = useApp();

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto px-4">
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

      <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-6 shadow-2xl">
        <div className="border-b border-zinc-800 pb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
            <FileText className="w-4 h-4" /> Legal Terms
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Terms of Service</h1>
          <p className="text-xs text-zinc-400 mt-1">Last updated: June 2026</p>
        </div>

        <div className="space-y-4 text-xs text-zinc-300 leading-relaxed">
          <p>
            By accessing and downloading software packages or web tools from <strong>Devil Rashed</strong>, you agree to comply with the following usage terms.
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">1. Software License & Personal Use</h3>
          <p>
            All Android application packages (.apk) and web tools are provided for personal, non-commercial use unless accompanied by an explicit open-source software license (e.g., MIT, Apache 2.0).
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">2. Reverse Engineering & Redistribution</h3>
          <p>
            Decompilation for educational and security auditing purposes is permitted. Modification and unauthorized commercial re-selling of pre-compiled APK binaries under different branding is prohibited.
          </p>

          <h3 className="text-sm font-bold text-zinc-100 pt-2">3. Disclaimer of Warranty</h3>
          <p>
            All software is distributed "as is" without implied warranty. Users are responsible for verifying package integrity before granting Android system permissions.
          </p>
        </div>
      </div>
    </div>
  );
};
