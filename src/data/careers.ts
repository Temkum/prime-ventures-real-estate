import { Users, Target, Heart, Award } from 'lucide-react';

export const jobs = [
  {
    id: 1,
    title: 'Senior Real Estate Investment Analyst',
    location: 'Buea, Cameroon',
    type: 'Full-time',
    department: 'Investment',
    description:
      'Lead investment analysis for major property acquisitions and development projects across Africa.',
    requirements: [
      '5+ years in real estate investment analysis',
      'CFA or equivalent qualification preferred',
      'Strong financial modeling skills',
      'Experience with African markets',
    ],
  },
  {
    id: 2,
    title: 'Property Development Manager',
    location: 'Limbe, Cameroon',
    type: 'Full-time',
    department: 'Development',
    description:
      'Oversee residential and commercial development projects from planning to completion.',
    requirements: [
      '7+ years in property development',
      'Project management certification',
      'Construction industry knowledge',
      'Budget management experience',
    ],
  },
  {
    id: 3,
    title: 'Sales & Leasing Agent',
    location: 'Douala, Cameroon',
    type: 'Full-time',
    department: 'Sales',
    description:
      'Drive property sales and leasing activities for our growing portfolio.',
    requirements: [
      '3+ years in real estate sales',
      'Excellent communication skills',
      'CRM experience',
      'Results-driven mindset',
    ],
  },
];

export const benefits = [
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Comprehensive medical coverage and wellness programs',
  },
  {
    icon: Award,
    title: 'Professional Growth',
    description: 'Continuous learning and career advancement opportunities',
  },
  {
    icon: Users,
    title: 'Team Culture',
    description: 'Collaborative and supportive work environment',
  },
  {
    icon: Target,
    title: 'Performance Bonus',
    description: 'Competitive compensation and performance incentives',
  },
];
