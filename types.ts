
// Fix: Import React to provide the required namespace for React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Accounting' | 'Taxation' | 'Technology' | 'Compliance';
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details?: string;
}