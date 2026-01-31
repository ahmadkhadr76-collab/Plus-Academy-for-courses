
export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  instructor: string;
  duration: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum Section {
  HERO = 'hero',
  SERVICES = 'services',
  ABOUT = 'about',
  LOGIN = 'login',
  AI_ADVISOR = 'ai-advisor'
}
