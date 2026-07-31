import { ProjectItem, DeveloperSkill, TimelineItem, AchievementItem } from '../types';

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'app-cyber-vpn',
    title: 'Rashed VPN Security Pro',
    type: 'app',
    category: 'Android Apps',
    description: 'High-speed encrypted VPN client for Android with strict no-logs policy, custom obfuscation protocols, and ad-blocking DNS.',
    fullDescription: 'Rashed VPN Security Pro is a state-of-the-art mobile VPN solution designed for privacy enthusiasts and gamers. Built using native WireGuard and OpenVPN protocols with AES-256-GCM encryption. Features auto-kill switch, split tunneling per app, dedicated streaming nodes, and ping optimizer.',
    icon: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v3.4.1',
    size: '18.4 MB',
    androidVersion: 'Android 8.0+',
    developer: 'Devil Rashed',
    techStack: ['Android SDK', 'Kotlin', 'WireGuard C Core', 'Material 3', 'Coroutines'],
    features: [
      'AES-256 Bit Encryption',
      'Zero Logs Policy Certified',
      '120+ Global High-Speed Servers',
      'App-level Split Tunneling',
      'Kill Switch & DNS Leak Protection'
    ],
    downloadUrl: '#download-vpn-apk',
    downloadCount: 42800,
    rating: 4.9,
    reviewCount: 3120,
    checksum: 'a8f7d93e10bc94f23512809e51c3a72619bf4a852d7e01f6c4d1b8214f9011de',
    releaseDate: '2026-06-15',
    releaseNotes: 'Added 15 new ultra-low latency gaming servers in Tokyo and Frankfurt. Updated WireGuard protocol engine.',
    isFeatured: true,
    tags: ['vpn', 'security', 'android', 'apk', 'privacy', 'wireguard']
  },
  {
    id: 'app-devstudio-mobile',
    title: 'DevStudio Code Editor APK',
    type: 'app',
    category: 'Android Apps',
    description: 'Full-featured code editor and IDE on Android with syntax highlighting, integrated terminal simulator, Git sync, and live preview.',
    fullDescription: 'DevStudio Mobile turns your phone or tablet into a lightweight development workstation. Supports over 40 programming languages including TypeScript, Python, HTML/CSS, Rust, and Go. Includes FTP/SFTP sync, local web server runtime, and dark theme editor presets.',
    icon: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v2.8.0',
    size: '32.1 MB',
    androidVersion: 'Android 9.0+',
    developer: 'Devil Rashed',
    techStack: ['Flutter', 'Dart', 'Monaco Editor Bridge', 'Git Native', 'C++'],
    features: [
      'Syntax highlighting for 40+ languages',
      'Integrated HTML/JS Live Web Preview',
      'GitHub & GitLab Repo Clone / Push / Pull',
      'Code Completion & IntelliSense',
      'Custom Font & Theme Engine'
    ],
    downloadUrl: '#download-devstudio-apk',
    downloadCount: 31500,
    rating: 4.8,
    reviewCount: 2040,
    checksum: '7b2319084cba610931d871e982101e4f9a0c239840d21658e3f9420511874b21',
    releaseDate: '2026-05-20',
    releaseNotes: 'Added TypeScript 5.8 autocomplete support, custom theme compiler, and keyboard shortcut manager.',
    isFeatured: true,
    tags: ['editor', 'ide', 'code', 'developer', 'flutter', 'git']
  },
  {
    id: 'web-cybervault-pass',
    title: 'CyberVault Security Suite',
    type: 'website',
    category: 'Websites',
    description: 'Zero-knowledge client-side encrypted password manager and password audit system with breach check & password generator.',
    fullDescription: 'CyberVault is a modern web application for secure credential storage. Utilizes PBKDF2 with 600,000 iterations and Web Crypto API AES-256 for local vault locking. Includes password strength analysis, leak detection against HaveIBeenPwned API, and instant QR code export.',
    icon: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v4.1.0',
    size: 'Web App',
    androidVersion: 'N/A',
    developer: 'Devil Rashed',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'WebCrypto API', 'Zustand'],
    features: [
      'Zero-Knowledge Client Encryption',
      'Entropy Password Strength Evaluator',
      'Breach Checker API Integration',
      'Encrypted JSON Backup / Import',
      'Biometric / PIN Screen Lock'
    ],
    downloadUrl: '#',
    liveDemoUrl: 'https://cybervault.demo.devilrashed.dev',
    sourceUrl: 'https://github.com/devilrashed/cybervault-suite',
    downloadCount: 18900,
    rating: 4.9,
    reviewCount: 1420,
    checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    releaseDate: '2026-07-01',
    releaseNotes: 'Upgraded cryptography module to Argon2id and added TOTP authenticator token generator.',
    isFeatured: true,
    tags: ['web', 'security', 'password', 'react', 'encryption']
  },
  {
    id: 'app-cleaner-booster',
    title: 'SpeedBooster & APK Optimizer',
    type: 'app',
    category: 'Utilities',
    description: 'Android memory cleaner, cache wiper, CPU temperature monitor, and battery saver utility with rootless debloater.',
    fullDescription: 'SpeedBooster gives your smartphone peak performance. Features instant app cache analysis, residual file cleanup, background RAM flushing, battery health reporting, and safe bloatware package disablement.',
    icon: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v1.9.5',
    size: '11.2 MB',
    androidVersion: 'Android 7.0+',
    developer: 'Devil Rashed',
    techStack: ['Android NDK', 'Kotlin', 'System API', 'Jetpack Compose'],
    features: [
      'One-tap Smart Cache Cleaner',
      'Realtime CPU & GPU Thermal Radar',
      'Duplicate File & Large Video Scanner',
      'App Permissions Risk Inspector',
      'Battery Charging Health Meter'
    ],
    downloadUrl: '#download-booster-apk',
    downloadCount: 54100,
    rating: 4.7,
    reviewCount: 4890,
    checksum: '9d4f21051bc210342a98f121e4912a781041c28f9104b2190812e9874281a021',
    releaseDate: '2026-04-10',
    releaseNotes: 'Enhanced battery drain telemetry and added Android 15 storage compatibility.',
    isFeatured: false,
    tags: ['utility', 'cleaner', 'booster', 'android', 'apk']
  },
  {
    id: 'web-sora-ai-studio',
    title: 'Sora Motion AI Studio Web',
    type: 'website',
    category: 'Websites',
    description: 'Generative AI multimedia creator interface featuring video prompt editing, timeline preview, image-to-video AI rendering dashboard.',
    fullDescription: 'Sora Motion AI Studio provides an intuitive web platform for generating realistic video clips and motion art. Connects to Gemini and Sora API endpoints with real-time prompt polishing, aspect ratio selection, camera trajectory controls, and MP4 download.',
    icon: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v2.1.0',
    size: 'Web App',
    androidVersion: 'N/A',
    developer: 'Devil Rashed',
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Gemini API'],
    features: [
      'AI Video & Audio Prompt Synthesizer',
      'Multi-track Motion Timeline',
      'High Resolution 4K Export Queue',
      'Custom Camera Motion Controls',
      'Preset Style Library'
    ],
    downloadUrl: '#',
    liveDemoUrl: 'https://sora-motion.demo.devilrashed.dev',
    sourceUrl: 'https://github.com/devilrashed/sora-motion-studio',
    downloadCount: 22400,
    rating: 4.9,
    reviewCount: 1830,
    checksum: '6892f39281a021980a3219efc21203b821092a10d98e1041c28f9104b2190812',
    releaseDate: '2026-07-12',
    releaseNotes: 'Integrated Gemini 2.5 Flash model and multi-frame consistency interpolator.',
    isFeatured: true,
    tags: ['ai', 'video', 'web', 'studio', 'gemini']
  },
  {
    id: 'tool-apk-decompiler-pro',
    title: 'APK Decompiler & Resign Tool',
    type: 'tool',
    category: 'Tools',
    description: 'Developer utility for inspecting APK assets, manifest permissions, decompile DEX to Java/Smali, and resign packages with v2/v3 signatures.',
    fullDescription: 'A powerful web & desktop developer utility created by Devil Rashed to analyze, decompile, and inspect Android application packages (.apk). Built for security researchers and reverse engineers.',
    icon: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v1.5.0',
    size: '14.8 MB',
    androidVersion: 'Tools / Web',
    developer: 'Devil Rashed',
    techStack: ['Node.js', 'JADX Core', 'WebAssembly', 'Electron', 'Tailwind'],
    features: [
      'Instant APK Manifest & Activity Inspector',
      'DEX Bytecode to Readable Java Viewer',
      'Custom Keystore Resigner (v2 / v3 Scheme)',
      'Asset & Drawable Unpacker',
      'Security Vulnerability Scanner'
    ],
    downloadUrl: '#download-apk-decompiler',
    downloadCount: 16700,
    rating: 4.8,
    reviewCount: 980,
    checksum: '128f9104b2190812e9874281a0219d4f21051bc210342a98f121e4912a781041',
    releaseDate: '2026-03-28',
    releaseNotes: 'Upgraded JADX decompilation engine and added WebAssembly client-side parser.',
    isFeatured: false,
    tags: ['tools', 'apk', 'reverse-engineering', 'decompiler', 'security']
  },
  {
    id: 'web-darkstream-hub',
    title: 'DarkStream Anime & Cinema Hub',
    type: 'website',
    category: 'Open Source',
    description: 'Ultra-fast open source media streaming web client with subtitles, watchlist sync, and responsive picture-in-picture player.',
    fullDescription: 'DarkStream is a sleek, open-source video streaming front-end designed with high-performance HLS video playback, instant search with auto-complete, auto-resume history, and multi-language subtitle tracks.',
    icon: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=150&h=150&fit=crop&q=80',
    previewImage: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=450&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&h=800&fit=crop&q=80'
    ],
    version: 'v3.0.2',
    size: 'Web App',
    androidVersion: 'N/A',
    developer: 'Devil Rashed',
    techStack: ['React', 'HLS.js', 'Tailwind CSS', 'IndexedDB', 'Lucide'],
    features: [
      '4K 60fps Native Video Player Engine',
      'Subtitles Parsing (.srt, .vtt, .ass)',
      'Watch History & Bookmark Syncing',
      'Custom Ambient Lighting Effects',
      'Keyboard Shortcut Playback Manager'
    ],
    downloadUrl: '#',
    liveDemoUrl: 'https://darkstream.demo.devilrashed.dev',
    sourceUrl: 'https://github.com/devilrashed/darkstream-cinema',
    downloadCount: 38200,
    rating: 4.9,
    reviewCount: 2910,
    checksum: '0a3219efc21203b821092a10d98e1041c28f9104b2190812e9874281a0219d4f',
    releaseDate: '2026-06-02',
    releaseNotes: 'Added WebGPU hardware acceleration rendering and Chromecast casting protocol.',
    isFeatured: true,
    tags: ['open-source', 'streaming', 'video', 'react', 'hls']
  }
];

