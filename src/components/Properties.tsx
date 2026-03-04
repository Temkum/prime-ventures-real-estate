import { ArrowRight } from 'lucide-react';
import propertyVilla from '@/assets/property-villa.jpg';
import propertyApartments from '@/assets/property-apartments.jpg';
import propertyCommercial from '@/assets/property-commercial.jpg';
import { Link } from 'react-router-dom';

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
      className="py-28 md:py-40 bg-neutral-950 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20 md:mb-28">
          <div className="max-w-2xl">
            <p className="text-gold text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-5">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
              Featured Properties
            </h2>
          </div>

          <Link
            to="/properties"
            className="group flex items-center gap-3 text-gold text-sm md:text-base font-medium tracking-wide hover:text-gold/80 transition-colors"
          >
            View All Properties
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1.5 transition-transform duration-300"
            />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
          {properties.map((property) => (
            <article
              key={property.title}
              className="group relative flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3] mb-8">
                <Link to={``}>
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>
                {/* Subtle gradient instead of overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                <span className="absolute top-5 left-5 text-xs font-medium tracking-wider uppercase bg-gold/90 text-black px-3.5 py-1.5 rounded-sm">
                  {property.category}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-2xl md:text-3xl font-light mb-3 group-hover:text-gold transition-colors duration-300">
                  {property.title}
                </h3>
                <p className="text-neutral-400 text-base mb-2">
                  {property.location}
                </p>
                <p className="text-gold text-xl font-light mt-auto">
                  {property.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
