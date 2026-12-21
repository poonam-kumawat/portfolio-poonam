import { Achievement, CareerPath, Education, Resume, SocialLink } from './models';

export const SITE_URL = 'https://poonam-kumawat.vercel.app';

export const SITE_DESCRIPTION =
  'Poonam Kumawat — portfolio with two profiles: Software Engineering (RippleHire, Angular, Java, full-stack projects) and Product Management (Platinum Google Product Expert, product case studies).';

export const PROFILE = {
  name: 'Poonam Kumawat',
  identity: 'Software Engineering · Product Management',
  tagline: 'Building Technology. Understanding Users. Thinking Beyond Code.',
  introduction:
    "I'm Poonam Kumawat, a Software Engineer with experience building user-facing digital products and a strong interest in product thinking. I enjoy solving technical problems, understanding user needs, and collaborating with teams to create meaningful product experiences.",
  email: 'mailpoonam2002@gmail.com',
  about:
    "I'm Poonam Kumawat, a Software Engineer at RippleHire with experience building digital products and an interest in understanding user problems, product experiences, and how technology creates value.",
};

// Single navigation for the whole portfolio; ids match the section anchors
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// Drop the dedicated APM resume into src/assets/resume/ and point `product.file` at it.
export const RESUMES: Record<CareerPath, Resume> = {
  engineering: {
    label: 'Engineering Resume',
    file: '/assets/resume/poonamresume.pdf',
    downloadName: 'Poonam_Kumawat_Engineering_Resume.pdf',
  },
  product: {
    label: 'APM Resume',
    file: '/assets/resume/poonamresume.pdf',
    downloadName: 'Poonam_Kumawat_APM_Resume.pdf',
  },
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    handle: 'poonam-kumawat',
    url: 'https://www.linkedin.com/in/poonam-kumawat-473385194/',
    icon: 'assets/linkedin.svg',
  },
  {
    label: 'GitHub',
    handle: '@poonam-kumawat',
    url: 'https://github.com/poonam-kumawat',
    icon: 'assets/github.svg',
  },
  {
    label: 'Medium',
    handle: 'poonamkumawat.medium.com',
    url: 'https://poonamkumawat.medium.com/',
    icon: 'assets/medium.svg',
  },
  {
    label: 'X (Twitter)',
    handle: '@poonam__kumawat',
    url: 'https://twitter.com/poonam__kumawat',
    icon: 'assets/x.svg',
  },
];

export const EDUCATION: Education[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'University of Mumbai',
    period: '2021 – 2023',
    score: 'CGPA 9.45',
  },
  {
    degree: 'BSc Information Technology',
    institution: 'University of Mumbai',
    period: '2018 – 2021',
    score: 'CGPA 9.88',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Platinum Google Product Expert — YouTube',
    detail: 'Google Product Experts program, 2022 – present',
    note: 'Attended the Product Expert Summit in Japan',
  },
  {
    title: 'Student Product Expert — Postman',
    detail: 'Postman Student Program',
  },
  {
    title: 'Published research paper',
    detail: '"A Comparative Study of CI/CD Tools and Their Effectiveness in Software Development"',
  },
];
