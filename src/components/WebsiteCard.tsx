import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Share2, Heart, Eye, Sparkles, Star, Clock, ShieldCheck, Bell, BellRing } from 'lucide-react';
import { ProjectItem } from '../types';
import { useApp } from '../context/AppContext';

interface WebsiteCardProps {
  project: ProjectItem;
}

export const WebsiteCard: React.FC<WebsiteCardProps> = ({ project }) => {
  const { toggleFavorite, isFavorite, openLightbox, addToast, toggleNotifyProject, isSubscribedProject } = useApp();
  const favorite = isFavorite(project.id);
  const isSubscribed = isSubscribedProject(project.id);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = window.location.origin + '?project=' + project.id;
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: project.description,
        url: shareUrl
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      addToast('Project link copied to clipboard!', 'success');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col rounded-2xl bg-white dark:bg-zinc-900/70 hover:bg-slate-50 dark:hover:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800/80 hover:border-indigo-500/50 shadow-md hover:shadow-xl dark:shadow-xl hover:shadow-indigo-500/10 overflow-hidden backdrop-blur-sm transition-all duration-300"
    >
      {/* Top Image Preview Container */}
      <div 
        onClick={() => openLightbox(project, 0)}
        className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900 dark:bg-zinc-950 cursor-pointer"
      >
        <img
          src={project.previewImage}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 dark:from-zinc-950 via-slate-950/20 dark:via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Category & Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          {project.isUpcoming ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/90 text-slate-950 border border-amber-300 shadow-lg flex items-center gap-1 backdrop-blur-md animate-pulse">
              <Clock className="w-3 h-3 text-slate-950" /> COMING SOON
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zinc-950/80 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
              Web App
            </span>
          )}
          {project.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-amber-400" /> Featured
            </span>
          )}
        </div>

        {/* Favorite & Share Buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(project.id);
            }}
            className="p-2 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 backdrop-blur-md text-zinc-300 border border-zinc-800 hover:text-rose-400 transition-colors"
            title="Bookmark / Favorite"
          >
            <Heart className={`w-4 h-4 ${favorite ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-zinc-950/80 hover:bg-zinc-900 backdrop-blur-md text-zinc-300 border border-zinc-800 hover:text-cyan-400 transition-colors"
            title="Share Project"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Inspect Overlay Trigger */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600/90 text-white text-xs font-medium backdrop-blur-md shadow-lg">
          <Eye className="w-3.5 h-3.5" /> Quick Preview
        </div>
      </div>

      {/* Content Container */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors line-clamp-1">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 font-medium shrink-0">
              {project.version}
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-2 mb-3">
            {project.description}
          </p>

          {/* Key Features List */}
          {project.features && project.features.length > 0 && (
            <div className="mb-3 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider">Features:</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-700 dark:text-zinc-300">
                {project.features.slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-1 line-clamp-1">
                    <ShieldCheck className="w-3 h-3 text-indigo-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.techStack.map(tech => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-zinc-800/80 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
            <div className="flex items-center text-amber-500 dark:text-amber-400 font-semibold gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{project.rating}</span>
            </div>
            <span>•</span>
            <span>{project.developer}</span>
          </div>

          <div className="flex items-center gap-2">
            {project.isUpcoming ? (
              <button
                onClick={() => toggleNotifyProject(project.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  isSubscribed
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 border-amber-500/30'
                }`}
                title={isSubscribed ? 'Subscribed to launch alerts' : 'Notify me when launched'}
              >
                {isSubscribed ? (
                  <>
                    <BellRing className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                    <span>Subscribed ✔</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-3.5 h-3.5 text-amber-500" />
                    <span>Notify Me</span>
                  </>
                )}
              </button>
            ) : project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Visit Website
              </a>
            ) : (
              <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 text-xs font-medium">
                No Link Yet
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
