import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Download, 
  Smartphone, 
  Globe, 
  ShieldCheck, 
  ArrowRight, 
  Search, 
  Users, 
  Star, 
  Code2, 
  Terminal, 
  Zap, 
  Layers,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CategoryFilter } from '../components/CategoryFilter';
import { AppCard } from '../components/AppCard';
import { WebsiteCard } from '../components/WebsiteCard';
import { ACHIEVEMENTS } from '../data/initialData';

export const HomeView: React.FC = () => {
  const { setCurrentTab, setIsSearchModalOpen, selectedCategory, projects, liveStats } = useApp();

  // Typing effect phrases
  const phrases = [
    'Android APK Developer',
    'Full Stack Web Creator',
    'Cybersecurity & Tools Builder',
    'Open Source Contributor'
  ];
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
        if (typedText === currentPhrase) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  // Filter projects based on selected category
  const filteredProjects = projects.filter(p => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  const featuredApps = filteredProjects.filter(p => p.type === 'app');
  const featuredWebsites = filteredProjects.filter(p => p.type === 'website');
  const upcomingProjects = projects.filter(p => p.isUpcoming);

  return (
    <div className="space-y-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-16 pb-12 overflow-hidden">
        {/* Ambient Hero Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 px-4">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-zinc-900/90 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-md dark:shadow-indigo-950/40 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400 animate-pulse" />
            <span>Devil Rashed Portfolio & Download Hub</span>
          </motion.div>

          {/* Main Title & Typing Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Building High Performance <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-700 dark:from-indigo-400 dark:via-cyan-300 dark:to-indigo-500">
                Web Apps & Android APKs
              </span>
            </h1>

            {/* Typing Effect Container */}
            <div className="h-8 flex items-center justify-center font-mono text-base sm:text-lg text-indigo-600 dark:text-cyan-400 font-semibold">
              <Terminal className="w-4 h-4 mr-2 text-indigo-500 dark:text-indigo-400 shrink-0" />
              <span>{typedText}</span>
              <span className="w-2 h-5 bg-indigo-600 dark:bg-cyan-400 ml-1 animate-pulse" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            Welcome to the official digital hub of <strong className="text-slate-900 dark:text-zinc-200">Devil Rashed</strong>. Explore verified web applications, high-speed security utilities, and download original Android APK packages with zero ads.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={() => setCurrentTab('apps')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all transform hover:scale-[1.03]"
            >
              <Smartphone className="w-4 h-4" /> Download Apps (.apk)
            </button>

            <button
              onClick={() => setCurrentTab('websites')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-bold text-sm border border-slate-200 dark:border-zinc-800 transition-all shadow-sm"
            >
              <Globe className="w-4 h-4 text-indigo-600 dark:text-cyan-400" /> Explore Web Apps
            </button>

            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm"
              title="Quick Search (Ctrl + K)"
            >
              <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </button>
          </motion.div>

          {/* Animated Statistics Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3 pt-6"
          >
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="uppercase tracking-wider font-mono text-[11px]">Live Realtime Platform Stats</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-colors text-center shadow-sm">
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-cyan-400 font-mono">
                  {liveStats.totalDownloads.toLocaleString()}+
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-zinc-300 mt-0.5">Total Downloads</div>
                <div className="text-[10px] text-slate-500 dark:text-zinc-500">Verified APKs & Tools</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-colors text-center shadow-sm">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                  {liveStats.liveUsersOnline.toLocaleString()}
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-zinc-300 mt-0.5">Active Users Online</div>
                <div className="text-[10px] text-slate-500 dark:text-zinc-500">Live Global Traffic</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-colors text-center shadow-sm">
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-cyan-300 font-mono">
                  {liveStats.totalViews.toLocaleString()}+
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-zinc-300 mt-0.5">Monthly Views</div>
                <div className="text-[10px] text-slate-500 dark:text-zinc-500">Organic Page Impressions</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 backdrop-blur-md hover:border-indigo-500/40 transition-colors text-center shadow-sm">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 font-mono">
                  4.9 ★
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-zinc-300 mt-0.5">User Rating</div>
                <div className="text-[10px] text-slate-500 dark:text-zinc-500">Average User Score</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter Pills Section */}
      <section className="space-y-4 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Catalog Explorer
          </h2>
          <button
            onClick={() => setCurrentTab('apps')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            View All ({projects.length}) <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <CategoryFilter />
      </section>

      {/* Android Apps Section */}
      {featuredApps.length > 0 && (
        <section className="space-y-6 max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800/80 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <Smartphone className="w-6 h-6 text-indigo-600 dark:text-cyan-400" /> Featured Android Apps (.apk)
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Direct APK downloads verified with SHA256 security checksums</p>
            </div>
            <button
              onClick={() => setCurrentTab('apps')}
              className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
            >
              See All APKs <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredApps.map(project => (
              <AppCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Web Projects Section */}
      {featuredWebsites.length > 0 && (
        <section className="space-y-6 max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800/80 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <Globe className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Web Applications & Tools
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Interactive live demos and open source developer platforms</p>
            </div>
            <button
              onClick={() => setCurrentTab('websites')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              See All Websites <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWebsites.map(project => (
              <WebsiteCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Releases Section */}
      {upcomingProjects.length > 0 && (
        <section className="space-y-6 max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <Clock className="w-6 h-6 text-amber-500 animate-pulse" /> Upcoming Releases (In Active Development)
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Apps & Websites launching soon. Links & APK downloads will be attached upon launch!</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30">
              {upcomingProjects.length} Coming Soon
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingProjects.map(project => (
              project.type === 'app' ? (
                <AppCard key={project.id} project={project} />
              ) : (
                <WebsiteCard key={project.id} project={project} />
              )
            ))}
          </div>
        </section>
      )}

      {/* Feature Banner / Security Guarantee */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-100 via-white to-indigo-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-indigo-950/40 border border-slate-200 dark:border-indigo-500/30 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg dark:shadow-2xl">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" /> 100% Virus Free Guarantee
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-zinc-100">Clean, Fast & Ad-Free Downloads</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Every Android package (.apk) published on Devil Rashed is compiled directly from source and verified with SHA256 integrity hash tags.
            </p>
          </div>

          <button
            onClick={() => setCurrentTab('downloads')}
            className="shrink-0 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" /> Go To Download Center
          </button>
        </div>
      </section>

    </div>
  );
};
