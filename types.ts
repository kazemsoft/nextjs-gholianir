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
  fa?: Partial<Pick<ExperienceItem, 'role' | 'company' | 'type' | 'location' | 'description'>>; // Persian text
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
  fa?: Partial<Pick<ProjectItem, 'title' | 'description'>>; // Persian text
}

export interface EducationItem {
  degree: string;
  university: string;
  fa?: Partial<Pick<EducationItem, 'degree' | 'university'>>; // Persian text
}

export interface ServiceItem {
  title: string;
  description: string;
  doneFor?: string;
  fa?: Partial<Pick<ServiceItem, 'title' | 'description' | 'doneFor'>>; // Persian text
}

export interface LibraryItem {
  kind: 'tool' | 'tutorial' | 'article';
  title: string;
  description: string;
  link: string;
  meta?: string; // e.g. "8 min" or "6 lessons"
  fa?: Partial<Pick<LibraryItem, 'title' | 'description' | 'meta'>>; // Persian text
}

export interface AnswerItem {
  question: string;
  answer: string;
  fa?: Partial<Pick<AnswerItem, 'question' | 'answer'>>; // Persian text
}
