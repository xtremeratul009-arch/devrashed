import React, { useState } from 'react';
import { Mail, Send, Facebook, ExternalLink, MessageSquare, Sparkles, Inbox, CornerDownRight, Clock, CheckCircle2, ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';
import { useApp } from '../context/AppContext';

export const ContactView: React.FC = () => {
  const { addToast, sendUserMessage, messages, setCurrentTab } = useApp();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      addToast('Please fill in all required form fields', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      sendUserMessage({
        senderName: formData.name,
        senderEmail: formData.email,
        subject: formData.subject,
        message: formData.message
      });
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: 'Project Inquiry', message: '' });
    }, 600);
  };

  const socialCards = [
    {
      key: 'Facebook',
      value: CONTACT_INFO.facebookHandle,
      icon: Facebook,
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
      actionUrl: CONTACT_INFO.facebook
    },
    {
      key: 'Email',
      value: CONTACT_INFO.email,
      icon: Mail,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      actionUrl: `mailto:${CONTACT_INFO.email}`
    },
    {
      key: 'Telegram',
      value: CONTACT_INFO.telegramHandle,
      icon: Send,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      actionUrl: CONTACT_INFO.telegram
    }
  ];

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

      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950/30 border border-indigo-500/30 space-y-2 shadow-2xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-1">
          <MessageSquare className="w-4 h-4 text-cyan-400" /> Direct Communication
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Contact & Connect</h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
          Have a project idea, APK request, bug report, or collaboration proposal? Reach out directly to Devil Rashed via the form or social channels below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Contact Form */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 shadow-2xl backdrop-blur-md space-y-6">
          <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-400" /> Send a Direct Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Your Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Mercer"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Your Email Address *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Inquiry Subject</label>
              <select
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="Project Inquiry">Project Inquiry / Custom App</option>
                <option value="APK Download Issue">APK Download Issue</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Collaboration">Collaboration / Hire</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Your Message *</label>
              <textarea
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                placeholder="Describe your request or question in detail..."
                required
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Sending Message...' : 'Send Message To Devil Rashed'}
            </button>
          </form>

          {/* User Messages & Admin Replies Inbox Section */}
          <div className="pt-6 border-t border-slate-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                <Inbox className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                Your Sent Mails & Admin Replies ({messages.length})
              </h4>
              <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono">Real-time Admin Replies</span>
            </div>

            {messages.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-zinc-500 italic">No sent messages yet. Use the form above to reach out!</p>
            ) : (
              <div className="space-y-3">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-950/80 border border-slate-200 dark:border-zinc-800 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-bold text-xs text-slate-900 dark:text-zinc-100">{msg.subject}</span>
                        <span className="block text-[11px] text-slate-500 dark:text-zinc-400">
                          From: {msg.senderName} ({msg.senderEmail})
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        msg.status === 'replied'
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                      }`}>
                        {msg.status === 'replied' ? 'Replied by Admin' : 'Pending Review'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-zinc-300 bg-white dark:bg-zinc-900/60 p-3 rounded-xl border border-slate-100 dark:border-zinc-800/80">
                      "{msg.message}"
                    </p>

                    {msg.adminReply ? (
                      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs space-y-1">
                        <div className="flex items-center justify-between text-indigo-700 dark:text-cyan-400 font-bold text-[11px]">
                          <span className="flex items-center gap-1">
                            <CornerDownRight className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                            Official Reply from Devil Rashed
                          </span>
                          <span className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                            {new Date(msg.adminReply.repliedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-slate-900 dark:text-zinc-100 font-medium pl-4">
                          {msg.adminReply.replyText}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-400 italic">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        Devil Rashed will review your email and reply shortly. Check back here or your inbox!
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Social Cards Sidebar */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-zinc-100">Contact Apps & Channels</h3>
          <p className="text-xs text-zinc-400">Click any card below to launch and connect directly in your mobile app or browser.</p>
          
          <div className="space-y-3">
            {socialCards.map(card => {
              const Icon = card.icon;
              return (
                <a
                  key={card.key}
                  href={card.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between gap-3 hover:border-indigo-500/60 hover:bg-zinc-800/80 group transition-all shadow-md hover:shadow-indigo-500/10 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2.5 rounded-xl border ${card.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase font-bold text-zinc-500 group-hover:text-cyan-400 transition-colors">{card.key}</span>
                      <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors truncate block">
                        {card.value}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-all text-xs font-bold shrink-0 border border-zinc-800 group-hover:border-indigo-500">
                    <span>Open App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
