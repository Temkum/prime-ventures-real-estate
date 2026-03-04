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
    <section id="properties" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div className="max-w-xl">
            <p className="font-body text-sm text-gold tracking-widest uppercase mb-4">
              Portfolio
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-medium">
              Featured Properties
            </h2>
          </div>
          <Link
            to="/properties"
            className="font-body text-sm font-medium text-gold hover:text-gold-light transition-colors flex items-center gap-2 group"
          >
            View All Properties
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {properties.map((property, index) => (
            <article key={property.title} className="group cursor-pointer">
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3] mb-6">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/0 transition-colors duration-500" />
                <span className="absolute top-4 left-4 font-body text-xs tracking-widest uppercase bg-gold text-primary-foreground px-3 py-1.5">
                  {property.category}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-display text-xl md:text-2xl font-medium mb-2 group-hover:text-gold transition-colors">
                  {property.title}
                </h3>
                <p className="font-body text-cream-muted text-sm mb-3">
                  {property.location}
                </p>
                <p className="font-display text-lg text-gold">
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
