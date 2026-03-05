import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { PropertyFilters } from '@/components/properties/PropertyFilters';
import { PropertyGrid } from '@/components/properties/PropertyGrid';
import {
  useProperties,
  type PropertyFilters as Filters,
} from '@/hooks/useProperties';

const defaultFilters: Filters = {
  type: 'all',
  bedrooms: 'any',
  sort: 'newest',
};

const PropertiesPage = () => {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const {
    data: properties,
    isLoading,
    isError,
    error,
  } = useProperties(filters);

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1A1A1A]">
      <Header />

      <main className="flex-1 pt-32 md:pt-48 pb-20 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb - Minimalist hairline style */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12"
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-3 text-[#1A1A1A]/40 hover:text-[#B8860B] transition-all duration-500 text-xs font-bold uppercase tracking-[0.2em]"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-2 transition-transform duration-500"
              />
              Return to Home
            </Link>
          </motion.div>

          {/* Page Header - Editorial Layout */}
          <div className="grid lg:grid-cols-12 gap-8 mb-20 md:mb-32 items-end">
            <div className="lg:col-span-8">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#B8860B] text-[10px] font-bold tracking-[0.4em] uppercase mb-6 block"
              >
                Our Portfolio
              </motion.span>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight text-[#1A1A1A]">
                Our <span className="italic font-light">Portfolio</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm md:text-base text-[#1A1A1A]/50 max-w-md leading-relaxed font-sans tracking-wide border-l border-[#1A1A1A]/10 pl-8">
                Discover your perfect property in Cameroon. Browse our curated
                selection of homes, apartments, and commercial spaces.
              </p>
            </div>
          </div>

          {/* Filters - Glassmorphic Light Surface */}
          <div className="mb-16 md:mb-24 p-8 bg-white border border-[#1A1A1A]/5 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
            <PropertyFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onReset={handleReset}
            />
          </div>

          {/* Results Count & Separator */}
          <div className="flex items-center justify-between mb-12 border-b border-[#1A1A1A]/5 pb-6">
            {!isLoading && properties && (
              <p className="text-[#1A1A1A]/40 text-[10px] uppercase tracking-[0.3em] font-bold">
                Showing{' '}
                <span className="text-[#1A1A1A]">{properties.length}</span>{' '}
                {properties.length === 1 ? 'Asset' : 'Assets'}
              </p>
            )}
            <div className="h-[1px] flex-grow mx-8 bg-[#1A1A1A]/5" />
          </div>

          {/* Properties Grid */}
          <PropertyGrid
            properties={properties}
            isLoading={isLoading}
            isError={isError}
            error={error}
          />
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default PropertiesPage;
