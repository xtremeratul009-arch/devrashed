import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, Smartphone, Download, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ScreenshotGalleryModal: React.FC = () => {
  const { activeLightbox, closeLightbox, openDownloadModal, addToast } = useApp();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeLightbox) {
      setCurrentIndex(activeLightbox.index || 0);
      setZoomLevel(1);
    }
  }, [activeLightbox]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeLightbox) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '+') {
        setZoomLevel(prev => Math.min(prev + 0.5, 3));
      } else if (e.key === '-') {
        setZoomLevel(prev => Math.max(prev - 0.5, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightbox, currentIndex]);

  if (!activeLightbox) return null;

  const { project } = activeLightbox;
  const screenshots = project.screenshots.length > 0 ? project.screenshots : [project.previewImage];

  const handleNext = () => {
    setZoomLevel(1);
    setCurrentIndex(prev => (prev + 1) % screenshots.length);
  };

  const handlePrev = () => {
    setZoomLevel(1);
    setCurrentIndex(prev => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const toggleZoom = () => {
    setZoomLevel(prev => (prev === 1 ? 1.8 : 1));
  };

  const toggleFullscreenMode = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleShareImage = () => {
    const url = screenshots[currentIndex];
    navigator.clipboard.writeText(url);
    addToast('Screenshot image URL copied to clipboard!', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl select-none">
        
        {/* Top Control Bar */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/80 to-transparent z-20 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img
              src={project.icon || project.previewImage}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-cover border border-zinc-700"
            />
            <div>
              <h3 className="text-sm font-bold text-zinc-100">{project.title}</h3>
              <p className="text-xs text-zinc-400">
                Screenshot {currentIndex + 1} of {screenshots.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleZoom}
              className="p-2 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
              title="Toggle Zoom (1x / 1.8x)"
            >
              {zoomLevel > 1 ? <ZoomOut className="w-4 h-4 text-cyan-400" /> : <ZoomIn className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleFullscreenMode}
              className="p-2 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors hidden sm:flex"
              title="Fullscreen"
            >
              <Maximize className="w-4 h-4" />
            </button>

            <button
              onClick={handleShareImage}
              className="p-2 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
              title="Copy Image URL"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {project.type === 'app' && (
              <button
                onClick={() => {
                  closeLightbox();
                  openDownloadModal(project);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download APK
              </button>
            )}

            <button
              onClick={closeLightbox}
              className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 border border-rose-500/30 transition-colors ml-2"
              title="Close Lightbox (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Previous Button */}
        {screenshots.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-2xl bg-zinc-900/80 hover:bg-indigo-600 text-zinc-200 hover:text-white border border-zinc-800 transition-all backdrop-blur-md"
            title="Previous Screenshot"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Main Image Stage */}
        <div className="relative w-full h-full flex items-center justify-center p-8 sm:p-16 overflow-hidden">
          <motion.img
            key={currentIndex}
            src={screenshots[currentIndex]}
            alt={`Screenshot ${currentIndex + 1}`}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: zoomLevel }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl border border-zinc-800/80 cursor-zoom-in"
            onClick={toggleZoom}
          />
        </div>

        {/* Next Button */}
        {screenshots.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-2xl bg-zinc-900/80 hover:bg-indigo-600 text-zinc-200 hover:text-white border border-zinc-800 transition-all backdrop-blur-md"
            title="Next Screenshot"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Bottom Thumbnail Strip */}
        {screenshots.length > 1 && (
          <div className="absolute bottom-4 inset-x-0 z-20 flex items-center justify-center gap-2 px-4 overflow-x-auto">
            {screenshots.map((img, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setZoomLevel(1);
                  setCurrentIndex(idx);
                }}
                className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                  currentIndex === idx
                    ? 'border-cyan-400 scale-110 shadow-lg shadow-cyan-500/30'
                    : 'border-zinc-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt="Thumb"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
