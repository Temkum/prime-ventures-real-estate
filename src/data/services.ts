import catalogFarm from '@/assets/catalog-farm.webp';
import catalogCarwash from '@/assets/catalog-carwash.webp';
import catalogHomes from '@/assets/catalog-home.webp';
import catalogDecor from '@/assets/catalog-decor.webp';
import catalogConstruction from '@/assets/catalog-construction.webp';
import catalogProperties from '@/assets/catalog-properties.webp';
import heroVideo from '@/assets/services.mp4';
import { Building2, Hammer, Handshake, TrendingUp } from 'lucide-react';

export const serviceVideo = heroVideo;

export const catalogItems = [
  {
    image: catalogFarm,
    title: 'Prime Farms',
    description:
      'Prime Farms helps you turn your land into a profitable asset.',
    href: '#/farms',
  },
  {
    image: catalogCarwash,
    title: 'Prime Car Wash',
    description: 'Premium care that you deserve, and so does your car.',
    href: '#/carwash',
  },
  {
    image: catalogHomes,
    title: 'Prime Homes',
    description:
      'Let Prime Architecture shape your next living or working space.',
    href: '#/homes',
  },
  {
    image: catalogDecor,
    title: 'Prime Decor',
    description: 'Transforming spaces into curated lifestyle experiences.',
    href: '#/decor',
  },
  {
    image: catalogConstruction,
    title: 'Prime Construction',
    description: 'Bring your ideas to life with our expert engineering team.',
    href: '#/construction',
  },
  {
    image: catalogProperties,
    title: 'Land Properties',
    description:
      'Affordable, strategically located plots for your next project.',
    href: '#/properties',
  },
];

export const servicesPageData = [
  {
    icon: Building2,
    title: 'Property Acquisition',
    description:
      "Access exclusive listings and prime real estate opportunities across Cameroon and Africa's fastest-growing markets with our insider network.",
    features: [
      'Market Analysis',
      'Exclusive Listings',
      'Due Diligence Support',
      'Negotiation Assistance',
    ],
    cta: 'Browse Properties',
    href: '/properties',
  },
  {
    icon: TrendingUp,
    title: 'Property Sales',
    description:
      "Maximize your property's value with our expert market analysis, strategic marketing, and extensive international buyer network.",
    features: [
      'Valuation Services',
      'Marketing Strategy',
      'Buyer Matching',
      'Transaction Management',
    ],
    cta: 'List Your Property',
    href: '/contact',
  },
  {
    icon: Hammer,
    title: 'Development & Construction',
    description:
      'From concept to completion, we deliver exceptional development projects tailored to market demands and investor expectations.',
    features: [
      'Project Planning',
      'Construction Management',
      'Regulatory Compliance',
      'Quality Assurance',
    ],
    cta: 'Discuss Project',
    href: '/contact',
  },
  {
    icon: Handshake,
    title: 'Investment Advisory',
    description:
      'Strategic guidance to help you make informed decisions and build a profitable, diversified real estate portfolio.',
    features: [
      'Portfolio Strategy',
      'Risk Assessment',
      'Market Intelligence',
      'Performance Tracking',
    ],
    cta: 'Schedule Consultation',
    href: '/contact',
  },
];
