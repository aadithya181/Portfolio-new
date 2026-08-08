export interface PersonalInfo {
  name: string;
  title: string;
  shortDescription: string;
  status: string;
  currentOrg: string;
  currentRole: string;
  experienceYears: string;
  educationBrief: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface InfoCard {
  label: string;
  value: string;
  subtext: string;
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  infoCards: InfoCard[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface ExperienceData {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
}

export interface SkillItem {
  name: string;
  level: string;
  primary: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface CaseStudy {
  overview: string;
  problem: string;
  approach: string;
  role: string;
  keyFeatures: string[];
  technicalImplementation: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  shortDescription: string;
  contributions: string[];
  technologies: string[];
  caseStudy: CaseStudy;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface StatItem {
  number: string;
  label: string;
}

export interface HighlightsData {
  stats: StatItem[];
  summaryText: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  badge: string;
  description: string;
  icon: string;
}
