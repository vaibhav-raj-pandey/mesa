
import React from 'react';

export enum CommandType {
  HELP = 'help',
  ABOUT = 'about',
  PROJECTS = 'projects',
  SKILLS = 'skills',
  EXPERIENCE = 'experience',
  EDUCATION = 'education',
  CONTACT = 'contact',
  SOCIAL = 'social',
  RESUME = 'resume',
  CLEAR = 'clear'
}

export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
}

export interface Project {
  title: string;
  description: string;
  link?: string;
  tools?: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface CommandHistory {
  command: string;
  // Added React.ReactNode requires React import
  output: React.ReactNode;
  timestamp: number;
}