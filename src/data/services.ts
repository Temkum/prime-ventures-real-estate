import catalogFarm from '@/assets/catalog-farm.webp';
import catalogCarwash from '@/assets/catalog-carwash.webp';
import catalogHomes from '@/assets/catalog-home.webp';
import catalogDecor from '@/assets/catalog-decor.webp';
import catalogConstruction from '@/assets/catalog-construction.webp';
import catalogProperties from '@/assets/catalog-properties.webp';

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
