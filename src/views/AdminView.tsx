import React, { useState } from 'react';
import { 
  Lock, 
  Plus, 
  Trash2, 
  Edit, 
  RotateCcw, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  Key, 
  Check, 
  X,
  Upload,
  Layers,
  Sparkles,
  Clipboard,
  ExternalLink,
  FileCheck,
  Download,
  Image as ImageIcon,
  CheckCircle2,
  Code2,
  Mail,
  MessageSquare,
  Clock,
  CornerDownRight,
  Send,
  Inbox,
  ArrowLeft
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProjectItem, Category, ProjectType } from '../types';

export const AdminView: React.FC = () => {
  const {
    isAdminLoggedIn,
    adminUsername,
    loginAdmin,
    logoutAdmin,
    changeAdminCredentials,
    projects,
    addProject,
    updateProject,
    deleteProject,
    clearAllProjects,
    resetToDefaultProjects,
    addToast,
    messages,
    replyToUserMessage,
    deleteUserMessage,
    markUserMessageRead,
    unreadMessageCount,
    setCurrentTab
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'projects' | 'messages'>('projects');
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  const [usernameInput, setUsernameInput] = useState('devrashed@0009');
  const [passwordInput, setPasswordInput] = useState('@0009');
  const [showQuantumWarningPopup, setShowQuantumWarningPopup] = useState(true);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isChangePassModalOpen, setIsChangePassModalOpen] = useState(false);
  const [newAdminUser, setNewAdminUser] = useState('');
  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [uploadedApkName, setUploadedApkName] = useState<string | null>(null);
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);

  const toggleSelectProject = (id: string) => {
    setSelectedProjectIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = (visibleProjects: ProjectItem[]) => {
    const visibleIds = visibleProjects.map(p => p.id);
    const allSelected = visibleIds.length > 0 && visibleIds.every(id => selectedProjectIds.includes(id));
    if (allSelected) {
      setSelectedProjectIds(prev => prev.filter(id => !visibleIds.includes(id)));
    } else {
      setSelectedProjectIds(prev => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const deleteSelectedProjects = () => {
    if (selectedProjectIds.length === 0) return;
    if (window.confirm(`Are you sure you want to delete ${selectedProjectIds.length} selected project(s)?`)) {
      selectedProjectIds.forEach(id => deleteProject(id));
      setSelectedProjectIds([]);
      addToast(`Deleted ${selectedProjectIds.length} selected project(s)`, 'success');
    }
  };

  // Form State
  const [formState, setFormState] = useState<{
    title: string;
    type: ProjectType;
    category: Category;
    description: string;
    fullDescription: string;
    icon: string;
    previewImage: string;
    screenshots: string;
    version: string;
    size: string;
    androidVersion: string;
    developer: string;
    techStack: string;
    features: string;
    downloadUrl: string;
    liveDemoUrl: string;
    sourceUrl: string;
    checksum: string;
    releaseDate: string;
    releaseNotes: string;
    isFeatured: boolean;
    isUpcoming: boolean;
    tags: string;
  }>({
    title: '',
    type: 'app',
    category: 'Android Apps',
    description: '',
    fullDescription: '',
    icon: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=450&fit=crop&q=80',
    screenshots: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop&q=80',
    version: 'v1.0.0',
    size: '15 MB',
    androidVersion: 'Android 8.0+',
    developer: 'Devil Rashed',
    techStack: 'Android, Kotlin, Tailwind',
    features: 'AES-256 Encryption, High Speed Server, Zero Logs',
    downloadUrl: 'https://github.com/devilrashed/repo/releases/download/v1.0/app.apk',
    liveDemoUrl: 'https://my-awesome-site.vercel.app',
    sourceUrl: 'https://github.com/devilrashed/repo',
    checksum: 'a8f7d93e10bc94f23512809e51c3a72619bf4a852d7e01f6c4d1b8214f9011de',
    releaseDate: new Date().toISOString().split('T')[0],
    releaseNotes: 'Initial Release',
    isFeatured: true,
    isUpcoming: false,
    tags: 'apk, vpn, android'
  });

  const computeChecksum = async (file: File): Promise<string> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch {
      return Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2);
    }
  };

  const handlePasteClipboard = async (fieldName: keyof typeof formState) => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setFormState(prev => ({ ...prev, [fieldName]: text }));
        addToast(`Pasted link into ${String(fieldName)}`, 'success', 'Clipboard Pasted');
      } else {
        addToast('Clipboard is empty or text not accessible', 'error');
      }
    } catch {
      addToast('Could not access clipboard directly. Please use Ctrl+V to paste.', 'info');
    }
  };

  const handleApkFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeMb = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
    const objectUrl = URL.createObjectURL(file);
    const checksumHash = await computeChecksum(file);

    const derivedTitle = formState.title || file.name.replace(/\.apk$/i, '').replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    setUploadedApkName(file.name);
    setFormState(prev => ({
      ...prev,
      title: derivedTitle,
      size: sizeMb,
      downloadUrl: objectUrl,
      checksum: checksumHash,
      type: 'app',
      category: 'Android Apps'
    }));

    addToast(`APK File loaded: ${file.name} (${sizeMb})`, 'success', 'APK File Attached');
  };

  const handleImageFileUpload = (fieldName: 'icon' | 'previewImage', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setFormState(prev => ({
          ...prev,
          [fieldName]: dataUrl
        }));
        addToast(`Local image attached from gallery for ${fieldName}`, 'success');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryScreenshotsUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    let loadedCount = 0;
    const newUrls: string[] = [];

    fileList.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          newUrls.push(dataUrl);
        }
        loadedCount++;
        if (loadedCount === fileList.length) {
          const existing = formState.screenshots.split(',').map(s => s.trim()).filter(Boolean);
          const combined = [...existing, ...newUrls].join(', ');
          setFormState(prev => ({ ...prev, screenshots: combined }));
          addToast(`Attached ${newUrls.length} image(s) directly from gallery!`, 'success');
        }
      };
      reader.readAsDataURL(file as Blob);
    });
  };

  const [catalogFilter, setCatalogFilter] = useState<'all' | 'website' | 'app' | 'upcoming'>('all');

  const openAddModal = (initialType: 'app' | 'website' = 'app', initialUpcoming: boolean = false) => {
    setEditingProject(null);
    setUploadedApkName(null);
    
    const isWeb = initialType === 'website';
    setFormState({
      title: '',
      type: isWeb ? 'website' : 'app',
      category: isWeb ? 'Websites' : 'Android Apps',
      description: '',
      fullDescription: '',
      icon: isWeb 
        ? 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=150&h=150&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&h=150&fit=crop&q=80',
      previewImage: isWeb
        ? 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=450&fit=crop&q=80',
      screenshots: isWeb
        ? 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop&q=80',
      version: 'v1.0.0',
      size: isWeb ? 'Web App' : '15 MB',
      androidVersion: isWeb ? 'Web Browsers' : 'Android 8.0+',
      developer: 'Devil Rashed',
      techStack: isWeb ? 'React, Vite, Tailwind CSS' : 'Android, Kotlin, Tailwind',
      features: isWeb ? 'Responsive Layout, High Performance, SEO Optimized' : 'High Performance, Modern UI, Secure',
      downloadUrl: '',
      liveDemoUrl: '',
      sourceUrl: '',
      checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      releaseDate: new Date().toISOString().split('T')[0],
      releaseNotes: 'Initial Launch',
      isFeatured: isWeb,
      isUpcoming: initialUpcoming,
      tags: isWeb ? 'website, webapp, live-site' : 'app, android'
    });
    setIsAddModalOpen(true);
  };

  const openEditModal = (project: ProjectItem) => {
    setEditingProject(project);
    setUploadedApkName(null);
    setFormState({
      title: project.title,
      type: project.type,
      category: project.category,
      description: project.description,
      fullDescription: project.fullDescription,
      icon: project.icon,
      previewImage: project.previewImage,
      screenshots: project.screenshots.join(', '),
      version: project.version,
      size: project.size,
      androidVersion: project.androidVersion,
      developer: project.developer,
      techStack: project.techStack.join(', '),
      features: project.features.join(', '),
      downloadUrl: project.downloadUrl,
      liveDemoUrl: project.liveDemoUrl || '',
      sourceUrl: project.sourceUrl || '',
      checksum: project.checksum,
      releaseDate: project.releaseDate,
      releaseNotes: project.releaseNotes,
      isFeatured: project.isFeatured,
      isUpcoming: project.isUpcoming || false,
      tags: project.tags.join(', ')
    });
    setIsAddModalOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();

    const techArray = formState.techStack.split(',').map(s => s.trim()).filter(Boolean);
    const featArray = formState.features
      ? formState.features.split(/,|\n/).map(s => s.trim().replace(/^[•\-\*]\s*/, '')).filter(Boolean)
      : [];
    const tagArray = formState.tags.split(',').map(s => s.trim()).filter(Boolean);
    const screenshotArray = formState.screenshots.split(',').map(s => s.trim()).filter(Boolean);

    const fullDesc = formState.fullDescription || formState.description;
    const finalDownloadUrl = formState.type === 'website'
      ? (formState.downloadUrl || formState.liveDemoUrl || '#website-link')
      : (formState.downloadUrl || '#download-apk');

    if (editingProject) {
      updateProject(editingProject.id, {
        title: formState.title,
        type: formState.type,
        category: formState.category,
        description: formState.description,
        fullDescription: fullDesc,
        icon: formState.icon,
        previewImage: formState.previewImage,
        screenshots: screenshotArray,
        version: formState.version,
        size: formState.size,
        androidVersion: formState.androidVersion,
        developer: formState.developer,
        techStack: techArray,
        features: featArray,
        downloadUrl: finalDownloadUrl,
        liveDemoUrl: formState.liveDemoUrl,
        sourceUrl: formState.sourceUrl,
        checksum: formState.checksum,
        releaseDate: formState.releaseDate,
        releaseNotes: formState.releaseNotes,
        isFeatured: formState.isFeatured,
        isUpcoming: formState.isUpcoming,
        tags: tagArray
      });
      addToast(
        formState.isUpcoming
          ? `Updated "${formState.title}" as Upcoming! You can add link/file later.`
          : `Updated ${formState.type === 'website' ? 'Website' : 'APK'} "${formState.title}"`,
        'success'
      );
    } else {
      addProject({
        title: formState.title,
        type: formState.type,
        category: formState.category,
        description: formState.description,
        fullDescription: fullDesc,
        icon: formState.icon,
        previewImage: formState.previewImage,
        screenshots: screenshotArray,
        version: formState.version,
        size: formState.size,
        androidVersion: formState.androidVersion,
        developer: formState.developer,
        techStack: techArray,
        features: featArray,
        downloadUrl: finalDownloadUrl,
        liveDemoUrl: formState.liveDemoUrl,
        sourceUrl: formState.sourceUrl,
        checksum: formState.checksum,
        releaseDate: formState.releaseDate,
        releaseNotes: formState.releaseNotes,
        isFeatured: formState.isFeatured,
        isUpcoming: formState.isUpcoming,
        tags: tagArray
      });
      addToast(
        formState.isUpcoming
          ? `Added upcoming ${formState.type === 'website' ? 'Website' : 'APK'} "${formState.title}"! You can paste site link or APK later.`
          : `Published new ${formState.type === 'website' ? 'Website' : 'APK'} "${formState.title}"`,
        'success'
      );
    }

    setIsAddModalOpen(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(usernameInput, passwordInput);
    if (!success) {
      setLoginAttempts(prev => prev + 1);
    } else {
      setLoginAttempts(0);
      setShowQuantumWarningPopup(false);
    }
  };

  const handleAdminCredentialsChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminUser.trim() || !newAdminPass.trim()) {
      addToast('Please provide both username and password.', 'error');
      return;
    }
    if (newAdminPass !== confirmAdminPass) {
      addToast('Passwords do not match. Please verify.', 'error');
      return;
    }
    changeAdminCredentials(newAdminUser, newAdminPass);
    setIsChangePassModalOpen(false);
    setNewAdminUser('');
    setNewAdminPass('');
    setConfirmAdminPass('');
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="py-12 max-w-lg mx-auto px-4 space-y-4">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between">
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

          {!showQuantumWarningPopup && (
            <button
              onClick={() => setShowQuantumWarningPopup(true)}
              className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              Show Security Notice
            </button>
          )}
        </div>

        {/* Quantum Encryption Popup / Security Screen */}
        {showQuantumWarningPopup ? (
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900/95 border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl space-y-6 text-center relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border-2 border-cyan-500/40 text-cyan-400 flex items-center justify-center mx-auto shadow-xl shadow-cyan-500/20">
              <Lock className="w-10 h-10 animate-pulse" />
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Strictly Encrypted Portal
              </span>

              <p className="text-sm font-medium text-slate-700 dark:text-zinc-300 leading-relaxed pt-2">
                dear user please go back this is admin section and you will never access it , it's encrypted and hide strictly via Dev
              </p>

              <div className="pt-1 pb-2">
                <span className="px-4 py-2 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-cyan-500/20 text-cyan-300 border-2 border-cyan-400/50 font-mono font-black text-sm sm:text-base shadow-lg shadow-cyan-500/20 inline-block tracking-wider">
                  "Rashed Quantum Encryption"
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  setCurrentTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-extrabold text-xs shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <ArrowLeft className="w-4 h-4" /> Go Back to Home
              </button>

              <button
                onClick={() => setShowQuantumWarningPopup(false)}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800/80 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-bold text-xs border border-slate-200 dark:border-zinc-700/80 transition-colors"
              >
                Enter Credentials
              </button>
            </div>
          </div>
        ) : (
          /* Credentials Form Screen */
          <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-600 dark:text-cyan-400 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Admin Credential Unlock</h2>
              <p className="text-xs text-slate-600 dark:text-zinc-400">Enter User & Pass credentials to access Dev Rashed control panel.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-zinc-950/80 border border-slate-200 dark:border-zinc-800 text-[11px] font-mono space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-indigo-600 dark:text-cyan-400 font-bold">Admin Credentials:</span>
                <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-semibold">
                  Attempts: <strong className={loginAttempts > 0 ? 'text-amber-500' : 'text-emerald-500'}>{loginAttempts}/3</strong>
                </span>
              </div>
              <p className="text-slate-700 dark:text-zinc-300">User: <strong className="text-slate-900 dark:text-white select-all">devrashed@0009</strong></p>
              <p className="text-slate-700 dark:text-zinc-300">Pass: <strong className="text-slate-900 dark:text-white select-all">@0009</strong></p>
            </div>

            {loginAttempts >= 3 && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs space-y-1">
                <p className="font-extrabold flex items-center gap-1.5">
                  <Lock className="w-4 h-4 shrink-0" /> 3 Failed Authorization Attempts Detected!
                </p>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-zinc-300">
                  Rashed Quantum Encryption active. Double check your User & Pass inputs or contact Dev Rashed directly.
                </p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-zinc-300">User (Admin Username)</label>
                <input
                  type="text"
                  value={usernameInput}
                  onChange={e => setUsernameInput(e.target.value)}
                  placeholder="devrashed@0009"
                  required
                  className="w-full font-mono text-xs px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-zinc-300">Pass (Admin Password)</label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={e => setPasswordInput(e.target.value)}
                  placeholder="@0009"
                  required
                  className="w-full font-mono text-xs px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" /> Verify Credentials & Login
                </button>

                <button
                  type="button"
                  onClick={() => setShowQuantumWarningPopup(true)}
                  className="w-full py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-400 font-semibold text-xs border border-slate-200 dark:border-zinc-700 transition-colors"
                >
                  Back to Security Warning
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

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

      {/* Top Admin Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-100 via-white to-indigo-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-indigo-950/40 border border-slate-200 dark:border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md dark:shadow-2xl">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-1">
            <ShieldCheck className="w-4 h-4" /> Admin Authenticated Mode
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Admin Control & Messages</h1>
          <p className="text-xs text-slate-600 dark:text-zinc-400">Manage Android APK files, website links, gallery photos, and respond to user messages.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => openAddModal('website')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all"
            title="Open Dedicated Website Add Form"
          >
            <Globe className="w-4 h-4" />
            <span>+ Website Link</span>
          </button>

          <button
            onClick={() => openAddModal('app')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-cyan-600/20 transition-all"
            title="Upload Android APK File"
          >
            <Smartphone className="w-4 h-4" />
            <span>+ Upload APK</span>
          </button>

          <button
            onClick={() => openAddModal('app', true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 transition-all"
            title="Add an Upcoming App or Website (Coming Soon)"
          >
            <Clock className="w-4 h-4 text-slate-950" />
            <span>+ Upcoming Item</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete ALL projects? This will wipe the catalog so you can start clean.')) {
                clearAllProjects();
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/10 hover:bg-rose-600/20 text-rose-600 dark:text-rose-300 text-xs font-semibold border border-rose-500/30 transition-colors"
            title="Delete all existing projects to start completely clean"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>

          <button
            onClick={resetToDefaultProjects}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-300 text-xs transition-colors border border-slate-200 dark:border-zinc-700"
            title="Restore default sample projects"
          >
            <RotateCcw className="w-4 h-4" /> Restore Defaults
          </button>

          <button
            onClick={() => {
              setNewAdminUser(adminUsername);
              setNewAdminPass('');
              setConfirmAdminPass('');
              setIsChangePassModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:text-cyan-300 font-bold text-xs border border-indigo-500/30 transition-colors"
            title="Change Admin Password & Username"
          >
            <Key className="w-4 h-4 text-cyan-400" /> Change Password
          </button>

          <button
            onClick={logoutAdmin}
            className="px-3 py-2 rounded-xl bg-rose-600/10 hover:bg-rose-600/20 text-rose-600 dark:text-rose-300 text-xs font-semibold border border-rose-500/30 transition-colors"
          >
            Lock Admin
          </button>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-zinc-800 pb-2">
        <button
          onClick={() => setActiveAdminTab('projects')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all ${
            activeAdminTab === 'projects'
              ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          Catalog & Projects ({projects.length})
        </button>

        <button
          onClick={() => setActiveAdminTab('messages')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all relative ${
            activeAdminTab === 'messages'
              ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
          }`}
        >
          <Mail className="w-4 h-4" />
          User Messages & Mail Inbox ({messages.length})
          {unreadMessageCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-extrabold animate-pulse">
              {unreadMessageCount} New
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: Projects Management Table */}
      {activeAdminTab === 'projects' && (
        <div className="rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 overflow-hidden shadow-md dark:shadow-2xl backdrop-blur-md">
          {/* Catalog Sub-Filter Bar */}
          <div className="p-4 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/50 dark:bg-zinc-950/50">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCatalogFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  catalogFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-zinc-900 shadow-md'
                    : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400'
                }`}
              >
                All Items ({projects.length})
              </button>

              <button
                onClick={() => setCatalogFilter('website')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  catalogFilter === 'website'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-500/20'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Websites ({projects.filter(p => p.type === 'website').length})</span>
              </button>

              <button
                onClick={() => setCatalogFilter('app')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  catalogFilter === 'app'
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 hover:bg-cyan-500/20'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android Apps ({projects.filter(p => p.type === 'app').length})</span>
              </button>

              <button
                onClick={() => setCatalogFilter('upcoming')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  catalogFilter === 'upcoming'
                    ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Upcoming ({projects.filter(p => p.isUpcoming).length})</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {selectedProjectIds.length > 0 && (
                <button
                  onClick={deleteSelectedProjects}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all animate-pulse"
                  title="Delete all selected projects"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Selected ({selectedProjectIds.length})</span>
                </button>
              )}

              {catalogFilter === 'website' ? (
                <button
                  onClick={() => openAddModal('website')}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Website Link</span>
                </button>
              ) : catalogFilter === 'app' ? (
                <button
                  onClick={() => openAddModal('app')}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Upload APK App</span>
                </button>
              ) : catalogFilter === 'upcoming' ? (
                <button
                  onClick={() => openAddModal('app', true)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md transition-all"
                >
                  <Plus className="w-3.5 h-3.5 text-slate-950" />
                  <span>Add Upcoming Item</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-700 dark:text-zinc-300">
              <thead className="bg-slate-100 dark:bg-zinc-950/80 text-slate-700 dark:text-zinc-400 font-semibold border-b border-slate-200 dark:border-zinc-800/80 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-4 px-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={
                        projects.filter(p => {
                          if (catalogFilter === 'all') return true;
                          if (catalogFilter === 'upcoming') return p.isUpcoming;
                          return p.type === catalogFilter;
                        }).length > 0 &&
                        projects.filter(p => {
                          if (catalogFilter === 'all') return true;
                          if (catalogFilter === 'upcoming') return p.isUpcoming;
                          return p.type === catalogFilter;
                        }).every(p => selectedProjectIds.includes(p.id))
                      }
                      onChange={() =>
                        toggleSelectAll(
                          projects.filter(p => {
                            if (catalogFilter === 'all') return true;
                            if (catalogFilter === 'upcoming') return p.isUpcoming;
                            return p.type === catalogFilter;
                          })
                        )
                      }
                      className="w-4 h-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                      title="Select All Visible Projects"
                    />
                  </th>
                  <th className="py-4 px-4">Project Name</th>
                  <th className="py-4 px-4">Type / Status</th>
                  <th className="py-4 px-4">Version</th>
                  <th className="py-4 px-4">Site / Download Link</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-zinc-800/60">
                {projects
                  .filter(p => {
                    if (catalogFilter === 'all') return true;
                    if (catalogFilter === 'upcoming') return p.isUpcoming;
                    return p.type === catalogFilter;
                  })
                  .map(project => {
                    const isSelected = selectedProjectIds.includes(project.id);
                    return (
                      <tr
                        key={project.id}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-indigo-500/10 dark:bg-indigo-500/15 border-l-4 border-l-indigo-500'
                            : 'hover:bg-slate-50 dark:hover:bg-zinc-800/40'
                        }`}
                      >
                        <td className="py-4 px-4 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectProject(project.id)}
                            className="w-4 h-4 rounded border-slate-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={project.icon || project.previewImage}
                              alt={project.title}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-zinc-700 shrink-0"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-slate-900 dark:text-zinc-100">{project.title}</h4>
                                {project.isUpcoming && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5" /> COMING SOON
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-500 dark:text-zinc-500 line-clamp-1">{project.description}</span>
                            </div>
                          </div>
                        </td>

                    <td className="py-4 px-4 font-medium">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        project.type === 'app' ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400' : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400'
                      }`}>
                        {project.category}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-mono font-semibold text-slate-800 dark:text-zinc-300">
                      {project.version}
                    </td>

                    <td className="py-4 px-4 font-mono text-xs">
                      {project.isUpcoming ? (
                        <button
                          onClick={() => openEditModal(project)}
                          className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold text-xs"
                          title="Edit project to add site link or upload APK file"
                        >
                          <Edit className="w-3.5 h-3.5 text-amber-500" /> Add Link / APK
                        </button>
                      ) : project.liveDemoUrl ? (
                        <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold">
                          <Globe className="w-3.5 h-3.5" /> Site Link
                        </a>
                      ) : project.downloadUrl ? (
                        <span className="text-cyan-600 dark:text-cyan-400 flex items-center gap-1 font-semibold">
                          <Smartphone className="w-3.5 h-3.5" /> APK Ready
                        </span>
                      ) : (
                        <span className="text-slate-400">None</span>
                      )}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(project)}
                          className="p-2 rounded-lg bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-cyan-600 dark:text-cyan-400 transition-colors"
                          title="Edit Item"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            deleteProject(project.id);
                            addToast(`Deleted "${project.title}"`, 'info');
                          }}
                          className="p-2 rounded-lg bg-rose-600/10 hover:bg-rose-600/20 text-rose-600 dark:text-rose-300 transition-colors"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: User Messages & Mail Inbox */}
      {activeAdminTab === 'messages' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800/80 shadow-md dark:shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                  <Inbox className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                  Incoming User Mails & Direct Messages
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Read messages sent by visitors, write official replies, and publish them to user inboxes.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 border border-indigo-500/20">
                {messages.length} Total Messages
              </span>
            </div>

            {messages.length === 0 ? (
              <div className="py-12 text-center text-slate-500 dark:text-zinc-500 space-y-2">
                <Mail className="w-8 h-8 mx-auto text-slate-400 opacity-50" />
                <p className="text-xs">No user messages received yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map(msg => {
                  const currentReplyText = replyTexts[msg.id] || '';
                  return (
                    <div
                      key={msg.id}
                      className={`p-5 rounded-2xl border transition-all space-y-4 ${
                        msg.status === 'unread'
                          ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-500/40 shadow-sm'
                          : 'bg-slate-50 dark:bg-zinc-950/80 border-slate-200 dark:border-zinc-800/80'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-zinc-800/80 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-zinc-100">{msg.subject}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              msg.status === 'replied'
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                                : msg.status === 'unread'
                                ? 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/30 animate-pulse'
                                : 'bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300'
                            }`}>
                              {msg.status === 'replied' ? 'Replied' : msg.status === 'unread' ? 'UNREAD' : 'Read'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-zinc-400">
                            From: <strong className="text-slate-800 dark:text-zinc-200">{msg.senderName}</strong> ({msg.senderEmail})
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-slate-400 dark:text-zinc-500 font-mono flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(msg.createdAt).toLocaleDateString()} {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <button
                            onClick={() => deleteUserMessage(msg.id)}
                            className="p-1.5 rounded-lg bg-rose-600/10 hover:bg-rose-600/20 text-rose-600 dark:text-rose-300 transition-colors"
                            title="Delete Mail"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* User's Original Mail Text */}
                      <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-zinc-200 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-zinc-500 block">
                          User Mail Body:
                        </span>
                        <p className="whitespace-pre-wrap">{msg.message}</p>
                      </div>

                      {/* Existing Admin Reply */}
                      {msg.adminReply && (
                        <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs space-y-1">
                          <div className="flex items-center justify-between text-indigo-700 dark:text-cyan-400 font-bold text-[11px]">
                            <span className="flex items-center gap-1">
                              <CornerDownRight className="w-3.5 h-3.5" />
                              Your Reply (Devil Rashed)
                            </span>
                            <span className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                              {new Date(msg.adminReply.repliedAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-slate-900 dark:text-zinc-100 font-medium pl-4">
                            "{msg.adminReply.replyText}"
                          </p>
                        </div>
                      )}

                      {/* Reply Editor Box */}
                      <div className="pt-2 space-y-2">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-zinc-300">
                          {msg.adminReply ? 'Update Your Reply:' : 'Send Reply to User:'}
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <textarea
                            value={currentReplyText}
                            onChange={e => setReplyTexts({ ...replyTexts, [msg.id]: e.target.value })}
                            placeholder={`Type reply to ${msg.senderName} (${msg.senderEmail})...`}
                            rows={2}
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                          />
                          <button
                            onClick={() => {
                              if (!currentReplyText.trim()) {
                                addToast('Please enter reply text first', 'error');
                                return;
                              }
                              replyToUserMessage(msg.id, currentReplyText);
                              setReplyTexts({ ...replyTexts, [msg.id]: '' });
                            }}
                            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5 shrink-0 self-end sm:self-auto"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Send Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add / Edit Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">
                    {editingProject ? 'Edit Project / Link / APK' : 'Add New Project, Website Link, or APK'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">Fill details below or upload your APK file / paste site URL directly.</p>
                </div>
              </div>

              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-white rounded-xl bg-slate-100 dark:bg-zinc-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-6 text-xs">
              
              {/* MODE SELECTOR TABS */}
              <div className="p-1.5 rounded-2xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormState(prev => ({ ...prev, type: 'website', category: 'Websites' }))}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${
                    formState.type === 'website'
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>🌐 Website Link System</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormState(prev => ({ ...prev, type: 'app', category: 'Android Apps' }))}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs transition-all ${
                    formState.type === 'app'
                      ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-lg shadow-cyan-600/30'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>📱 Android APK System</span>
                </button>
              </div>

              {/* AVAILABILITY / LAUNCH STATUS */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-slate-50 to-indigo-500/5 dark:from-amber-500/10 dark:via-zinc-900 dark:to-zinc-900 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
                <div>
                  <span className="font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 text-xs">
                    <Clock className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span>Project Launch Status:</span>
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-zinc-400 mt-0.5">
                    {formState.isUpcoming 
                      ? "⏳ Marked as Upcoming (Coming Soon)! You can publish details now, and later edit this item to paste the site link or upload the .apk file."
                      : "🚀 Marked as Live & Released! Users can visit the website link or download the APK immediately."}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setFormState(prev => ({ ...prev, isUpcoming: false }))}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                      !formState.isUpcoming
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-2 ring-emerald-500/50'
                        : 'bg-white dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700'
                    }`}
                  >
                    🚀 Live / Released
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormState(prev => ({ ...prev, isUpcoming: true }))}
                    className={`px-4 py-2 rounded-xl font-extrabold text-xs transition-all ${
                      formState.isUpcoming
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30 ring-2 ring-amber-400'
                        : 'bg-white dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700'
                    }`}
                  >
                    ⏳ Upcoming (Coming Soon)
                  </button>
                </div>
              </div>

              {/* SECTION 1: PROJECT IDENTITY */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 space-y-4">
                <h4 className="font-bold text-slate-900 dark:text-zinc-200 flex items-center gap-2 text-sm">
                  <Layers className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  Basic Information ({formState.type === 'website' ? 'Website Details' : 'App Details'})
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">
                      {formState.type === 'website' ? 'Website Name *' : 'App Title *'}
                    </label>
                    <input
                      type="text"
                      value={formState.title}
                      onChange={e => setFormState({ ...formState, title: e.target.value })}
                      placeholder={formState.type === 'website' ? 'e.g. Devil Rashed Portfolio' : 'e.g. CyberVault VPN'}
                      required
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Category *</label>
                    <select
                      value={formState.category}
                      onChange={e => setFormState({ ...formState, category: e.target.value as Category })}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Websites">Websites</option>
                      <option value="Android Apps">Android Apps</option>
                      <option value="Tools">Tools</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Open Source">Open Source</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Version *</label>
                    <input
                      type="text"
                      value={formState.version}
                      onChange={e => setFormState({ ...formState, version: e.target.value })}
                      required
                      placeholder="v1.0.0"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 font-mono text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Developer / Owner</label>
                    <input
                      type="text"
                      value={formState.developer}
                      onChange={e => setFormState({ ...formState, developer: e.target.value })}
                      placeholder="Devil Rashed"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Short Description *</label>
                  <input
                    type="text"
                    value={formState.description}
                    onChange={e => setFormState({ ...formState, description: e.target.value })}
                    placeholder={formState.type === 'website' ? 'e.g. Modern developer portfolio built with React & Tailwind' : 'Brief 1-2 sentence overview of the app'}
                    required
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* SECTION 2: WEBSITE LINK (Shown prominently when Website mode is active) */}
              <div className={`p-4.5 rounded-2xl transition-all space-y-4 ${
                formState.type === 'website'
                  ? 'bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-indigo-500/5 border-2 border-indigo-500/50 shadow-lg shadow-indigo-500/10 ring-2 ring-indigo-500/20'
                  : 'bg-indigo-500/5 border border-indigo-500/20 opacity-80 hover:opacity-100'
              }`}>
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Website & Live Demo Link</span>
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30">
                    {formState.type === 'website' ? '⭐ Active Mode' : 'Website Link Mode'}
                  </span>
                </div>

                <div>
                  <label className="block text-slate-800 dark:text-zinc-200 font-bold mb-1">
                    Website Address / Live Web Link *
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      value={formState.liveDemoUrl}
                      onChange={e => {
                        const val = e.target.value;
                        setFormState(prev => ({
                          ...prev,
                          liveDemoUrl: val,
                          downloadUrl: prev.type === 'website' ? (val || prev.downloadUrl) : prev.downloadUrl
                        }));
                      }}
                      placeholder="https://my-live-site.com or https://portfolio.com"
                      className="flex-1 px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-indigo-300 dark:border-indigo-800 rounded-xl text-slate-900 dark:text-zinc-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handlePasteClipboard('liveDemoUrl')}
                      className="px-3 py-2.5 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 hover:bg-indigo-200 dark:hover:bg-indigo-900 text-indigo-900 dark:text-indigo-200 font-bold flex items-center gap-1 shrink-0 text-xs border border-indigo-300 dark:border-indigo-800"
                      title="Paste link from Clipboard"
                    >
                      <Clipboard className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      Paste
                    </button>
                    {formState.liveDemoUrl && (
                      <a
                        href={formState.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold flex items-center gap-1 shrink-0 text-xs shadow-md"
                        title="Open & Test Site Link"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Test Link
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1.5 font-medium">
                    Enter any live website address. When users click this website item, it will open directly in a new tab!
                  </p>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">
                    Source Code / GitHub Repository Link (Optional)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      value={formState.sourceUrl}
                      onChange={e => setFormState({ ...formState, sourceUrl: e.target.value })}
                      placeholder="https://github.com/username/repository"
                      className="flex-1 px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 font-mono text-xs focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => handlePasteClipboard('sourceUrl')}
                      className="px-3 py-2.5 rounded-xl bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-semibold flex items-center gap-1 shrink-0 text-xs"
                    >
                      <Clipboard className="w-3.5 h-3.5" /> Paste
                    </button>
                  </div>
                </div>
              </div>

              {/* SECTION 3: APK FILE & DOWNLOAD LINK (Shown prominently when APK mode is active) */}
              <div className={`p-4.5 rounded-2xl transition-all space-y-4 ${
                formState.type === 'app'
                  ? 'bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-cyan-500/5 border-2 border-cyan-500/50 shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-500/20'
                  : 'bg-cyan-500/5 border border-cyan-500/20 opacity-80 hover:opacity-100'
              }`}>
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-cyan-700 dark:text-cyan-300 flex items-center gap-2 text-sm">
                    <Smartphone className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span>Android APK File Upload & Download Link</span>
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30">
                    {formState.type === 'app' ? '⭐ Active Mode' : 'APK Mode'}
                  </span>
                </div>

                {/* Local APK File Upload Picker from Gallery/Files */}
                <div className="p-4 rounded-xl border-2 border-dashed border-cyan-500/50 bg-white dark:bg-zinc-900 text-center space-y-2.5">
                  <Upload className="w-7 h-7 text-cyan-600 dark:text-cyan-400 mx-auto animate-bounce" />
                  <div>
                    <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-cyan-600/30 transition-all">
                      <FileCheck className="w-4 h-4" /> Pick .APK File from Gallery / Storage
                      <input
                        type="file"
                        accept=".apk,application/vnd.android.package-archive,*/*"
                        onChange={handleApkFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                    Select any `.apk` file directly from your mobile gallery or files manager. Auto-detects MB size & SHA256 checksum!
                  </p>
                  {uploadedApkName && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 text-xs font-bold shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Attached File: {uploadedApkName} ({formState.size})
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">
                    Direct APK Download Link (`downloadUrl`)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={formState.downloadUrl}
                      onChange={e => setFormState({ ...formState, downloadUrl: e.target.value })}
                      placeholder="https://example.com/downloads/my-app.apk or uploaded blob"
                      className="flex-1 px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => handlePasteClipboard('downloadUrl')}
                      className="px-3 py-2.5 rounded-xl bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 font-semibold flex items-center gap-1 shrink-0 text-xs"
                    >
                      <Clipboard className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" /> Paste
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Package Size</label>
                    <input
                      type="text"
                      value={formState.size}
                      onChange={e => setFormState({ ...formState, size: e.target.value })}
                      placeholder="18.5 MB"
                      className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Min Android Version</label>
                    <input
                      type="text"
                      value={formState.androidVersion}
                      onChange={e => setFormState({ ...formState, androidVersion: e.target.value })}
                      placeholder="Android 8.0+"
                      className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Developer Name</label>
                    <input
                      type="text"
                      value={formState.developer}
                      onChange={e => setFormState({ ...formState, developer: e.target.value })}
                      placeholder="Devil Rashed"
                      className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">SHA256 Package Checksum Hash</label>
                  <input
                    type="text"
                    value={formState.checksum}
                    onChange={e => setFormState({ ...formState, checksum: e.target.value })}
                    placeholder="SHA256 Hash"
                    className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* SECTION 4: IMAGES & VISUALS */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 space-y-4">
                <h4 className="font-bold text-slate-900 dark:text-zinc-200 flex items-center gap-2 text-sm">
                  <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  Images & Visual Branding
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Icon (URL or File Upload)</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={formState.icon}
                          onChange={e => setFormState({ ...formState, icon: e.target.value })}
                          placeholder="Icon Image URL"
                          className="flex-1 px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handlePasteClipboard('icon')}
                          className="px-2.5 py-2 rounded-xl bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold"
                        >
                          Paste
                        </button>
                      </div>
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 text-xs font-medium">
                        <Upload className="w-3.5 h-3.5" /> Upload Icon File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => handleImageFileUpload('icon', e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Preview Banner Image (URL or File)</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={formState.previewImage}
                          onChange={e => setFormState({ ...formState, previewImage: e.target.value })}
                          placeholder="Preview Banner Image URL"
                          className="flex-1 px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handlePasteClipboard('previewImage')}
                          className="px-2.5 py-2 rounded-xl bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold"
                        >
                          Paste
                        </button>
                      </div>
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-zinc-800 hover:bg-slate-300 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 text-xs font-medium">
                        <Upload className="w-3.5 h-3.5" /> Upload Banner File
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => handleImageFileUpload('previewImage', e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">
                    Screenshots Gallery (URLs or Direct Gallery Photos)
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={formState.screenshots}
                        onChange={e => setFormState({ ...formState, screenshots: e.target.value })}
                        placeholder="Comma separated image URLs or base64 photo data"
                        className="flex-1 px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handlePasteClipboard('screenshots')}
                        className="px-3 py-2.5 rounded-xl bg-slate-200 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-semibold shrink-0"
                      >
                        Paste
                      </button>
                    </div>

                    <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md transition-all">
                      <Upload className="w-3.5 h-3.5" /> Pick Photos directly from Device Gallery (Multiple)
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleGalleryScreenshotsUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* SECTION 5: TECH STACK & FEATURES */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800 space-y-4">
                <h4 className="font-bold text-slate-900 dark:text-zinc-200 flex items-center gap-2 text-sm">
                  <Code2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  Tech Stack & Features
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Tech Stack (Comma-separated)</label>
                    <input
                      type="text"
                      value={formState.techStack}
                      onChange={e => setFormState({ ...formState, techStack: e.target.value })}
                      placeholder="React, TypeScript, Tailwind, Kotlin"
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">
                      Key Features & Highlights (Comma or Line-separated)
                    </label>
                    <textarea
                      rows={3}
                      value={formState.features}
                      onChange={e => setFormState({ ...formState, features: e.target.value })}
                      placeholder={"• AES-256 Data Encryption\n• High Speed Dedicated CDN\n• Customizable Dark Mode Interface"}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-zinc-300 font-semibold mb-1">Changelog / Release Notes</label>
                  <textarea
                    rows={2}
                    value={formState.releaseNotes}
                    onChange={e => setFormState({ ...formState, releaseNotes: e.target.value })}
                    placeholder="Notes for this release..."
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-xs"
                  />
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-800 dark:text-zinc-200 font-semibold">
                    <input
                      type="checkbox"
                      checked={formState.isFeatured}
                      onChange={e => setFormState({ ...formState, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-indigo-600 rounded border-slate-300 dark:border-zinc-700 focus:ring-indigo-500"
                    />
                    Mark as Featured Showcase Project
                  </label>
                </div>
              </div>

              {/* MODAL FOOTER ACTIONS */}
              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Project & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHANGE ADMIN CREDENTIALS MODAL */}
      {isChangePassModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
            <button
              onClick={() => setIsChangePassModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-600 dark:text-cyan-400">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-zinc-100">Change Admin Credentials</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">Update username or password for Admin panel access.</p>
              </div>
            </div>

            <form onSubmit={handleAdminCredentialsChange} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-zinc-300">New Admin Username</label>
                <input
                  type="text"
                  value={newAdminUser}
                  onChange={e => setNewAdminUser(e.target.value)}
                  placeholder="e.g. devrashed@0009"
                  required
                  className="w-full font-mono text-xs px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-zinc-300">New Admin Password</label>
                <input
                  type="password"
                  value={newAdminPass}
                  onChange={e => setNewAdminPass(e.target.value)}
                  placeholder="Enter new password"
                  required
                  className="w-full font-mono text-xs px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-zinc-300">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmAdminPass}
                  onChange={e => setConfirmAdminPass(e.target.value)}
                  placeholder="Re-enter new password"
                  required
                  className="w-full font-mono text-xs px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsChangePassModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/20"
                >
                  Save New Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

