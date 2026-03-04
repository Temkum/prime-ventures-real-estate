import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2 } from 'lucide-react';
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
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white">
      <Header />

      <main className="flex-1 pt-28 md:pt-40 pb-20 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-neutral-400 hover:text-gold transition-colors text-sm md:text-base tracking-wide"
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
              Back to Home
            </Link>
          </div>

          {/* Page Header */}
          <div className="mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight mb-6">
              Property Listings
            </h2>
            <p className="text-lg md:text-xl text-neutral-400 max-w-3xl leading-relaxed">
              Discover your perfect property in Cameroon. Browse our curated
              selection of homes, apartments, and commercial spaces available
              for sale or rent.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12 md:mb-16">
            <PropertyFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onReset={handleReset}
            />
          </div>

          {/* Results Count */}
          {!isLoading && properties && (
            <p className="text-neutral-400 mb-10 text-base md:text-lg">
              Showing{' '}
              <span className="text-white font-medium">
                {properties.length}
              </span>{' '}
              {properties.length === 1 ? 'property' : 'properties'}
            </p>
          )}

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
