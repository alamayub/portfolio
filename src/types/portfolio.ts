import type { LucideIcon } from 'lucide-react';

export interface SocialLink {
  icon: LucideIcon | React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  href: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  shortIntro: string;
  location: string;
  email: string;
  phone: string;
  languages: { name: string; proficiency: string }[];
  avatar: string;
  stats: StatItem[];
  socials: SocialLink[];
}

export interface PrincipleItem {
  title: string;
  desc: string;
}

export interface AboutMe {
  title: string;
  content: string;
  focus: string[];
  principles: PrincipleItem[];
}

export type TechIconType = LucideIcon | React.ComponentType<{ size?: number; className?: string }>;

export interface Skill {
  name: string;
  icon: TechIconType;
  brandColor?: string;
  badge?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
  description?: string;
  badge?: string;
}

export interface Project {
  id: number;
  title: string;
  category: 'Professional' | 'Personal' | string;
  description: string;
  tech: string[];
  image: string;
  imageContain?: boolean;
  features: string[];
  problem: string;
  architecture: string;
  github: string;
  live: string;
}

export interface ExperienceItem {
  company: string;
  location?: string;
  role: string;
  period: string;
  desc: string;
  highlights: string[];
  tech?: string[];
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
  desc: string;
}

export interface Degree {
  title: string;
  major: string;
  institution: string;
  period: string;
  badge: string;
  coursework: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  desc: string;
}

export interface LearningTrack {
  title: string;
  icon: LucideIcon;
  desc: string;
}

export interface AcademicEntry {
  title: string;
  major: string;
  institution: string;
  period: string;
  badge?: string;
}

export interface EducationData {
  degree: Degree;
  previousEducation?: AcademicEntry[];
  certifications: Certification[];
  learningTracks: LearningTrack[];
}

export interface RoadmapItem {
  goal: string;
  status: 'Active Focus' | 'In Progress' | 'Completed' | string;
  desc?: string;
}

export interface ServiceItem {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}
