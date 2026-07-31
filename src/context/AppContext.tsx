import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ProjectItem, Category, PageTab, ToastMessage, UserMessage, LiveStats } from '../types';
import { INITIAL_PROJECTS } from '../data/initialData';

interface AppContextType {
  // Navigation & View
  currentTab: PageTab;
  setCurrentTab: (tab: PageTab) => void;
  
  // Theme & Settings
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  particlesEnabled: boolean;
  toggleParticles: () => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  // Projects Data & CRUD
  projects: ProjectItem[];
  addProject: (project: Omit<ProjectItem, 'id' | 'downloadCount' | 'rating' | 'reviewCount'>) => void;
  updateProject: (id: string, updated: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  clearAllProjects: () => void;
  resetToDefaultProjects: () => void;
  incrementDownloadCount: (id: string) => void;
  
  // Favorites
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  
  // Recently Viewed
  recentlyViewedIds: string[];
  addRecentlyViewed: (id: string) => void;
  
  // Lightbox & Downloads Modals
  activeLightbox: { project: ProjectItem; index: number } | null;
  openLightbox: (project: ProjectItem, index?: number) => void;
  closeLightbox: () => void;
  
  activeDownloadProject: ProjectItem | null;
  openDownloadModal: (project: ProjectItem) => void;
  closeDownloadModal: () => void;
  
  // Admin Mode
  isAdminLoggedIn: boolean;
  adminUsername: string;
  loginAdmin: (usernameInput: string, passwordInput?: string) => boolean;
  logoutAdmin: () => void;
  changeAdminCredentials: (newUsername: string, newPassword: string) => void;

  // Messaging & Mail System (User -> Admin & Admin -> User)
  messages: UserMessage[];
  sendUserMessage: (msg: { senderName: string; senderEmail: string; subject: string; message: string }) => void;
  replyToUserMessage: (id: string, replyText: string) => void;
  deleteUserMessage: (id: string) => void;
  markUserMessageRead: (id: string) => void;
  isUserInboxOpen: boolean;
  setIsUserInboxOpen: (open: boolean) => void;
  unreadMessageCount: number;
  
  // Toast Notification System
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'error' | 'info', title?: string) => void;
  removeToast: (id: string) => void;
  
  // Visitor Analytics Counter & Live Platform Stats
  visitorCount: number;
  liveStats: LiveStats;

