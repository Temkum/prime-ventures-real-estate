import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize2, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { Property } from '@/hooks/useProperties';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, currency: string) => {
    return (
      new Intl.NumberFormat('fr-CM', {
        style: 'decimal',
        maximumFractionDigits: 0,
      }).format(price) + ` ${currency}`
    );
  };

  return (
    <Link to={`/properties/${property.id}`}>
      <Card className="group overflow-hidden border-border bg-card hover:shadow-elevated transition-all duration-300 cursor-pointer h-full">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          {property.featured_image_url ? (
            <img
              src={property.featured_image_url}
              alt={property.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-muted-foreground">No Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/0 transition-colors duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge
              variant="default"
              className="bg-gold text-primary-foreground uppercase text-xs tracking-wider"
            >
              For {property.type}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <CardContent className="p-5 bg-slate-100 text-charcoal">
          <h3 className="font-display text-lg font-medium mb-2 group-hover:text-gold transition-colors line-clamp-1 ">
            {property.title}
          </h3>

          {(property.city || property.address) && (
            <p className="font-body text-charcoal text-sm mb-3 flex items-center gap-1.5">
              <MapPin size={14} className="text-gold shrink-0" />
              <span className="line-clamp-1">
                {property.address ? `${property.address}, ` : ''}
                {property.city || property.country}
              </span>
            </p>
          )}

          {/* Features */}
          <div className="flex items-center gap-4 mb-4 text-sm text-charcoal">
            {property.bedrooms !== null && (
              <span className="flex items-center gap-1.5">
                <Bed size={16} />
                {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
              </span>
            )}
            {property.bathrooms !== null && (
              <span className="flex items-center gap-1.5">
                <Bath size={16} />
                {property.bathrooms}{' '}
                {property.bathrooms === 1 ? 'Bath' : 'Baths'}
              </span>
            )}
            {property.area_sqm !== null && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={16} />
                {property.area_sqm} m²
              </span>
            )}
          </div>

          {/* Price */}
          <p className="font-display text-xl text-gold font-medium">
            {formatPrice(property.price, property.currency)}
            {property.type === 'rent' && (
              <span className="text-sm text-charcoal">/month</span>
            )}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

export function PropertyCardSkeleton() {
  return (
    <Card className="overflow-hidden border-border bg-card h-full">
      <Skeleton className="aspect-[4/3] w-full" />
      <CardContent className="p-5 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex gap-4">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-7 w-1/3" />
      </CardContent>
    </Card>
  );
}
