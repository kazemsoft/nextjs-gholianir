export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string; // Full-time, Part-time, etc.
  date: string;
  location: string;
  description: string[]; // Bullet points
  skills: string[];
  image?: string | null;
  order?: number;
}

export interface SkillItem {
  name: string;
  level: 'Advanced' | 'Intermediate' | 'Basic';
}

export type ProjectArt = 'cloud' | 'health' | 'shield' | 'browser' | 'ship';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  link?: string;
  tags: string[]; // Used by the filter buttons
  art?: ProjectArt; // Drawing shown in the lens
}

export interface EducationItem {
  degree: string;
  university: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  doneFor?: string;
}

export interface LibraryItem {
  kind: 'tool' | 'tutorial' | 'article';
  title: string;
  description: string;
  link: string;
  meta?: string; // e.g. "8 min" or "6 lessons"
}

export interface AnswerItem {
  question: string;
  answer: string;
}