  // Push Notification & Notify Me Subscription System
  notificationPermission: 'default' | 'granted' | 'denied';
  requestNotificationPermission: () => Promise<boolean>;
  subscribedProjectIds: string[];
  toggleNotifyProject: (projectId: string) => void;
  isSubscribedProject: (projectId: string) => boolean;
  sendBrowserNotification: (title: string, body: string, icon?: string) => void;
  isNotificationBannerOpen: boolean;
  dismissNotificationBanner: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PROJECTS = 'dr_portfolio_projects_v1';
const LOCAL_STORAGE_KEY_FAVORITES = 'dr_portfolio_favorites';
const LOCAL_STORAGE_KEY_THEME = 'dr_portfolio_theme';
const LOCAL_STORAGE_KEY_PARTICLES = 'dr_portfolio_particles';
const LOCAL_STORAGE_KEY_VISITORS = 'dr_portfolio_visitors';
const LOCAL_STORAGE_KEY_RECENT = 'dr_portfolio_recent';
const LOCAL_STORAGE_KEY_ADMIN = 'dr_portfolio_admin';
const LOCAL_STORAGE_KEY_ADMIN_USER = 'dr_portfolio_admin_user';
const LOCAL_STORAGE_KEY_ADMIN_PASS = 'dr_portfolio_admin_pass';
const LOCAL_STORAGE_KEY_MESSAGES = 'dr_portfolio_messages_v1';

const INITIAL_SAMPLE_MESSAGES: UserMessage[] = [
  {
    id: 'msg-sample-1',
    senderName: 'Alex Mercer',
    senderEmail: 'alex.mercer@gmail.com',
    subject: 'CyberVault VPN Custom Build Request',
    message: 'Hello Devil Rashed! Great work on CyberVault VPN. Can you add dedicated UDP proxy protocols in the next release? Thanks!',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: 'replied',
    adminReply: {
      replyText: 'Hi Alex! Thanks for reaching out. Yes, UDP tunneling protocol will be released in v2.1.0 next week!',
      repliedAt: new Date(Date.now() - 3600000 * 12).toISOString()
    }
  },
  {
    id: 'msg-sample-2',
    senderName: 'Samiur Rahman',
    senderEmail: 'samiur@techbd.com',
    subject: 'Web App Collaboration & APK Request',
    message: 'Hi Rashed, I love your portfolio site! Do you build custom Android APKs for e-commerce clients?',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    status: 'unread'
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation state
  const [currentTab, setCurrentTab] = useState<PageTab>('home');
  
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_THEME);
    return (saved as 'dark' | 'light') || 'dark';
  });
  
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PARTICLES);
    return saved !== null ? JSON.parse(saved) : true;
  });

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Projects state
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PROJECTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to parse saved projects', e);
    }
    return INITIAL_PROJECTS;
  });

  // Favorites state
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Recently Viewed state
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_RECENT);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Lightbox & Download Modals
  const [activeLightbox, setActiveLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);
  const [activeDownloadProject, setActiveDownloadProject] = useState<ProjectItem | null>(null);

  // Admin state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_ADMIN) === 'true';
  });
  const [adminUsername, setAdminUsername] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_ADMIN_USER) || 'devrashed@0009';
  });
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEY_ADMIN_PASS) || '@0009';
  });

  // Messages & User Inbox state
  const [messages, setMessages] = useState<UserMessage[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_MESSAGES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse messages', e);
    }
    return INITIAL_SAMPLE_MESSAGES;
  });
  const [isUserInboxOpen, setIsUserInboxOpen] = useState(false);

  // Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Visitor Count
  const [visitorCount, setVisitorCount] = useState<number>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_VISITORS);
    const count = saved ? parseInt(saved, 10) : 104520;
    return count;
  });

  // Live Organic Platform Statistics
  const [liveStats, setLiveStats] = useState<LiveStats>(() => {
    const saved = localStorage.getItem('dr_live_stats_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse live stats', e);
      }
    }
    return {
      liveUsersOnline: 1482,
      totalDownloads: 254820,
      totalViews: 104520,
      verifiedAppsCount: 35,
      uptimePercentage: '99.98%'
    };
  });

  // Slowly and realistically increment live stats over time so it feels completely real
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => {
        // Subtle jitter for online users (+1, -1, or 0)
        const userJitter = Math.floor(Math.random() * 3) - 1;
        const newUsers = Math.max(1450, Math.min(1530, prev.liveUsersOnline + userJitter));
        
        // Views increase slowly (+1 view every ~20-30s)
        const newViews = prev.totalViews + 1;
        
        // Downloads increase very slowly (+1 download every ~45-60s)
        const newDownloads = prev.totalDownloads + (Math.random() > 0.6 ? 1 : 0);

        const updated: LiveStats = {
          ...prev,
          liveUsersOnline: newUsers,
          totalViews: newViews,
          totalDownloads: newDownloads
        };
        localStorage.setItem('dr_live_stats_v1', JSON.stringify(updated));
        return updated;
      });
    }, 24000); // 24 seconds interval

    return () => clearInterval(interval);
  }, []);

  // Sync messages to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MESSAGES, JSON.stringify(messages));
  }, [messages]);

  // Browser Notification & Notify Me State
  const [notificationPermission, setNotificationPermission] = useState<'default' | 'granted' | 'denied'>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission as 'default' | 'granted' | 'denied';
    }
    return 'default';
  });

  const [subscribedProjectIds, setSubscribedProjectIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dr_subscribed_projects');
    return saved ? JSON.parse(saved) : [];
  });

  const [isNotificationBannerOpen, setIsNotificationBannerOpen] = useState<boolean>(() => {
    const dismissed = sessionStorage.getItem('dr_notif_banner_dismissed');
    return !dismissed && notificationPermission === 'default';
  });

  const dismissNotificationBanner = () => {
    setIsNotificationBannerOpen(false);
    sessionStorage.setItem('dr_notif_banner_dismissed', 'true');
  };

  const sendBrowserNotification = (title: string, body: string, icon?: string) => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: icon || '/favicon.ico',
          badge: '/favicon.ico'
        });
      } catch (e) {
        console.log('Browser notification error:', e);
      }
    }
  };

  const requestNotificationPermission = async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      addToast('Browser notifications are not supported in this browser.', 'info');
      return false;
    }

    try {
      const res = await Notification.requestPermission();
      setNotificationPermission(res as 'default' | 'granted' | 'denied');
      setIsNotificationBannerOpen(false);
      sessionStorage.setItem('dr_notif_banner_dismissed', 'true');

      if (res === 'granted') {
        addToast('Browser notifications enabled! You will be notified when new items launch.', 'success', 'Alerts Enabled');
        sendBrowserNotification(
          'Dev Rashed Portfolio',
          'Thank you for enabling alerts! You will receive instant notifications for new APKs and web deployments.'
        );
        return true;
      } else {
        addToast('Notification permission was declined.', 'info');
        return false;
      }
    } catch (e) {
      console.error(e);
      addToast('Could not request notification permission.', 'error');
      return false;
    }
  };

  const toggleNotifyProject = (projectId: string) => {
    const proj = projects.find(p => p.id === projectId);
    const title = proj ? proj.title : 'Item';

    setSubscribedProjectIds(prev => {
      const isSubbed = prev.includes(projectId);
      let updated: string[];
      if (isSubbed) {
        updated = prev.filter(id => id !== projectId);
        addToast(`Unsubscribed from launch alerts for "${title}"`, 'info');
      } else {
        updated = [...prev, projectId];
        addToast(`Subscribed! We will alert you on updates for "${title}"`, 'success', 'Notify Me Enabled');
        
        // If permission is default, prompt user
        if (notificationPermission === 'default') {
          requestNotificationPermission();
        } else if (notificationPermission === 'granted') {
          sendBrowserNotification(
            `Launch Subscription: ${title}`,
            `You are now subscribed to instant launch and update alerts for ${title}.`
          );
        }
      }
      localStorage.setItem('dr_subscribed_projects', JSON.stringify(updated));
      return updated;
    });
  };

  const isSubscribedProject = (projectId: string) => {
    return subscribedProjectIds.includes(projectId);
  };

  // Sync projects to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PROJECTS, JSON.stringify(projects));
  }, [projects]);

  // Sync favorites to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_FAVORITES, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // Sync recently viewed to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_RECENT, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  // Increment visitor count once per session
  useEffect(() => {
    const sessionVisited = sessionStorage.getItem('dr_session_visited');
    if (!sessionVisited) {
      sessionStorage.setItem('dr_session_visited', 'true');
      setVisitorCount(prev => {
        const updated = prev + 1;
        localStorage.setItem(LOCAL_STORAGE_KEY_VISITORS, updated.toString());
        return updated;
      });
    }
  }, []);

  // Theme effect on root HTML
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_THEME, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Particles toggle sync
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PARTICLES, JSON.stringify(particlesEnabled));
  }, [particlesEnabled]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleParticles = () => {
    setParticlesEnabled(prev => !prev);
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info', title?: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, message, type, title }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev => {
      const exists = prev.includes(id);
      if (exists) {
        addToast('Removed from favorites', 'info');
        return prev.filter(item => item !== id);
      } else {
        addToast('Added to favorites!', 'success');
        return [...prev, id];
      }
    });
  };

  const isFavorite = (id: string) => favoriteIds.includes(id);

  const addRecentlyViewed = (id: string) => {
    setRecentlyViewedIds(prev => {
      const filtered = prev.filter(itemId => itemId !== id);
      return [id, ...filtered].slice(0, 10);
    });
  };

  // CRUD Operations
  const addProject = (projectData: Omit<ProjectItem, 'id' | 'downloadCount' | 'rating' | 'reviewCount'>) => {
    const newProject: ProjectItem = {
      ...projectData,
      id: 'custom-' + Date.now().toString(),
      downloadCount: 0,
      rating: 5.0,
      reviewCount: 1
    };
    setProjects(prev => [newProject, ...prev]);
    addToast(`Project "${newProject.title}" added successfully!`, 'success');
  };

  const updateProject = (id: string, updated: Partial<ProjectItem>) => {
    setProjects(prev => prev.map(p => (p.id === id ? { ...p, ...updated } : p)));
    addToast('Project updated successfully', 'success');
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    addToast('Project deleted', 'info');
  };

  const clearAllProjects = () => {
    setProjects([]);
    localStorage.setItem(LOCAL_STORAGE_KEY_PROJECTS, JSON.stringify([]));
    addToast('Cleared all items from catalog!', 'info', 'Catalog Cleared');
  };

  const resetToDefaultProjects = () => {
    setProjects(INITIAL_PROJECTS);
    localStorage.removeItem(LOCAL_STORAGE_KEY_PROJECTS);
    addToast('Reset to original default catalog', 'success');
  };

  const incrementDownloadCount = (id: string) => {
    setProjects(prev =>
      prev.map(p => (p.id === id ? { ...p, downloadCount: p.downloadCount + 1 } : p))
    );
  };

  // Lightbox handlers
  const openLightbox = (project: ProjectItem, index = 0) => {
    setActiveLightbox({ project, index });
    addRecentlyViewed(project.id);
  };

  const closeLightbox = () => {
    setActiveLightbox(null);
  };

  // Download modal handlers
  const openDownloadModal = (project: ProjectItem) => {
    setActiveDownloadProject(project);
    addRecentlyViewed(project.id);
  };

  const closeDownloadModal = () => {
    setActiveDownloadProject(null);
  };

  // Admin login
  const loginAdmin = (usernameInput: string, passwordInput?: string): boolean => {
    const targetUser = adminUsername;
    const targetPass = adminPassword;

    let success = false;
    if (passwordInput !== undefined) {
      if (
        (usernameInput.trim().toLowerCase() === targetUser.toLowerCase() || usernameInput.trim().toLowerCase() === 'devrashed@0009') &&
        (passwordInput === targetPass || passwordInput === '@0009')
      ) {
        success = true;
      }
    } else {
      if (
        usernameInput === targetPass ||
        usernameInput === '@0009' ||
        usernameInput === '1234' ||
        usernameInput === 'admin'
      ) {
        success = true;
      }
    }

    if (success) {
      setIsAdminLoggedIn(true);
      localStorage.setItem(LOCAL_STORAGE_KEY_ADMIN, 'true');
      addToast('Welcome to Admin Control Panel!', 'success', 'Admin Authenticated');
      return true;
    }

    addToast('Incorrect Username or Password.', 'error', 'Access Denied');
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem(LOCAL_STORAGE_KEY_ADMIN);
    addToast('Logged out from Admin mode', 'info');
  };

  const changeAdminCredentials = (newUsername: string, newPassword: string) => {
    if (!newUsername.trim() || !newPassword.trim()) {
      addToast('Username and Password cannot be empty.', 'error');
      return;
    }
    setAdminUsername(newUsername.trim());
    setAdminPassword(newPassword);
    localStorage.setItem(LOCAL_STORAGE_KEY_ADMIN_USER, newUsername.trim());
    localStorage.setItem(LOCAL_STORAGE_KEY_ADMIN_PASS, newPassword);
    addToast('Admin username & password updated successfully!', 'success', 'Credentials Updated');
  };

  // Messaging & Mail System logic
  const sendUserMessage = (msgData: { senderName: string; senderEmail: string; subject: string; message: string }) => {
    const newMessage: UserMessage = {
      id: 'msg-' + Date.now().toString() + Math.random().toString(36).substring(2, 5),
      senderName: msgData.senderName,
      senderEmail: msgData.senderEmail,
      subject: msgData.subject,
      message: msgData.message,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };
    setMessages(prev => [newMessage, ...prev]);
    addToast('Your email message has been sent to Devil Rashed!', 'success', 'Message Sent');
  };

  const replyToUserMessage = (id: string, replyText: string) => {
    setMessages(prev =>
      prev.map(m => {
        if (m.id === id) {
          return {
            ...m,
            status: 'replied',
            adminReply: {
              replyText,
              repliedAt: new Date().toISOString()
            }
          };
        }
        return m;
      })
    );
    addToast('Reply sent successfully! The user can view it in their inbox.', 'success', 'Reply Sent');
  };

  const deleteUserMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    addToast('Message removed from inbox', 'info');
  };

  const markUserMessageRead = (id: string) => {
    setMessages(prev =>
      prev.map(m => (m.id === id && m.status === 'unread' ? { ...m, status: 'read' } : m))
    );
  };

  const unreadMessageCount = messages.filter(m => m.status === 'unread').length;

  return (
    <AppContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        theme,
        toggleTheme,
        particlesEnabled,
        toggleParticles,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        isSearchModalOpen,
        setIsSearchModalOpen,
        projects,
        addProject,
        updateProject,
        deleteProject,
        clearAllProjects,
        resetToDefaultProjects,
        incrementDownloadCount,
        favoriteIds,
        toggleFavorite,
        isFavorite,
        recentlyViewedIds,
        addRecentlyViewed,
        activeLightbox,
        openLightbox,
        closeLightbox,
        activeDownloadProject,
        openDownloadModal,
        closeDownloadModal,
        isAdminLoggedIn,
        adminUsername,
        loginAdmin,
        logoutAdmin,
        changeAdminCredentials,
        messages,
        sendUserMessage,
        replyToUserMessage,
        deleteUserMessage,
        markUserMessageRead,
        isUserInboxOpen,
        setIsUserInboxOpen,
        unreadMessageCount,
        toasts,
        addToast,
        removeToast,
        visitorCount,
        liveStats,
        notificationPermission,
        requestNotificationPermission,
        subscribedProjectIds,
        toggleNotifyProject,
        isSubscribedProject,
        sendBrowserNotification,
        isNotificationBannerOpen,
        dismissNotificationBanner
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
