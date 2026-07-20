export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  tech: string[];
  role?: string;
  githubUrl?: string;
  liveUrl?: string;
  accolade?: string; // Winner, Deployed etc.
  highlights: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  bulletPoints: string[];
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string; // Lucide icon name
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  location: string;
}
