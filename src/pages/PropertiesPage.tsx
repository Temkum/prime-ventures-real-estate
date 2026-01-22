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
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-cream-muted hover:text-gold transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>

          {/* Page Header */}
          <div className="mb-8 md:mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Building2 size={32} className="text-gold" />
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium">
                Property Listings
              </h1>
            </div>
            <p className="text-cream-muted max-w-2xl text-lg">
              Discover your perfect property in Cameroon. Browse our curated
              selection of homes, apartments, and commercial spaces available
              for sale or rent.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <PropertyFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onReset={handleReset}
            />
          </div>

          {/* Results Count */}
          {!isLoading && properties && (
            <p className="text-cream-muted mb-6">
              Showing{' '}
              <span className="text-foreground font-medium">
                {properties.length}
              </span>
              {properties.length === 1 ? ' property' : ' properties'}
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
