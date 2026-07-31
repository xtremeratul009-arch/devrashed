import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationBanner: React.FC = () => {
  const {
    notificationPermission,
    requestNotificationPermission,
    isNotificationBannerOpen,
    dismissNotificationBanner
  } = useApp();

  if (!isNotificationBannerOpen || notificationPermission === 'granted') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-5 right-5 z-40 max-w-sm w-full p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border border-indigo-500/30 shadow-2xl backdrop-blur-xl space-y-3"
      >
        <button
          onClick={dismissNotificationBanner}
          className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 bg-slate-100 dark:bg-zinc-800 transition-colors"
          title="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-600 dark:text-cyan-400 shrink-0">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>

          <div className="space-y-1 pr-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
              <span>Enable Launch Alerts?</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-cyan-500" />
            </div>
            <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed">
              Get instant browser alerts when Dev Rashed releases new APKs, tools, or website deployments.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200/80 dark:border-zinc-800/80">
          <button
            onClick={dismissNotificationBanner}
            className="px-3 py-1.5 rounded-xl text-[11px] font-semibold text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
          >
            Later
          </button>

          <button
            onClick={async () => {
              await requestNotificationPermission();
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Allow Alerts</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
