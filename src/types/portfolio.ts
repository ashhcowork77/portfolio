/**
 * Portfolio Content Types
 *
 * Centralized type definitions for all portfolio content.
 * These types ensure type safety across components and
 * make it easy to update content in one place.
 */

// ============================================
// Identity & Contact
// ============================================

export interface PersonalInfo {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  description: string;
  location: string;
  email: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  education: Education[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

// ============================================
// Projects
// ============================================

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  color?: string;
  year: string;
  image: string;
  link?: string;
  repoUrl?: string;
  demoUrl?: string;
  accuracy?: string;
  status: ProjectStatus;
  userOutcome?: string;
  businessOutcome?: string;
  category: ProjectCategory;
}

export type ProjectStatus = 'Live' | 'Ongoing' | 'Repository' | 'Case Study' | 'Demo' | 'Private' | 'Prototype';
export type ProjectCategory = 'Data & AI' | 'Product Systems' | 'Client & Creative';

// ============================================
// Skills
// ============================================

export interface SkillCategory {
  title: string;
  skills: string[];
  description?: string;
  color?: string;
}

export type SkillCategories = SkillCategory[];

// ============================================
// GitHub Stats
// ============================================

export interface GitHubStat {
  label: string;
  value: string;
  icon: string;
}

// ============================================
// Dashboard / ML Models
// ============================================

export interface ModelMetric {
  label: string;
  accuracy: string;
  icon: React.ReactNode;
  color: string;
  trend: string;
}

export interface PredictionInput {
  [key: string]: string | number | boolean;
}

export interface PredictionResult {
  value: number;
  formatted: string;
  confidence?: number;
}

// ============================================
// Navigation
// ============================================

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

// ============================================
// Social Links
// ============================================

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ReactNode;
}

// ============================================
// Layout & SEO
// ============================================

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  authors?: { name: string }[];
  openGraph?: {
    title?: string;
    description?: string;
    type?: string;
  };
}

// ============================================
// Theme
// ============================================

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}
