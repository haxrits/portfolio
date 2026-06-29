/**
 * PROJECT ORION — STRICT GLOBAL TYPES & CONTRACTS MATRIX
 * 100% Type Safety Engine — Zero 'any' policy enforced globally.
 */

// Theme & Interface Types
export type ThemeMode = 'dark' | 'light';

export interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

// Global Layout & Component Prop Base
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Site Metadata & SEO Configuration Contracts
export interface AuthorMetadata {
  name: string;
  role: string;
  bio: string;
  email: string;
  location: string;
  timezone: string;
  availability: string;
  social: {
    github: string;
    linkedin: string;
    twitter: string;
  };
}

export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: AuthorMetadata;
}

// Domain Model Specifications (Used in content schemas & APIs)
export type ProjectCategory = 'Full-Stack' | 'Systems' | 'AI/ML' | 'Open Source';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  architectureRole: string;
  demoUrl?: string;
  repoUrl: string;
  techStack: readonly string[];
  metrics: readonly ProjectMetric[];
  publishedAt: string;
}

export type ExperienceCategory =
  | 'Professional Experience'
  | 'Internship'
  | 'Leadership'
  | 'Research'
  | 'Volunteer Work'
  | 'Community Contributions';

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  category: ExperienceCategory;
  period: string;
  startDate: string;
  endDate?: string;
  location: string;
  description: readonly string[];
  impactMetrics: readonly string[];
  techStack: readonly string[];
}

export type SkillGroupCategory = 'Core Technologies' | 'Engineering Practices' | 'Currently Learning';

export interface SkillItem {
  name: string;
  category: SkillGroupCategory;
  context: string; // e.g. "3+ Years Production", "CI/CD Pipeline Enforced", "Roadmap Active"
  description?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  coursework: readonly string[];
  honors: readonly string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  status: 'Verified Active' | 'In Progress / Roadmap';
}

export interface HackathonItem {
  id: string;
  title: string;
  organizer: string;
  award: string;
  date: string;
  projectTitle: string;
  summary: string;
  repoUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
}

// Global UI State (Zustand Store Matrix)
export interface GlobalUIState {
  isCmdKOpen: boolean;
  isSearchOpen: boolean;
  isAIAssistantOpen: boolean;
  activeProjectFilter: ProjectCategory | 'All';
  setCmdKOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setAIAssistantOpen: (open: boolean) => void;
  setActiveProjectFilter: (filter: ProjectCategory | 'All') => void;
}

// Utility Helper Types
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type AsyncResult<T> = Promise<{ data: Nullable<T>; error: Nullable<Error> }>;
