import { ENGINEERING_SKILLS } from './engineering.data';
import { CareerPath, ProfileContent } from './models';
import { PRODUCT_SKILL_GROUPS } from './product.data';

// Only decides what a first-time visitor to "/" sees; both profiles are equal everywhere else
export const DEFAULT_PROFILE: CareerPath = 'engineering';

export function isCareerPath(value: unknown): value is CareerPath {
  return value === 'engineering' || value === 'product';
}

/** What the Software Engineer / Product Management switch changes. Everything else is shared. */
export const PROFILES: Record<CareerPath, ProfileContent> = {
  engineering: {
    key: 'engineering',
    switchLabel: 'Software Engineer',
    headline: { lead: 'Software Engineer building ', accent: 'scalable and user-focused applications.' },
    intro:
      'At RippleHire I develop frontend and backend features, build responsive applications, and collaborate with cross-functional teams.',
    experienceTitle: 'Software Engineering Experience',
    work: { title: 'Engineering Projects', intro: 'Full-stack applications I designed and built end to end.' },
    skills: ENGINEERING_SKILLS,
    seo: {
      title: 'Software Engineer Portfolio',
      description:
        'Poonam Kumawat — Software Engineer at RippleHire (Angular, Java, Spring Boot). Experience, projects including Vichar-IT and Zest, technical skills and resume.',
    },
  },
  product: {
    key: 'product',
    switchLabel: 'Product Management',
    headline: { lead: 'Understanding Users. Solving Problems. ', accent: 'Thinking in Products.' },
    intro:
      'Building digital products and supporting users as a Google Product Expert has shaped my interest in user problems, product usability, and product development.',
    experienceTitle: 'Product & User Advocacy Experience',
    work: {
      title: 'Product Case Studies',
      intro: "Self-directed case studies I'm working on. Each one will be published here when it is complete.",
    },
    skills: PRODUCT_SKILL_GROUPS,
    seo: {
      title: 'Product Management Portfolio',
      description:
        "Poonam Kumawat's product portfolio — Platinum Google Product Expert (YouTube), collaboration with PMs and BAs at RippleHire, upcoming product case studies and APM resume.",
    },
  },
};
