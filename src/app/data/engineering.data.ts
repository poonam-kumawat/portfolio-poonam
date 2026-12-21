import { Project, SkillGroup } from './models';

// Most recent first
export const FEATURED_PROJECTS: Project[] = [
  {
    name: 'Karobar',
    tagline: 'Billing & Stock Software for Tile Dealers',
    description: 'Multi-tenant SaaS for tile, marble, granite and sanitaryware dealers with batch and shade-wise stock, a sq.ft-to-box calculator, WhatsApp quotations, GST invoices, and subscription plans with Razorpay payments.',
    image: 'assets/karobar.png',
    tags: ['Angular', 'Express.js', 'Prisma', 'PostgreSQL', 'Razorpay'],
    githubUrl: 'https://github.com/poonam-kumawat',
    githubIsProfile: true,
    liveUrl: 'https://tile-karobar.vercel.app/',
    latest: true,
    stack: [
      { layer: 'Frontend', tech: 'Angular' },
      { layer: 'Backend', tech: 'Express.js · Prisma' },
      { layer: 'Database', tech: 'PostgreSQL' },
    ],
  },
  {
    name: 'ClinicDesk',
    tagline: 'Clinic Management Software',
    description: 'Clinic management platform for doctors and front desks with digital prescriptions, a live patient token queue, follow-up reminders, and OPD billing.',
    image: 'assets/clinicdesk.png',
    tags: ['Angular', 'Express.js', 'Prisma', 'Tailwind CSS'],
    githubUrl: 'https://github.com/poonam-kumawat',
    githubIsProfile: true,
    liveUrl: 'https://clinikdesk.vercel.app/',
    latest: true,
    stack: [
      { layer: 'Frontend', tech: 'Angular · Tailwind' },
      { layer: 'Backend', tech: 'Express.js' },
      { layer: 'ORM', tech: 'Prisma' },
    ],
  },
  {
    name: 'Vichar-IT',
    tagline: 'Blogging Platform',
    description: 'Dynamic platform for writing, publishing, and sharing blogs.',
    image: 'assets/vichar.png',
    tags: ['Angular', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/poonam-kumawat/Vichar-frontend',
    liveUrl: 'https://vichar-it.vercel.app/',
    stack: [
      { layer: 'Frontend', tech: 'Angular' },
      { layer: 'Backend', tech: 'Express.js' },
      { layer: 'Database', tech: 'MongoDB' },
    ],
  },
  {
    name: 'Zest',
    tagline: 'E-commerce Grocery Platform',
    description: 'Grocery shopping platform with authentication, cart management, and payment integration.',
    image: 'assets/zest.png',
    tags: ['React.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/poonam-kumawat',
    githubIsProfile: true,
    liveUrl: 'https://zest-organic.vercel.app/',
    stack: [
      { layer: 'Frontend', tech: 'React.js' },
      { layer: 'Backend', tech: 'Express.js' },
      { layer: 'Database', tech: 'MongoDB' },
    ],
  },
];

export const OTHER_PROJECTS: Project[] = [
  {
    name: 'YouTube Stream Downloader',
    tagline: 'Web utility',
    description: 'Web utility for downloading video and audio streams, with a clean dark-mode interface.',
    image: 'assets/youtube.png',
    tags: ['Next.js', 'React', 'TypeScript'],
    githubUrl: 'https://github.com/poonam-kumawat/Youtube_Video_Downloader',
    liveUrl: 'https://youtubesave-downloader.vercel.app/',
  },
  {
    name: 'Scape',
    tagline: 'Chat app & extraction engine',
    description: 'Real-time chat application paired with headless-browser automation for data extraction.',
    image: 'assets/scape.png',
    tags: ['Next.js', 'Puppeteer', 'Node.js'],
    githubUrl: 'https://github.com/poonam-kumawat/Scape',
    liveUrl: 'https://scape-chat.vercel.app/',
  },
  {
    name: 'Sparky',
    tagline: 'Reactive web app',
    description: 'Single-page app built with reactive state management and Firebase persistence.',
    image: 'assets/sparky.png',
    tags: ['Angular', 'Firebase', 'RxJS'],
    githubUrl: 'https://github.com/poonam-kumawat/sparky',
    liveUrl: 'https://sparky-9f2fa.web.app/',
  },
];

export const ENGINEERING_SKILLS: SkillGroup[] = [
  { title: 'Frontend', skills: ['Angular', 'React.js', 'TypeScript'] },
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'Express.js'] },
  { title: 'APIs & Data', skills: ['REST APIs', 'MySQL', 'MongoDB', 'SQL'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'Jenkins', 'Postman', 'Vercel'] },
  { title: 'AI-assisted Development', skills: ['Claude', 'Cursor', 'Windsurf'] },
];
