import { AlertCircle, Home } from 'lucide-react';
import { PropertyCard, PropertyCardSkeleton } from './PropertyCard';
import type { Property } from '@/hooks/useProperties';

interface PropertyGridProps {
  properties: Property[] | undefined;
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
}

export function PropertyGrid({
  properties,
  isLoading,
  isError,
  error,
}: PropertyGridProps) {
  // Loading state
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-7 lg:gap-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <AlertCircle size={48} className="text-destructive mb-4" />
        <h3 className="font-display text-xl font-medium mb-2">
          Failed to load properties
        </h3>
        <p className="text-cream-muted max-w-md">
          {error?.message ||
            'Something went wrong while fetching properties. Please try again later.'}
        </p>
      </div>
    );
  }

  // Empty state
  if (!properties || properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Home size={48} className="text-muted-foreground mb-4" />
        <h3 className="font-display text-xl font-medium mb-2">
          No properties found
        </h3>
        <p className="text-cream-muted max-w-md">
          Try adjusting your filters or search criteria to find more properties.
        </p>
      </div>
    );
  }

  // Properties grid
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
