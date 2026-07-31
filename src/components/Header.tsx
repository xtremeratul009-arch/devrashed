import React, { useState } from 'react';
import { 
  Shield, 
  Smartphone, 
  Globe, 
  Image as ImageIcon, 
  Download, 
  User, 
  Mail, 
  Lock, 
  Search, 
  Sun, 
  Moon, 
  Heart, 
  Sparkles, 
  Menu, 
  X,
  Code2,
  Plus,
  Bell,
  BellRing
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageTab } from '../types';

export const Header: React.FC = () => {
  const {
    currentTab,
    setCurrentTab,
    theme,
    toggleTheme,
    particlesEnabled,
    toggleParticles,
    setIsSearchModalOpen,
    favoriteIds,
    isAdminLoggedIn,
    messages,
    notificationPermission,
    requestNotificationPermission,
    subscribedProjectIds,
    addToast
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: PageTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'home', label: 'Home', icon: Shield },
    { id: 'apps', label: 'Apps (.apk)', icon: Smartphone },
    { id: 'websites', label: 'Websites', icon: Globe },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'admin', label: 'Admin', icon: Lock }
  ];

  const handleNavClick = (tab: PageTab) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-2xl transition-colors shadow-sm dark:shadow-2xl">
      {/* Scroll Progress Bar accent */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 via-purple-500 to-indigo-600 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 group-hover:scale-105 transition-all duration-300">
              <div className="w-full h-full bg-slate-100 dark:bg-zinc-950 rounded-[14px] flex items-center justify-center">
                <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 dark:text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent">
                  Devil Rashed
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-zinc-400 font-semibold tracking-wide line-clamp-1">
                Apps • Websites • APK Vault
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 dark:bg-zinc-900/80 p-1.5 rounded-full border border-slate-200/80 dark:border-zinc-800/80 shadow-inner">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-indigo-600 via-indigo-600 to-cyan-600 shadow-md shadow-indigo-600/30'
                      : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-slate-200/70 dark:hover:bg-zinc-800/80'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-200' : 'text-slate-500 dark:text-zinc-400'}`} />
                  <span>{item.label}</span>
                  {item.id === 'admin' && isAdminLoggedIn && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Quick Action Buttons for Websites & APKs */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => handleNavClick('admin')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:-translate-y-0.5 transition-all"
                title="Add Website Link in Admin Panel"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-200" />
                <span>+ Website</span>
              </button>

              <button
                onClick={() => handleNavClick('admin')}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white font-bold text-xs shadow-md shadow-cyan-600/25 hover:shadow-cyan-600/40 hover:-translate-y-0.5 transition-all"
                title="Upload APK File in Admin Panel"
              >
                <Smartphone className="w-3.5 h-3.5 text-cyan-200" />
                <span>+ Upload APK</span>
              </button>
            </div>

            {/* Search Trigger Button */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 text-xs transition-colors"
              title="Search System (Ctrl + K)"
            >
              <Search className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <span className="hidden md:inline font-mono text-[11px] text-slate-400 dark:text-zinc-500">Ctrl+K</span>
            </button>

            {/* Mail & Reply Inbox Shortcut Button */}
            <button
              onClick={() => handleNavClick('contact')}
              className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 transition-colors"
              title="View Mail Inbox & Replies"
            >
              <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              {messages.some(m => m.status === 'replied') && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </span>
              )}
            </button>

            {/* Push Notifications Bell Toggle Button */}
            <button
              onClick={async () => {
                if (notificationPermission !== 'granted') {
                  await requestNotificationPermission();
                } else {
                  addToast(
                    `Browser Launch Alerts active! You are subscribed to ${subscribedProjectIds.length} item alert(s).`,
                    'success',
                    'Alerts Status'
                  );
                }
              }}
              className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 transition-colors"
              title={notificationPermission === 'granted' ? 'Browser Launch Alerts Enabled' : 'Enable Browser Launch Alerts'}
            >
              {notificationPermission === 'granted' ? (
                <BellRing className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              ) : (
                <Bell className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              )}
              {subscribedProjectIds.length > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-4 h-4 px-1 rounded-full text-[9px] font-black bg-indigo-600 text-white border border-white dark:border-zinc-900">
                  {subscribedProjectIds.length}
                </span>
              )}
            </button>

            {/* Favorites Counter Badge */}
            <button
              onClick={() => handleNavClick('apps')}
              className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-rose-500 transition-colors"
              title="Favorite Projects"
            >
              <Heart className={`w-4 h-4 ${favoriteIds.length > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {favoriteIds.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {favoriteIds.length}
                </span>
              )}
            </button>

            {/* Particle FX Toggle */}
            <button
              onClick={toggleParticles}
              className={`p-2 rounded-xl border text-xs transition-colors hidden sm:flex ${
                particlesEnabled
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                  : 'bg-slate-100 dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-400 dark:text-zinc-500'
              }`}
              title="Toggle Floating Particles FX"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 transition-colors"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl px-4 py-4 space-y-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
