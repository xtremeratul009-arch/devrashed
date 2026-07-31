export type Category = 
  | 'All' 
  | 'Websites' 
  | 'Android Apps' 
  | 'Tools' 
  | 'Utilities' 
  | 'Open Source';

export type ProjectType = 'website' | 'app' | 'tool';

export interface ProjectItem {
  id: string;
  title: string;
  type: ProjectType;
  category: Category;
  description: string;
  fullDescription: string;
  icon: string;
  previewImage: string;
  screenshots: string[];
  version: string;
  size: string;
  androidVersion: string;
  developer: string;
  techStack: string[];
  features: string[];
  downloadUrl: string;
  liveDemoUrl?: string;
  sourceUrl?: string;
  downloadCount: number;
  rating: number;
  reviewCount: number;
  checksum: string;
  releaseDate: string;
  releaseNotes: string;
  isFeatured: boolean;
  isUpcoming?: boolean;
  tags: string[];
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title?: string;
  message: string;
}

export interface UserMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
  adminReply?: {
    replyText: string;
    repliedAt: string;
  };
}

export type PageTab = 
  | 'home' 
  | 'apps' 
  | 'websites' 
  | 'gallery' 
  | 'downloads' 
  | 'about' 
  | 'contact' 
  | 'admin' 
  | 'privacy' 
  | 'terms';

export interface DeveloperSkill {
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Mobile' | 'Backend' | 'Tools' | 'Security';
  icon: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  companyOrProject: string;
  description: string;
  type: 'work' | 'project' | 'milestone';
}

export interface LiveStats {
  liveUsersOnline: number;
  totalDownloads: number;
  totalViews: number;
  verifiedAppsCount: number;
  uptimePercentage: string;
}

export interface AchievementItem {
  title: string;
  count: string;
  label: string;
  iconName: string;
}
