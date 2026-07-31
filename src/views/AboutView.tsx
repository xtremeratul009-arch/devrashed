import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Code2, 
  Smartphone, 
  Globe, 
  ShieldCheck, 
  Award, 
  Send, 
  Github, 
  Facebook, 
  Mail, 
  Copy, 
  Check, 
  ExternalLink,
  Layers,
  Terminal,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { DEVELOPER_SKILLS, TIMELINE_ITEMS, CONTACT_INFO, ACHIEVEMENTS } from '../data/initialData';
import { useApp } from '../context/AppContext';
import avatarImage from '../assets/images/devil_rashed_avatar_1785315987503.jpg';

export const AboutView: React.FC = () => {
  const { addToast, setCurrentTab } = useApp();

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    addToast(`${label} copied to clipboard!`, 'success');
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto px-4">
      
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

      {/* Profile Header Banner */}
      <section className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950/40 border border-indigo-500/30 overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
          
          {/* Avatar Frame */}
          <div className="relative group shrink-0">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border-2 border-cyan-400/80 shadow-2xl shadow-cyan-500/20 bg-zinc-900 relative">
              <img
                src={avatarImage}
                alt={CONTACT_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg border border-indigo-400">
              VERIFIED DEV
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Full Stack & Mobile Engineer</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{CONTACT_INFO.name}</h1>
            <p className="text-sm font-semibold text-cyan-400 font-mono">{CONTACT_INFO.role}</p>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-2xl">
              Passionate developer specializing in building high-performance Android applications (.apk), security tools, and modern web applications. Focused on speed, clean user interfaces, and zero-compromise security.
            </p>

            {/* Quick Contact Badges */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-blue-400 border border-zinc-800 text-xs transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 text-blue-500" />
                <span>Facebook</span>
              </a>

              <button
                onClick={() => handleCopy(CONTACT_INFO.email, 'Email')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-cyan-300 border border-zinc-800 text-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{CONTACT_INFO.email}</span>
                <Copy className="w-3 h-3 text-zinc-500 ml-1" />
              </button>

              <a
                href={CONTACT_INFO.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-cyan-400 border border-zinc-800 text-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5 text-cyan-400" />
                <span>{CONTACT_INFO.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Skills Section */}
      <section className="space-y-6">
        <div className="border-b border-zinc-800 pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-cyan-400" /> Technical Skills & Mastery
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Core proficiencies across mobile development, frontend engineering, and security tools</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEVELOPER_SKILLS.map((skill, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-zinc-200">{skill.name}</span>
                <span className="font-mono text-cyan-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-6">
        <div className="border-b border-zinc-800 pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 flex items-center gap-2">
            <Award className="w-6 h-6 text-indigo-400" /> Journey & Milestones
          </h2>
        </div>

        <div className="relative border-l-2 border-zinc-800 ml-4 space-y-8 pl-6">
          {TIMELINE_ITEMS.map((item, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 border-4 border-zinc-950 group-hover:bg-cyan-400 transition-colors" />
              <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-indigo-500/40 transition-colors space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-zinc-100">{item.title}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {item.year}
                  </span>
                </div>
                <p className="text-xs font-semibold text-cyan-400">{item.companyOrProject}</p>
                <p className="text-xs text-zinc-400 leading-relaxed pt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
