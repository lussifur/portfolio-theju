export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'AI & Smart Systems' | 'Web Apps' | 'IoT & Hardware';
  tags: string[];
  features: string[];
  techStack: string[];
  impact: string;
  architectureDetails: string;
  isSIH?: boolean;
  demoType: 'irrigation' | 'travel' | 'agritech' | 'traffic';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  year: number;
  type: 'Internship' | 'Fellowship' | 'Virtual Internship';
  description: string;
  highlights: string[];
  skillsGained: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  boardOrUniversity: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  iconName: string;
  verificationBadge: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  description: string;
  badgeText: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}
