import React from 'react';
import { motion } from 'motion/react';
import { Download, Smartphone, Star, Share2, Heart, Images, ShieldCheck, Clock, Bell, BellRing } from 'lucide-react';
import { ProjectItem } from '../types';
import { useApp } from '../context/AppContext';

interface AppCardProps {
  project: ProjectItem;
}

export const AppCard: React.FC<AppCardProps> = ({ project }) => {
  const { toggleFavorite, isFavorite, openLightbox, openDownloadModal, addToast, toggleNotifyProject, isSubscribedProject } = useApp();
  const favorite = isFavorite(project.id);
  const isSubscribed = isSubscribedProject(project.id);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = window.location.origin + '?app=' + project.id;
    if (navigator.share) {
      navigator.share({
        title: project.title + ' APK',
        text: project.description,
        url: shareUrl
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      addToast('App link copied to clipboard!', 'success');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-zinc-900/70 hover:bg-slate-50/80 dark:hover:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800/80 hover:border-cyan-500/50 shadow-md hover:shadow-xl dark:shadow-xl hover:shadow-cyan-500/10 overflow-hidden backdrop-blur-sm transition-all duration-300"
    >
      {/* Top Banner & Icon Section */}
      <div className="relative p-5 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 border-b border-slate-200/80 dark:border-zinc-800/80">
        <div className="flex items-start justify-between gap-4">
          
          <div className="flex items-center gap-4">
            {/* App Icon */}
            <div 
              onClick={() => openLightbox(project, 0)}
              className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-zinc-700/80 shadow-md cursor-pointer group-hover:scale-105 transition-transform duration-300 shrink-0 bg-slate-200 dark:bg-zinc-950"
            >
              <img
                src={project.icon || project.previewImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/5 dark:bg-black/10 group-hover:bg-transparent transition-colors" />
            </div>

            {/* Title & Specs */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {project.isUpcoming ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/90 text-slate-950 border border-amber-300 shadow-sm flex items-center gap-1 animate-pulse">
                    <Clock className="w-3 h-3 text-slate-950" /> COMING SOON
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                    Android APK
                  </span>
                )}
                <span className="text-xs font-mono font-semibold text-slate-600 dark:text-zinc-300">
                  {project.version}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors line-clamp-1 mt-1">
                {project.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mt-1 font-medium">
                <span>{project.size}</span>
                <span>•</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{project.androidVersion}</span>
              </div>
            </div>
          </div>

          {/* Top Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => toggleFavorite(project.id)}
              className="p-2 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-rose-500 transition-colors border border-slate-200 dark:border-zinc-800"
              title="Bookmark / Favorite"
            >
              <Heart className={`w-4 h-4 ${favorite ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors border border-slate-200 dark:border-zinc-800"
              title="Share APK"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        
        {/* Description & Features */}
        <div className="space-y-3">
          <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Quick Feature Highlights */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">Key Features:</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-700 dark:text-zinc-300">
                {project.features.slice(0, 4).map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-1.5 line-clamp-1">
                    <ShieldCheck className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Stats & Actions */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-zinc-800/80 space-y-3">
          
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-500 dark:text-amber-400 font-semibold gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{project.rating}</span>
              </div>
              <span>•</span>
              <span className="font-mono text-slate-700 dark:text-zinc-300 font-medium">
                {project.downloadCount.toLocaleString()} downloads
              </span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => openLightbox(project, 0)}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-semibold transition-colors border border-slate-200 dark:border-zinc-700/60"
            >
              <Images className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" /> Screenshots
            </button>

            {project.isUpcoming ? (
              <button
                onClick={() => toggleNotifyProject(project.id)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isSubscribed
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border-amber-500/30'
                }`}
                title={isSubscribed ? 'Subscribed to launch alerts' : 'Enable launch alerts for this upcoming app'}
              >
                {isSubscribed ? (
                  <>
                    <BellRing className="w-4 h-4 text-emerald-500 animate-pulse" />
                    <span>Subscribed ✔</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4 text-amber-500" />
                    <span>Notify Me</span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => openDownloadModal(project)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition-all"
              >
                <Download className="w-4 h-4" /> Download APK
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
