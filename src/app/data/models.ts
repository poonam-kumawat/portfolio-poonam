export type CareerPath = 'engineering' | 'product';

export interface Resume {
  label: string;
  file: string;
  downloadName: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  icon: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  // Points per lens; a role without points for the active lens is listed by title only
  points: Partial<Record<CareerPath, string[]>>;
}

/** One organisation in the shared timeline; the active lens decides whether it shows and which points. */
export interface ExperienceEntry {
  organization: string;
  roles: ExperienceRole[];
  lenses: CareerPath[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  image?: string;
  tags: string[];
  githubUrl?: string;
  // True when the link points to the GitHub profile rather than a project repo
  githubIsProfile?: boolean;
  liveUrl?: string;
  // Marks the most recent work
  latest?: boolean;
  // Technical breakdown shown for featured projects
  stack?: { layer: string; tech: string }[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface Achievement {
  title: string;
  detail: string;
  note?: string;
}

export type CaseStudyStatus = 'coming-soon' | 'published';

export type CaseStudySectionKey =
  | 'problem'
  | 'users'
  | 'research'
  | 'competition'
  | 'journey'
  | 'solution'
  | 'prioritization'
  | 'metrics'
  | 'learnings';

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  focusAreas: string[];
  status: CaseStudyStatus;
  icon: string;
  publishedOn?: string;
  // Paragraphs per template section; sections left out render as "in progress"
  sections?: Partial<Record<CaseStudySectionKey, string[]>>;
}

/** Only the role-specific content; everything else on the page is shared. */
export interface ProfileContent {
  key: CareerPath;
  switchLabel: string;
  headline: { lead: string; accent: string };
  intro: string;
  experienceTitle: string;
  work: { title: string; intro: string };
  skills: SkillGroup[];
  seo: { title: string; description: string };
}
