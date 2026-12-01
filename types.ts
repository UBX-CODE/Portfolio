export interface Project {
  title: string;
  description: string;
  problemStatement: string;
  highlights?: string[];
  technologies: string[];
  link?: string;
  link2?: string;
  type: string;
  images?: string[];
  video?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}