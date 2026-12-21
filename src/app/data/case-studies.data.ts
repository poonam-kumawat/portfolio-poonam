import { CaseStudy, CaseStudySectionKey } from './models';

/**
 * Every case study renders with the same template, in this order.
 * To publish one: fill in its `sections`, set `status: 'published'` and `publishedOn`.
 * For a brand-new case study, also add its URL to prerender-routes.txt.
 */
export const CASE_STUDY_SECTIONS: { key: CaseStudySectionKey; title: string; prompt: string }[] = [
  { key: 'problem', title: 'Problem statement', prompt: 'What problem is worth solving, and for whom?' },
  { key: 'users', title: 'Target users', prompt: 'Who experiences this problem, and in what context?' },
  { key: 'research', title: 'User research', prompt: 'What do real users say and do today?' },
  { key: 'competition', title: 'Competitive analysis', prompt: 'How do existing products approach this?' },
  { key: 'journey', title: 'User journey', prompt: 'Where in the journey does friction appear?' },
  { key: 'solution', title: 'Proposed solution', prompt: 'What could address the core problem?' },
  { key: 'prioritization', title: 'Prioritization', prompt: 'What comes first, and why?' },
  { key: 'metrics', title: 'Success metrics', prompt: 'How would we know it worked?' },
  { key: 'learnings', title: 'Learnings', prompt: 'What did this teach me about product work?' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'fintech-onboarding',
    title: 'Fintech Onboarding Experience',
    summary: 'Exploring why new users drop off before they ever make a first transaction.',
    focusAreas: ['Understanding onboarding friction', 'KYC experience', 'User journey and activation'],
    status: 'coming-soon',
    icon: 'wallet',
  },
  {
    slug: 'ecommerce-checkout',
    title: 'E-commerce Checkout Optimization',
    summary: 'Looking at the last few steps between a full cart and a completed order.',
    focusAreas: ['Funnel analysis', 'Checkout friction', 'Conversion opportunities'],
    status: 'coming-soon',
    icon: 'cart',
  },
  {
    slug: 'ai-developer-productivity',
    title: 'AI-Powered Developer Productivity',
    summary: 'Framing an AI tool around the problems developers actually face day to day.',
    focusAreas: ['Developer pain points', 'MVP definition', 'Product requirements and success metrics'],
    status: 'coming-soon',
    icon: 'sparkles',
  },
];

export function findCaseStudy(slug: string | null): CaseStudy | undefined {
  return CASE_STUDIES.find(study => study.slug === slug);
}
