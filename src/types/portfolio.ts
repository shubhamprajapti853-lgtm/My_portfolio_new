export type AccentTone = 'lime' | 'purple' | 'cyan';

export interface AvailabilityStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  greeting: string;
  heroHeading: string;
  heroSubheading: string;
  headline: string;
  animatedRoles: string[];
  floatingLabels: string[];
  location: string;
  phone: string;
  email: string;
  availability: AvailabilityStatus;
  careerObjective: string;
  aboutIntro: string;
  journeySummary: string;
  aiEngineeringInterest: string;
  learningPhilosophy: string;
  careerGoals: string;
  strengths: string[];
  careerInterests: string[];
  primaryDomains: string[];
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'email' | 'instagram';
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export type SkillCategoryId =
  | 'programming'
  | 'ai-ml'
  | 'development'
  | 'cloud-devops'
  | 'cybersecurity'
  | 'foundations';

export type SkillFocusTag = 'Core Foundation' | 'Active Focus' | 'Exploring & Building';

export interface SkillItem {
  name: string;
  tag: SkillFocusTag;
  note?: string;
  isSuggested?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: AccentTone;
  iconName: 'Code2' | 'BrainCircuit' | 'Layers' | 'Cloud' | 'ShieldCheck' | 'Sparkles';
  items: SkillItem[];
}

export type ProjectCategory =
  | 'AI / ML'
  | 'Generative AI'
  | 'Web Development'
  | 'Cybersecurity'
  | 'Cloud';

export interface ProjectScreenshot {
  title: string;
  caption: string;
  accent: AccentTone;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  techStack: string[];
  keyFeatures: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  accent: AccentTone;
  isPlaceholder: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: 'Internship' | 'Full-time' | 'Part-time' | 'Open Source' | 'Current Status';
  startDate: string;
  endDate: string;
  location: string;
  logoInitials: string;
  summary: string;
  responsibilities: string[];
  skillsLearned: string[];
  achievements: string[];
  certificateUrl?: string;
  isPlaceholder: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  accent: AccentTone;
  skillsCovered: string[];
  isPlaceholder: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Milestone' | 'Strength' | 'Community' | 'Hackathon';
  date: string;
  description: string;
  isPlaceholder: boolean;
}

export interface JourneyMilestone {
  phase: string;
  title: string;
  description: string;
  accent: AccentTone;
  isPlaceholder?: boolean;
}

export interface ResumeConfig {
  pdfPath: string;
  downloadFilename: string;
  lastUpdated: string;
  note: string;
}
