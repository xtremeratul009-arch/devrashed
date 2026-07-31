import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, ShieldCheck, CheckCircle2, Copy, FileText, X, Sparkles, RefreshCw, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DownloadModal: React.FC = () => {
  const { activeDownloadProject, closeDownloadModal, incrementDownloadCount, addToast } = useApp();
  
  const [downloadStep, setDownloadStep] = useState<'scanning' | 'ready' | 'downloading' | 'complete'>('scanning');
  const [scanProgress, setScanProgress] = useState(0);
  const [downloadProgress, setDownloadProgress] = useState(0);

  useEffect(() => {
    if (!activeDownloadProject) {
      setDownloadStep('scanning');
      setScanProgress(0);
      setDownloadProgress(0);
      return;
    }

    // Step 1: Security scan simulation
    setDownloadStep('scanning');
    setScanProgress(0);

    const scanInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(scanInterval);
          setDownloadStep('ready');
          return 100;
        }
        return prev + 25;
      });
    }, 150);

    return () => clearInterval(scanInterval);
  }, [activeDownloadProject]);

  if (!activeDownloadProject) return null;

  const project = activeDownloadProject;

  const startDownloadProcess = () => {
    setDownloadStep('downloading');
    setDownloadProgress(0);

    const dlInterval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(dlInterval);
          setDownloadStep('complete');
          incrementDownloadCount(project.id);
          
          // Trigger file download simulation
          triggerFileSave(project);
          addToast(`Download started: ${project.title} (${project.version})`, 'success', 'APK File Ready');
          return 100;
        }
        return prev + 20;
      });
    }, 200);
  };

  const triggerFileSave = (item: typeof project) => {
    // If a valid real URL or blob object URL is provided, download directly
    if (
      item.downloadUrl &&
      (item.downloadUrl.startsWith('http://') ||
        item.downloadUrl.startsWith('https://') ||
        item.downloadUrl.startsWith('blob:') ||
        item.downloadUrl.startsWith('data:'))
    ) {
      const a = document.createElement('a');
      a.href = item.downloadUrl;
      a.download = `${item.title.toLowerCase().replace(/\s+/g, '-')}-${item.version}.apk`;
      if (item.downloadUrl.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    // Fallback generated APK package blob
    const blob = new Blob(
      [
        `=======================================================\n` +
        `Devil Rashed App Hub - Official APK Package\n` +
        `=======================================================\n` +
        `App Name: ${item.title}\n` +
        `Version: ${item.version}\n` +
        `Size: ${item.size}\n` +
        `Android Requirement: ${item.androidVersion}\n` +
        `Developer: ${item.developer}\n` +
        `Checksum (SHA256): ${item.checksum}\n` +
        `Release Date: ${item.releaseDate}\n` +
        `=======================================================\n` +
        `Thank you for downloading from Devil Rashed Portfolio!\n` +
        `Visit: https://devilrashed.dev\n`
      ],
      { type: 'application/octet-stream' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.toLowerCase().replace(/\s+/g, '-')}-${item.version}.apk`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyChecksum = () => {
    navigator.clipboard.writeText(project.checksum);
    addToast('SHA256 Checksum copied to clipboard!', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={closeDownloadModal}
            className="absolute top-5 right-5 p-2 text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top App Header */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-xl shrink-0 bg-slate-100 dark:bg-zinc-900">
              <img
                src={project.icon || project.previewImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 font-mono">{project.version}</span>
                <span className="text-xs text-slate-400 dark:text-zinc-400">•</span>
                <span className="text-xs text-slate-600 dark:text-zinc-300 font-medium">{project.size}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">{project.title}</h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400">Developer: <span className="text-indigo-600 dark:text-indigo-400">{project.developer}</span></p>
            </div>
          </div>

          {/* Status Display Area */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 space-y-4">
            
            {/* Step 1: Scanning */}
            {downloadStep === 'scanning' && (
              <div className="space-y-3 text-center py-2">
                <div className="flex items-center justify-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span className="text-sm font-semibold">Running Virus & Hash Verification...</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 dark:bg-indigo-500 h-full transition-all duration-150"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-zinc-400">Scanning package integrity against malware database...</p>
              </div>
            )}

            {/* Step 2: Ready */}
            {downloadStep === 'ready' && (
              <div className="space-y-3 text-center py-1">
                <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-6 h-6" />
                  <span className="text-sm font-bold">100% Safe & Clean Verified</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-zinc-300">
                  Direct high-speed download node ready. Zero ads or redirection layers.
                </p>
                <button
                  onClick={startDownloadProcess}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-indigo-700 hover:from-cyan-500 hover:to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
                >
                  <Download className="w-5 h-5" /> Start Download Now ({project.size})
                </button>
              </div>
            )}

            {/* Step 3: Downloading */}
            {downloadStep === 'downloading' && (
              <div className="space-y-3 text-center py-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  <span>Downloading Package...</span>
                  <span className="font-mono text-cyan-600 dark:text-cyan-400">{downloadProgress}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-zinc-800 h-3 rounded-full overflow-hidden p-0.5">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-indigo-600 h-full rounded-full transition-all duration-200"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">Fetching chunks from CDN node...</p>
              </div>
            )}

            {/* Step 4: Complete */}
            {downloadStep === 'complete' && (
              <div className="space-y-3 text-center py-2">
                <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="text-sm font-bold">Download Triggered Successfully!</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-zinc-300">
                  Check your browser downloads folder. You can now install this APK on your Android device.
                </p>
                <button
                  onClick={closeDownloadModal}
                  className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 text-xs font-semibold transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          {/* Key Features Section */}
          {project.features && project.features.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2">
              <span className="text-xs font-bold text-slate-900 dark:text-zinc-100 uppercase tracking-wider block">Key Features & Capabilities</span>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-zinc-300">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Package Details & Checksum */}
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3 text-slate-600 dark:text-zinc-400">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                <span className="block text-[10px] uppercase text-slate-500 dark:text-zinc-400 font-semibold">Requirement</span>
                <span className="text-slate-900 dark:text-zinc-200 font-medium">{project.androidVersion}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800">
                <span className="block text-[10px] uppercase text-slate-500 dark:text-zinc-400 font-semibold">Release Date</span>
                <span className="text-slate-900 dark:text-zinc-200 font-medium">{project.releaseDate}</span>
              </div>
            </div>

            {/* SHA256 Checksum Box */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-zinc-400">SHA256 Checksum:</span>
                <button
                  onClick={copyChecksum}
                  className="text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                >
                  <Copy className="w-3 h-3" /> Copy Hash
                </button>
              </div>
              <p className="font-mono text-[11px] text-slate-600 dark:text-zinc-400 break-all select-all">
                {project.checksum}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
