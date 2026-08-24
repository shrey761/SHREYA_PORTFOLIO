export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'cloud' | 'ai' | 'fullstack' | 'iot';
  tags: string[];
  status?: 'Completed' | 'Ongoing' | 'Hackathon Winner';
  featured: boolean;
  bulletPoints: string[];
  architectureOverview: string;
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoType: 'cloudpulse' | 'recoverai' | 'healthbridge' | 'voltix' | 'ancestors';
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: string; // e.g. 'Advanced', 'Proficient', 'Working'
    highlight?: boolean;
    icon?: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  type: 'Hackathon' | 'Fellowship / Cohort' | 'Competition';
  date?: string;
  highlightText: string;
  description: string;
  tags: string[];
  rankBadge?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  credentialId?: string;
  badgeType: 'aws' | 'ai' | 'salesforce';
  description: string;
  skillsLearned: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  grade: string;
  gradeLabel: string;
  highlights: string[];
}

export interface ContactInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  bio: string;
}
