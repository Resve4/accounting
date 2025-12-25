
import React from 'react';
import { 
  Calculator, 
  FileText, 
  TrendingUp, 
  ShieldCheck, 
  Briefcase, 
  BookOpen, 
  Clock, 
  Settings 
} from 'lucide-react';
import { Service, Skill, Experience, Education } from './types';

export const SERVICES: Service[] = [
  {
    id: 'accounting',
    title: 'Accounting & Bookkeeping',
    description: 'Accurate and timely financial recording to keep your business records audit-ready and compliant.',
    icon: <Calculator className="w-8 h-8" />
  },
  {
    id: 'tax-return',
    title: 'Income Tax Return (ITR)',
    description: 'End-to-end preparation and filing of personal and corporate income tax returns with maximum accuracy.',
    icon: <FileText className="w-8 h-8" />
  },
  {
    id: 'tax-planning',
    title: 'Tax Planning & Advisory',
    description: 'Strategic planning to minimize tax liabilities while remaining fully compliant with legal frameworks.',
    icon: <TrendingUp className="w-8 h-8" />
  },
  {
    id: 'vat',
    title: 'VAT Registration & Return',
    description: 'Comprehensive VAT and SD compliance services, including registration, returns, and advisory.',
    icon: <ShieldCheck className="w-8 h-8" />
  },
  {
    id: 'financials',
    title: 'Financial Statements',
    description: 'Preparation of P&L, Balance Sheets, and Cash Flow statements for management and banking purposes.',
    icon: <BookOpen className="w-8 h-8" />
  },
  {
    id: 'advisory',
    title: 'Business Advisory',
    description: 'Insightful business consultancy to optimize operations and ensure sustainable financial growth.',
    icon: <Briefcase className="w-8 h-8" />
  }
];

export const SKILLS: Skill[] = [
  { name: 'Financial Accounting', level: 95, category: 'Accounting' },
  { name: 'Income Tax Ordinance (BD)', level: 90, category: 'Taxation' },
  { name: 'VAT & SD Compliance', level: 88, category: 'Compliance' },
  { name: 'Audit Support', level: 85, category: 'Compliance' },
  { name: 'Advanced Excel', level: 92, category: 'Technology' },
  { name: 'Tally / ERP / QuickBooks', level: 85, category: 'Technology' },
];

export const EXPERIENCES: Experience[] = [
  {
    period: '2020 - Present',
    role: 'Senior Income Tax Practitioner',
    company: 'Elite Tax & Financial Associates',
    responsibilities: [
      'Managed a portfolio of 150+ individual and corporate tax clients.',
      'Represented clients in complex audit cases at the NBR.',
      'Reduced tax liabilities for SME clients by an average of 15% through smart planning.',
      'Supervised the implementation of Tally ERP for manufacturing clients.'
    ]
  },
  {
    period: '2017 - 2020',
    role: 'Tax Consultant',
    company: 'Vertex Accounting Solutions',
    responsibilities: [
      'Handled annual ITR filings for high-net-worth individuals.',
      'Performed quarterly VAT audits and return submissions.',
      'Prepared comprehensive financial statements for bank loan applications.',
      'Drafted legal responses to tax demand notices.'
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'Masters in Accounting',
    institution: 'University of Dhaka',
    year: '2016',
    details: 'Focus on advanced auditing and corporate finance.'
  },
  {
    degree: 'Income Tax Practitioner (ITP)',
    institution: 'National Board of Revenue (NBR)',
    year: '2018',
    details: 'Certified practitioner for income tax matters in Bangladesh.'
  },
  {
    degree: 'CMA (Partially Completed)',
    institution: 'ICMAB',
    year: 'Ongoing',
    details: 'Professional degree in management accounting.'
  }
];
