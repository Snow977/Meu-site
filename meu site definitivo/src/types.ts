export interface Project {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  category: 'web' | 'landing-page' | 'ai' | 'estudos';
  featured?: boolean;
}

export interface Technology {
  id: string;
  name: string;
  category: 'frontend' | 'tools' | 'ai' | 'other';
  iconName: string;
  description: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Em Aprendizado';
  color: string;
}

export interface LearningItem {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'next';
  statusLabel: string;
  description: string;
  category: string;
  icon?: string;
}

export interface BuildingItem {
  id: string;
  title: string;
  description: string;
  techs: string[];
  progress: number; // percentage
  statusTag: string;
}

export interface GoalItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  targetYear?: string;
}

export interface ContactInfo {
  github: string;
  linkedin: string;
  email: string;
  whatsapp: string;
  whatsappFormatted: string;
  location: string;
  status: string;
}
