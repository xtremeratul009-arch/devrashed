import React from 'react';
import { Image as ImageIcon, Eye, Smartphone, Globe, Sparkles, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const GalleryView: React.FC = () => {
  const { projects, openLightbox, setCurrentTab } = useApp();

  // Flatten all project screenshots with project context
  const galleryItems = projects.flatMap(p => 
    (p.screenshots.length > 0 ? p.screenshots : [p.previewImage]).map((imgUrl, imgIndex) => ({
      project: p,
      imgUrl,
      imgIndex
    }))
  );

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
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-100 via-white to-indigo-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-indigo-950/30 border border-slate-200 dark:border-indigo-500/30 space-y-2 shadow-md dark:shadow-2xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20 mb-1">
          <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Screenshot Showcase
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">Project Screenshot Gallery</h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-xl">
          Inspect full-resolution user interface captures and mobile app screenshots. Click any image to open the interactive lightbox with zoom and keyboard controls.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {galleryItems.map((item, idx) => (
          <div
            key={idx}
            onClick={() => openLightbox(item.project, item.imgIndex)}
            className="group relative h-60 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/80 hover:border-cyan-500/60 shadow-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
          >
            <img
              src={item.imgUrl}
              alt={`${item.project.title} screenshot`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Top Project Badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-950/80 text-[10px] font-bold text-zinc-300 border border-zinc-800 backdrop-blur-md">
              {item.project.type === 'app' ? (
                <Smartphone className="w-3 h-3 text-cyan-400" />
              ) : (
                <Globe className="w-3 h-3 text-indigo-400" />
              )}
              <span className="truncate max-w-[120px]">{item.project.title}</span>
            </div>

            {/* Bottom Details Overlay */}
            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-xs text-zinc-300">
              <span className="font-semibold text-zinc-100 line-clamp-1">{item.project.title}</span>
              <span className="p-1.5 rounded-lg bg-indigo-600 text-white shrink-0 shadow-md">
                <Eye className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
