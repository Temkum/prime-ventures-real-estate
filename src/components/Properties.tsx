import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import propertyVilla from '@/assets/property-villa.jpg';
import propertyApartments from '@/assets/property-apartments.jpg';
import propertyCommercial from '@/assets/property-commercial.jpg';

const properties = [
  {
    image: propertyVilla,
    category: 'Residential',
    title: 'Luxury Villa Collection',
    location: 'Limbe, Southwest Region',
    price: 'From 150,000,000 FCFA',
  },
  {
    image: propertyApartments,
    category: 'Apartments',
    title: 'Modern Living Complex',
    location: 'Buea, Southwest Region',
    price: 'From 85,000,000 FCFA',
  },
  {
    image: propertyCommercial,
    category: 'Commercial',
    title: 'Premium Office Tower',
    location: 'Molyko, Buea',
    price: 'From 350,000,000 FCFA',
  },
];

const Properties = () => {
  return (
    <section
      id="properties"
      className="py-24 md:py-40 bg-[#FAFAFA] text-[#1A1A1A]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header - Minimalist Light Style */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20 md:mb-28">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#B8860B] text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase mb-6"
            >
              The Collection
            </motion.p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-5xl font-light leading-tight tracking-tight text-[#1A1A1A]">
              Featured <span className="italic font-light">Properties</span>
            </h2>
          </div>

          <Link
            to="/properties"
            className="group flex items-center gap-3 text-[#1A1A1A] text-xs md:text-sm font-bold tracking-[0.2em] uppercase hover:text-[#B8860B] transition-colors duration-500 pb-2 border-b border-[#1A1A1A]/10 hover:border-[#B8860B]"
          >
            View Portfolio
            <ArrowRight
              size={16}
              className="group-hover:translate-x-2 transition-transform duration-500"
            />
          </Link>
        </div>

        {/* Grid - Refined with Soft Shadows */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {properties.map((property, index) => (
            <motion.article
              key={property.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative flex flex-col"
            >
              {/* Image Container with Luxury Frame */}
              <div className="relative overflow-hidden aspect-[4/5] mb-10 bg-[#F5F5F5]">
                <Link to={``} className="block w-full h-full">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                </Link>

                {/* Burnished Gold Badge */}
                <span className="absolute top-6 left-6 text-[9px] font-bold tracking-[0.25em] uppercase bg-[#B8860B] text-white px-4 py-2 shadow-xl">
                  {property.category}
                </span>

                {/* Light Glassmorphism Reveal */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>

              {/* Content - Sophisticated Typography */}
              <div className="flex flex-col flex-grow">
                <p className="text-[#1A1A1A]/40 text-[10px] uppercase tracking-[0.2em] mb-4">
                  {property.location}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-light mb-6 text-[#1A1A1A] group-hover:text-[#B8860B] transition-colors duration-500">
                  {property.title}
                </h3>
                <div className="mt-auto pt-6 border-t border-[#1A1A1A]/5">
                  <p className="font-sans text-lg font-medium text-[#1A1A1A] tracking-tight">
                    {property.price}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
