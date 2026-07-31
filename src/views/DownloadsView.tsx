import React, { useState } from 'react';
import { Download, ShieldCheck, Search, Copy, Check, Smartphone, FileText, Sparkles, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DownloadsView: React.FC = () => {
  const { projects, openDownloadModal, addToast, setCurrentTab } = useApp();
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const downloadableProjects = projects.filter(p => p.type === 'app' || p.type === 'tool' || p.downloadUrl !== '#');

  const filtered = downloadableProjects.filter(p => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.version.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const handleCopyChecksum = (hash: string, id: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedId(id);
    addToast('SHA256 Checksum copied!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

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
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-100 via-white to-cyan-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-cyan-950/30 border border-slate-200 dark:border-cyan-500/30 space-y-4 shadow-md dark:shadow-2xl">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 mb-2">
            <Download className="w-4 h-4" /> Download Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">APK & Tools Download Directory</h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1 max-w-xl">
            Official repository of Devil Rashed software packages. Download Android APKs, developer tools, and security clients with verified SHA256 checksums.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl">
          <Search className="w-5 h-5 text-indigo-600 dark:text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search downloads by package name or version..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-sm focus:outline-none focus:border-indigo-500 dark:focus:border-cyan-500/60 shadow-sm"
          />
        </div>
      </div>

      {/* Downloads Table */}
      <div className="rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 overflow-hidden shadow-md dark:shadow-2xl backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm text-slate-700 dark:text-zinc-300">
            <thead className="bg-slate-100 dark:bg-zinc-950/80 text-slate-700 dark:text-zinc-400 font-semibold border-b border-slate-200 dark:border-zinc-800/80 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="py-4 px-6">Software Package</th>
                <th className="py-4 px-4">Version</th>
                <th className="py-4 px-4">Size</th>
                <th className="py-4 px-4">System Req</th>
                <th className="py-4 px-4">Downloads</th>
                <th className="py-4 px-4">SHA256 Hash</th>
                <th className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-zinc-800/60">
              {filtered.map(project => (
                <tr key={project.id} className="hover:bg-slate-50 dark:hover:bg-zinc-800/40 transition-colors group">
                  
                  {/* Name & Icon */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={project.icon || project.previewImage}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-zinc-700/80 shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 dark:text-zinc-500">{project.category}</span>
                      </div>
                    </div>
                  </td>

                  {/* Version */}
                  <td className="py-4 px-4 font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                    {project.version}
                  </td>

                  {/* Size */}
                  <td className="py-4 px-4 font-medium text-slate-700 dark:text-zinc-300">
                    {project.size}
                  </td>

                  {/* Req */}
                  <td className="py-4 px-4 text-slate-600 dark:text-zinc-400 text-xs">
                    {project.androidVersion}
                  </td>

                  {/* Downloads */}
                  <td className="py-4 px-4 font-mono text-slate-700 dark:text-zinc-300">
                    {project.downloadCount.toLocaleString()}
                  </td>

                  {/* Checksum */}
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleCopyChecksum(project.checksum, project.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-zinc-950 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 font-mono text-[11px] text-slate-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors max-w-[140px] truncate"
                      title="Copy full SHA256 Hash"
                    >
                      {copiedId === project.id ? (
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-400 dark:text-zinc-500 shrink-0" />
                      )}
                      <span className="truncate">{project.checksum.substring(0, 10)}...</span>
                    </button>
                  </td>

                  {/* Action */}
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => openDownloadModal(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
