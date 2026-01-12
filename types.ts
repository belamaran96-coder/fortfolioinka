
export interface Education {
  school: string;
  degree: string;
  location: string;
  cgpa: string;
  expectedGraduation: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface OpenSourceContribution {
  libraries: string[];
  description: string[];
  projects: string[];
}

export interface Experience {
  role: string;
  company: string;
  description: string[];
  type: 'Internship' | 'Simulation';
}

export interface Project {
  title: string;
  tech: string;
  description: string[];
}

export interface Achievement {
  category: string;
  items: string[];
}
