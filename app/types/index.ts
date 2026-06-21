export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  category: "Frontend" | "Backend" | "DevOps";
  icon: string;
  skills: Skill[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  type: "education" | "project" | "certification";
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
