import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { catalogItems } from '@/data/services';

const CatalogSection = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1A1A1A]">
      <main className="flex-1 pt-32 md:pt-48 pb-20 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Section Header - Editorial Layout */}
          <div className="grid lg:grid-cols-12 gap-8 mb-20 md:mb-32 items-end">
            <div className="lg:col-span-8">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#B8860B] text-[10px] font-bold tracking-[0.4em] uppercase mb-6 block"
              >
                Prime Ventures
              </motion.span>
              <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight text-[#1A1A1A]">
                The <span className="italic font-light">Portfolio</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm md:text-base text-[#1A1A1A]/50 max-w-md leading-relaxed font-sans tracking-wide border-l border-[#1A1A1A]/10 pl-8">
                Explore our diversified catalogue of high-performance real
                estate, development, and curated lifestyle assets.
              </p>
            </div>
          </div>

          {/* Results Count & Separator */}
          <div className="flex items-center justify-between mb-16 border-b border-[#1A1A1A]/5 pb-6">
            <p className="text-[#1A1A1A]/40 text-[10px] uppercase tracking-[0.3em] font-bold">
              Explore{' '}
              <span className="text-[#1A1A1A]">{catalogItems.length}</span> Core
              Specialized Sectors
            </p>
          </div>

          {/* Catalog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {catalogItems.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative flex flex-col"
              >
                {/* Image Container with Luxury Frame */}
                <div className="relative overflow-hidden aspect-[1/1] mb-10 bg-[#F5F5F5]">
                  <Link to={item.href} className="block w-full h-full">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    />
                  </Link>

                  {/* Floating Action Badge */}
                  {/* <div className="absolute top-6 right-6 z-10 flex gap-2">
                    <button className="flex items-center justify-center p-3 text-black bg-[#B8860B]/90 shadow-xl backdrop-blur-sm group-hover:bg-[#B8860B] transition-colors rounded-sm">
                      <Plus size={20} strokeWidth={1.5} />
                    </button>
                  </div> */}

                  {/* Light Glassmorphism Reveal */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>

                {/* Content - Sophisticated Typography */}
                <div className="flex flex-col flex-grow px-2">
                  <h3 className="font-serif text-3xl md:text-4xl font-light mb-6 text-[#1A1A1A] group-hover:text-[#B8860B] transition-colors duration-500">
                    {item.title}
                  </h3>

                  <div className="mt-auto pt-6 border-t border-[#1A1A1A]/5">
                    <p className="font-sans text-sm md:text-base text-[#1A1A1A]/50 leading-relaxed font-light mb-6">
                      {item.description}
                    </p>

                    <Link
                      to={'/contact'}
                      className="group inline-flex items-center gap-3 text-[#1A1A1A] text-xs font-bold tracking-[0.2em] uppercase hover:text-[#B8860B] transition-colors duration-500 pb-2"
                    >
                      Inquire Sector
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-2 transition-transform duration-500"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Secondary Separator */}
          <div className="flex items-center justify-between mt-24 mb-16 border-t border-[#1A1A1A]/5 pt-6">
            <div className="h-[1px] flex-grow bg-[#1A1A1A]/5" />
          </div>

          {/* Footer Callout - Magazine Style */}
          <div className="max-w-4xl mx-auto text-center py-16 px-6 bg-white border border-[#1A1A1A]/5 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
            <h4 className="font-serif text-3xl md:text-4xl leading-tight text-[#1A1A1A] mb-8">
              Curating{' '}
              <span className="italic font-light text-[#B8860B]">
                Private Lifestyles
              </span>{' '}
              through Specialized Sectors
            </h4>
            <div className="w-16 h-[1px] bg-[#B8860B]/50 mx-auto mb-8" />
            <p className="text-sm md:text-base text-[#1A1A1A]/50 max-w-xl mx-auto leading-relaxed font-sans font-light">
              Explore our core competencies in diversified asset management,
              from strategic construction and landscape architecture to
              specialized property services.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CatalogSection;
