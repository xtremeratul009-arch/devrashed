import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { SearchModal } from './components/SearchModal';
import { ToastContainer } from './components/Toast';
import { ScreenshotGalleryModal } from './components/ScreenshotGallery';
import { DownloadModal } from './components/DownloadModal';
import { NotificationBanner } from './components/NotificationBanner';

// Views
import { HomeView } from './views/HomeView';
import { AppsView } from './views/AppsView';
import { WebsitesView } from './views/WebsitesView';
import { GalleryView } from './views/GalleryView';
import { DownloadsView } from './views/DownloadsView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { AdminView } from './views/AdminView';
import { PrivacyPolicyView, TermsView } from './views/LegalView';
import { NotFoundView } from './views/NotFoundView';

const MainContent: React.FC = () => {
  const { currentTab, theme } = useApp();

  const renderView = () => {
    switch (currentTab) {
      case 'home':
        return <HomeView />;
      case 'apps':
        return <AppsView />;
      case 'websites':
        return <WebsitesView />;
      case 'gallery':
        return <GalleryView />;
      case 'downloads':
        return <DownloadsView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView />;
      case 'privacy':
        return <PrivacyPolicyView />;
      case 'terms':
        return <TermsView />;
      default:
        return <NotFoundView />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-black text-zinc-100' 
        : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Floating Canvas Particles */}
      <ParticleBackground />

      {/* Glassmorphic Navbar */}
      <Header />

      {/* Viewport Area */}
      <main className="flex-1 py-6 sm:py-8 relative z-10">
        {renderView()}
      </main>

      {/* Global Modals & Overlays */}
      <SearchModal />
      <ScreenshotGalleryModal />
      <DownloadModal />
      <NotificationBanner />
      <ToastContainer />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