export const DEVELOPER_SKILLS: DeveloperSkill[] = [
  { name: 'Android / Kotlin', level: 95, category: 'Mobile', icon: 'Smartphone' },
  { name: 'React / Next.js', level: 92, category: 'Frontend', icon: 'Code' },
  { name: 'TypeScript / JS', level: 94, category: 'Frontend', icon: 'FileCode' },
  { name: 'Flutter / Dart', level: 88, category: 'Mobile', icon: 'Layers' },
  { name: 'Node.js / Express', level: 90, category: 'Backend', icon: 'Server' },
  { name: 'Tailwind CSS / UI', level: 96, category: 'Frontend', icon: 'Palette' },
  { name: 'Reverse Eng. / Security', level: 86, category: 'Security', icon: 'ShieldCheck' },
  { name: 'Git / DevOps / Vercel', level: 91, category: 'Tools', icon: 'Terminal' }
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: '2026',
    title: 'Lead Mobile & Full Stack Creator',
    companyOrProject: 'Devil Rashed Dev Studio',
    description: 'Released high-performance Android security tools and web applications serving over 200k+ active global users.',
    type: 'milestone'
  },
  {
    year: '2025',
    title: 'Created CyberVault & Rashed VPN',
    companyOrProject: 'Open Source Security',
    description: 'Architected zero-knowledge encryption web vaults and native WireGuard VPN clients for Android.',
    type: 'project'
  },
  {
    year: '2024',
    title: 'Senior Android App Developer',
    companyOrProject: 'Freelance & Contracting',
    description: 'Developed custom APK utilities, custom ROM tweaks, and responsive React web platforms for global clients.',
    type: 'work'
  },
  {
    year: '2022 - 2023',
    title: 'Started Web & APK Development',
    companyOrProject: 'Self-Taught Engineering',
    description: 'Began building Android apps, decompiling DEX packages, and building web development tools.',
    type: 'milestone'
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  { title: 'Total Downloads', count: '250K+', label: 'APKs & Tools Downloaded', iconName: 'Download' },
  { title: 'Projects Released', count: '35+', label: 'Websites & Apps Created', iconName: 'FolderGit2' },
  { title: 'Active Visitors', count: '100K+', label: 'Monthly Site Visitors', iconName: 'Users' },
  { title: 'User Rating', count: '4.9 ★', label: 'Average User Score', iconName: 'Star' }
];

export const CONTACT_INFO = {
  name: 'Devil Rashed',
  role: 'Developer • Website Creator • Android App Creator',
  email: 'xtremeratul009@gmail.com',
  telegram: 'https://t.me/Ytrashed71',
  telegramHandle: '@Ytrashed71',
  facebook: 'https://www.facebook.com/share/1DWD6avmeB/',
  facebookHandle: 'facebook.com/share/1DWD6avmeB/',
  location: 'Global / Remote Developer'
};
